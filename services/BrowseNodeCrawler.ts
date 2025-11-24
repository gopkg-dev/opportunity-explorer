import { TaskQueue } from 'taskon';
import { client } from '@/api/graphql/client';
import { GetBrowseTreeChildrenDocument, GetBrowseTreeChildrenQuery, GetBrowseTreeChildrenQueryVariables } from '@/api/graphql/generated/graphql-schema';
import { browseNodeDb, BrowseNode, CrawlTask } from '@/database/browseNodeDb';

/**
 * 爬虫配置
 */
export interface CrawlerConfig {
    marketplaceId: string;
    maxConcurrency?: number;
    retryCount?: number;
    delayBetweenRequests?: number;
    enableAutoBackoff?: boolean;
}

/**
 * 爬虫进度回调
 */
export interface CrawlerProgress {
    totalNodes: number;
    processedNodes: number;
    failedNodes: number;
    currentLevel: number;
    status: 'running' | 'completed' | 'failed';
    currentDelay?: number;
    currentConcurrency?: number;
    rateLimitHits?: number;
}

type ProgressCallback = (progress: CrawlerProgress) => void;

/**
 * 浏览节点爬虫 (基于 taskon TaskQueue)
 */
export class BrowseNodeCrawler {
    private config: Required<CrawlerConfig>;
    private queue: TaskQueue;
    private progressCallback?: ProgressCallback;
    private isStopped = false; // 停止标志

    private stats = {
        totalNodes: 0,
        processedNodes: 0,
        failedNodes: 0,
        currentLevel: 0
    };

    // 智能退避相关
    private currentDelay: number;
    private rateLimitHits = 0;
    private readonly MAX_DELAY = 10000; // 最大延迟 10 秒
    private readonly BACKOFF_MULTIPLIER = 2; // 退避倍数
    private readonly MIN_CONCURRENCY = 1; // 最小并发数

    constructor(config: CrawlerConfig) {
        this.config = {
            maxConcurrency: 3,
            retryCount: 3,
            delayBetweenRequests: 500,
            enableAutoBackoff: true,
            ...config
        };

        this.currentDelay = this.config.delayBetweenRequests;
        this.queue = new TaskQueue({
            concurrency: this.config.maxConcurrency,
            returnError: true, // 失败任务不抛出异常
            memorizeTasks: true // 启用任务记录
        });
    }

    /**
     * 设置进度回调
     */
    onProgress(callback: ProgressCallback): void {
        this.progressCallback = callback;
    }

    /**
     * 更新进度
     */
    private updateProgress(status?: 'running' | 'completed' | 'failed'): void {
        // 如果已停止，不再更新进度（避免停止后任务继续执行导致状态变回 running）
        if (this.isStopped && status === undefined) {
            return;
        }

        if (this.progressCallback) {
            this.progressCallback({
                ...this.stats,
                status: status || 'running',
                currentDelay: this.currentDelay,
                currentConcurrency: this.queue.getConcurrency(),
                rateLimitHits: this.rateLimitHits
            });
        }
    }

    /**
     * 开始爬取
     */
    async start(): Promise<void> {
        try {
            // 重置停止标志
            this.isStopped = false;

            // 初始化统计
            this.stats.totalNodes = 1;

            // 立即更新进度状态为 running
            this.updateProgress('running');

            iLog('开始爬取分类树:', this.config.marketplaceId);

            // 获取所有待处理任务并添加到队列
            await this.loadPendingTasks();

            // 启动队列
            this.queue.start();

            // 等待所有任务完成
            await this.waitForCompletion();

            if (!this.queue.isManuallyStopped()) {
                this.updateProgress('completed');
                iLog('爬取完成!', this.stats);
            }
        } catch (error) {
            eLog('爬取失败:', error);
            this.updateProgress('failed');
            throw error;
        }
    }

    /**
     * 停止爬取
     */
    stop(): void {
        this.isStopped = true; // 设置停止标志
        this.queue.stop();
        this.queue.clearWaitedTasks();
        this.updateProgress('completed');
        iLog('爬取已停止');
    }

    /**
     * 加载待处理任务
     */
    private async loadPendingTasks(): Promise<void> {
        const pendingTasks = await browseNodeDb.crawlTasks.where({ marketplaceId: this.config.marketplaceId, status: 'pending' }).toArray();

        if (pendingTasks.length === 0) {
            // 没有待处理任务，创建根节点任务
            const taskId = await browseNodeDb.crawlTasks.add({
                nodeId: null,
                parentId: null,
                level: 0,
                marketplaceId: this.config.marketplaceId,
                status: 'pending',
                createdAt: new Date(),
                updatedAt: new Date()
            });

            const rootTask: CrawlTask = {
                id: taskId,
                nodeId: null,
                parentId: null,
                level: 0,
                marketplaceId: this.config.marketplaceId,
                status: 'pending',
                createdAt: new Date(),
                updatedAt: new Date()
            };

            // 添加根节点任务到队列
            this.queue.addTask(() => this.processTask(rootTask));
        } else {
            // 批量添加待处理任务
            for (const task of pendingTasks) {
                this.queue.addTask(() => this.processTask(task));
            }
        }
    }

    /**
     * 等待所有任务完成
     */
    private async waitForCompletion(): Promise<void> {
        return new Promise((resolve) => {
            const checkInterval = setInterval(() => {
                // 使用 getAllTasksDetails 检查任务状态
                const allTasks = this.queue.getAllTasksDetails();
                const activeTasks = allTasks.filter((t) => t.status === 'running');

                // 如果没有运行中的任务且队列没有手动停止，检查是否还有等待的任务
                if (activeTasks.length === 0 && !this.queue.isManuallyStopped()) {
                    // 再等一小段时间确保没有新任务添加
                    setTimeout(() => {
                        const finalTasks = this.queue.getAllTasksDetails();
                        const finalActiveTasks = finalTasks.filter((t) => t.status === 'running');
                        if (finalActiveTasks.length === 0) {
                            clearInterval(checkInterval);
                            resolve();
                        }
                    }, 500);
                }
            }, 300);
        });
    }

    /**
     * 处理单个任务
     */
    private async processTask(task: CrawlTask): Promise<void> {
        // 如果已停止，直接返回不处理
        if (this.isStopped) {
            return;
        }

        try {
            // 更新任务状态
            if (task.id) {
                await browseNodeDb.crawlTasks.update(task.id, {
                    status: 'processing',
                    updatedAt: new Date()
                });
            }

            // 延迟请求
            if (this.currentDelay > 0) {
                await this.sleep(this.currentDelay);
            }

            // 延迟后再次检查是否已停止
            if (this.isStopped) {
                return;
            }

            // 查询子节点（带重试）
            const children = await this.fetchChildrenWithRetry(task.nodeId, task.marketplaceId);

            // 查询后检查是否已停止
            if (this.isStopped) {
                return;
            }

            // 保存节点数据
            if (children.length === 0) {
                // 叶子节点
                if (task.nodeId && !this.isStopped) {
                    const existingNode = await browseNodeDb.browseNodes.get(task.nodeId);
                    if (existingNode) {
                        await browseNodeDb.browseNodes.update(task.nodeId, {
                            isLeaf: true,
                            updatedAt: new Date()
                        });
                    }
                }
            } else {
                // 有子节点，保存节点并创建子任务
                for (const child of children) {
                    // 循环中检查是否已停止
                    if (this.isStopped) {
                        return;
                    }

                    // 保存节点
                    await this.saveNode({
                        nodeId: child.browseNodeId,
                        nodeName: child.browseNodeName,
                        level: task.level + 1,
                        isLeaf: false,
                        parentId: task.nodeId,
                        marketplaceId: task.marketplaceId,
                        createdAt: new Date(),
                        updatedAt: new Date()
                    });

                    // 创建子任务记录
                    const childTaskId = await browseNodeDb.crawlTasks.add({
                        nodeId: child.browseNodeId,
                        parentId: task.nodeId,
                        level: task.level + 1,
                        marketplaceId: task.marketplaceId,
                        status: 'pending',
                        createdAt: new Date(),
                        updatedAt: new Date()
                    });

                    const childTask: CrawlTask = {
                        id: childTaskId,
                        nodeId: child.browseNodeId,
                        parentId: task.nodeId,
                        level: task.level + 1,
                        marketplaceId: task.marketplaceId,
                        status: 'pending',
                        createdAt: new Date(),
                        updatedAt: new Date()
                    };

                    // 添加子任务到队列
                    this.queue.addTask(() => this.processTask(childTask));

                    this.stats.totalNodes++;
                }
            }

            // 完成后检查是否已停止
            if (this.isStopped) {
                return;
            }

            // 标记任务完成
            if (task.id) {
                await browseNodeDb.crawlTasks.update(task.id, {
                    status: 'completed',
                    updatedAt: new Date()
                });
            }

            // 更新统计前检查是否已停止
            if (this.isStopped) {
                return;
            }

            this.stats.processedNodes++;
            this.stats.currentLevel = Math.max(this.stats.currentLevel, task.level);

            // 更新进度
            this.updateProgress();

            iLog(`处理完成 [Level ${task.level}]:`, task.nodeId, `(${children.length} 个子节点)`);
        } catch (error) {
            eLog('处理任务失败:', task, error);
            this.stats.failedNodes++;

            if (task.id) {
                await browseNodeDb.crawlTasks.update(task.id, {
                    status: 'failed',
                    error: error instanceof Error ? error.message : String(error),
                    updatedAt: new Date()
                });
            }

            // 更新进度
            this.updateProgress();

            // returnError: true 配置会捕获错误，不会向上抛出
        }
    }

    /**
     * 查询子节点 (带重试)
     */
    private async fetchChildrenWithRetry(browseNodeId: string | null, marketplaceId: string, retryCount = 0): Promise<Array<{ browseNodeId: string; browseNodeName: string }>> {
        try {
            const result = await client
                .query<GetBrowseTreeChildrenQuery, GetBrowseTreeChildrenQueryVariables>(GetBrowseTreeChildrenDocument, {
                    browseNodeId,
                    obfuscatedMarketplaceId: marketplaceId
                })
                .toPromise();

            if (result.error) {
                const is429 = result.error.message.includes('429') || result.error.message.toLowerCase().includes('rate limit');

                if (is429 && this.config.enableAutoBackoff) {
                    this.handleRateLimit();
                }

                throw new Error(`GraphQL Error: ${result.error.message}`);
            }

            // 成功后逐渐恢复延迟和并发
            if (this.config.enableAutoBackoff) {
                this.recoverFromBackoff();
            }

            if (!result.data?.browseTreeChildren) {
                return [];
            }

            return result.data.browseTreeChildren
                .filter((node): node is { browseNodeId: string; browseNodeName: string } => node !== null)
                .map((node) => ({
                    browseNodeId: node.browseNodeId,
                    browseNodeName: node.browseNodeName
                }));
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            const is429 = errorMessage.includes('429') || errorMessage.toLowerCase().includes('rate limit');

            if (is429 && this.config.enableAutoBackoff) {
                this.handleRateLimit();
            }

            // 重试逻辑
            if (retryCount < this.config.retryCount) {
                wLog(`请求失败，重试中 (${retryCount + 1}/${this.config.retryCount})`);
                await this.sleep(1000 * (retryCount + 1)); // 递增延迟
                return this.fetchChildrenWithRetry(browseNodeId, marketplaceId, retryCount + 1);
            }

            throw error;
        }
    }

    /**
     * 处理限流 - 智能退避
     */
    private handleRateLimit(): void {
        this.rateLimitHits++;
        const oldDelay = this.currentDelay;
        const oldConcurrency = this.queue.getConcurrency();

        // 延迟翻倍
        this.currentDelay = Math.min(this.currentDelay * this.BACKOFF_MULTIPLIER, this.MAX_DELAY);

        // 并发减半
        const newConcurrency = Math.max(Math.floor(oldConcurrency / 2), this.MIN_CONCURRENCY);
        if (newConcurrency !== oldConcurrency) {
            this.queue.adjustConcurrency(newConcurrency);
        }

        wLog(`检测到限流 (${this.rateLimitHits})，延迟: ${oldDelay}ms → ${this.currentDelay}ms，并发: ${oldConcurrency} → ${newConcurrency}`);

        this.updateProgress();
    }

    /**
     * 从退避中恢复
     */
    private recoverFromBackoff(): void {
        const oldDelay = this.currentDelay;
        const oldConcurrency = this.queue.getConcurrency();

        // 延迟减半
        this.currentDelay = Math.max(Math.floor(this.currentDelay / this.BACKOFF_MULTIPLIER), this.config.delayBetweenRequests);

        // 并发逐渐恢复
        const newConcurrency = Math.min(oldConcurrency + 1, this.config.maxConcurrency);

        if (oldDelay !== this.currentDelay || oldConcurrency !== newConcurrency) {
            if (newConcurrency !== oldConcurrency) {
                this.queue.adjustConcurrency(newConcurrency);
            }
            iLog(`请求成功，延迟: ${oldDelay}ms → ${this.currentDelay}ms，并发: ${oldConcurrency} → ${newConcurrency}`);
        }
    }

    /**
     * 保存节点到数据库
     */
    private async saveNode(node: BrowseNode): Promise<void> {
        await browseNodeDb.browseNodes.put(node);
    }

    /**
     * 延迟函数
     */
    private sleep(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    /**
     * 获取爬取统计
     */
    getStats() {
        return { ...this.stats };
    }
}
