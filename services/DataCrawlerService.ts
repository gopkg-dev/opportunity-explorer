import { TaskQueue } from 'taskon';
import { dataCrawlerDb, NicheListItem, AsinListItem } from '@/database/dataCrawlerDb';
import { BrowseNode } from '@/database/browseNodeDb';
import { client } from '@/api/graphql/client';
import {
    GetNichesDocument,
    GetNicheDocument,
    AxGetAsinsDocument,
    AxGetAsinDataAddpDocument
} from '@/api/graphql/generated/graphql-schema';

/**
 * 数据采集服务
 * 管理4个任务队列及其依赖关系
 */
export class DataCrawlerService {
    private marketplaceId: string;
    private merchantId: string;
    private taskId: number;
    private nodes: BrowseNode[];

    // 4个任务队列
    private getNichesQueue: TaskQueue;
    private getNicheQueue: TaskQueue;
    private axGetAsinsQueue: TaskQueue;
    private axGetAsinDataAddpQueue: TaskQueue;

    // 状态管理
    private isRunning = false;
    private isPaused = false;
    private delay: number;

    private includeNicheDetails: boolean;
    private includeAsinDetails: boolean;

    constructor(config: {
        marketplaceId: string;
        merchantId: string;
        taskId: number;
        nodes: BrowseNode[];
        concurrency?: number;
        delay?: number;
        includeNicheDetails?: boolean;
        includeAsinDetails?: boolean;
    }) {
        this.marketplaceId = config.marketplaceId;
        this.merchantId = config.merchantId;
        this.taskId = config.taskId;
        this.nodes = config.nodes;
        this.includeNicheDetails = config.includeNicheDetails ?? true;
        this.includeAsinDetails = config.includeAsinDetails ?? true;

        const concurrency = config.concurrency || 2;
        this.delay = config.delay || 1000;

        // 初始化4个任务队列
        this.getNichesQueue = new TaskQueue({
            concurrency: concurrency,
            returnError: true,
            memorizeTasks: true
        });

        this.getNicheQueue = new TaskQueue({
            concurrency: concurrency,
            returnError: true,
            memorizeTasks: true
        });

        this.axGetAsinsQueue = new TaskQueue({
            concurrency: concurrency,
            returnError: true,
            memorizeTasks: true
        });

        this.axGetAsinDataAddpQueue = new TaskQueue({
            concurrency: concurrency,
            returnError: true,
            memorizeTasks: true
        });
    }

    /**
     * 启动采集任务
     */
    async start(crawlTypes: ('niches' | 'asins')[]): Promise<void> {
        if (this.isRunning) {
            throw new Error('采集任务已在运行中');
        }

        this.isRunning = true;
        this.isPaused = false;

        try {
            // 更新任务状态为运行中
            await dataCrawlerDb.updateTaskStatus(this.taskId, 'running');

            // 根据配置启动不同的采集队列
            const promises: Promise<void>[] = [];

            if (crawlTypes.includes('niches')) {
                promises.push(this.startNichesCrawl());
            }

            if (crawlTypes.includes('asins')) {
                promises.push(this.startAsinsCrawl());
            }

            // 等待所有采集完成
            await Promise.all(promises);

            // 更新任务状态为已完成
            await dataCrawlerDb.updateTaskStatus(this.taskId, 'completed', new Date());
        } catch (error) {
            await dataCrawlerDb.updateTaskStatus(this.taskId, 'failed');
            throw error;
        } finally {
            this.isRunning = false;
        }
    }

    /**
     * 暂停采集
     */
    pause(): void {
        this.isPaused = true;
    }

    /**
     * 恢复采集
     */
    resume(): void {
        this.isPaused = false;
    }

    /**
     * 停止采集
     */
    stop(): void {
        this.isRunning = false;
        this.getNichesQueue.stop();
        this.getNicheQueue.stop();
        this.axGetAsinsQueue.stop();
        this.axGetAsinDataAddpQueue.stop();
    }

    /**
     * 启动Niches采集
     */
    private async startNichesCrawl(): Promise<void> {
        // 为每个节点添加getNiches任务
        for (const node of this.nodes) {
            this.getNichesQueue.addTask(() => this.processGetNiches(node));
        }

        // 启动队列
        this.getNichesQueue.start();

        // 等待getNiches队列完成
        await this.waitForQueue(this.getNichesQueue);

        // 等待getNiche队列完成（如果有任务的话）
        const nicheDetails = this.getNicheQueue.getAllTasksDetails();
        if (nicheDetails.length > 0) {
            this.getNicheQueue.start();
            await this.waitForQueue(this.getNicheQueue);
        }
    }

    /**
     * 启动Asins采集
     */
    private async startAsinsCrawl(): Promise<void> {
        // 为每个节点添加axGetAsins任务
        for (const node of this.nodes) {
            this.axGetAsinsQueue.addTask(() => this.processAxGetAsins(node));
        }

        // 启动队列
        this.axGetAsinsQueue.start();

        // 等待axGetAsins队列完成
        await this.waitForQueue(this.axGetAsinsQueue);

        // 等待axGetAsinDataAddp队列完成（如果有任务的话）
        const asinDetails = this.axGetAsinDataAddpQueue.getAllTasksDetails();
        if (asinDetails.length > 0) {
            this.axGetAsinDataAddpQueue.start();
            await this.waitForQueue(this.axGetAsinDataAddpQueue);
        }
    }

    /**
     * 等待队列完成
     */
    private waitForQueue(queue: TaskQueue): Promise<void> {
        return new Promise((resolve) => {
            const checkInterval = setInterval(() => {
                if (!this.isRunning) {
                    clearInterval(checkInterval);
                    resolve();
                    return;
                }

                const tasks = queue.getAllTasksDetails();
                const pendingTasks = tasks.filter((t) => t.status === 'running' || t.status === 'idle');

                if (pendingTasks.length === 0 && tasks.length > 0) {
                    clearInterval(checkInterval);
                    resolve();
                }
            }, 500);
        });
    }

    /**
     * 处理getNiches API调用
     */
    private async processGetNiches(node: BrowseNode): Promise<void> {
        try {
            // 添加延迟
            await new Promise(resolve => setTimeout(resolve, this.delay));

            const result = await client
                .query(GetNichesDocument, {
                    filter: {
                        obfuscatedMarketplaceId: this.marketplaceId,
                        browseFilter: { browseNodeId: node.nodeId },
                        rangeFilters: [],
                        multiSelectFilters: []
                    },
                    useNewQuery: true,
                    searchImprovementsEnabled: true
                })
                .toPromise();

            if (result.data?.getNiches?.niches) {
                const niches = result.data.getNiches.niches;

                // 保存niche列表数据
                const nicheItems: NicheListItem[] = niches.map((niche: any) => ({
                    nicheId: niche.nicheId,
                    marketplaceId: this.marketplaceId,
                    browseNodeId: node.nodeId,
                    title: niche.title,
                    searchVolume: niche.searchVolume,
                    competitionScore: niche.competitionScore,
                    createdAt: new Date(),
                    updatedAt: new Date()
                }));

                await dataCrawlerDb.nicheList.bulkPut(nicheItems);

                // 更新进度
                await dataCrawlerDb.updateTaskProgress(this.taskId, {
                    nichesTotal: (await dataCrawlerDb.crawlTasks.get(this.taskId))!.progress.nichesTotal + niches.length
                });

                // 如果需要采集详情，将每个niche添加到getNiche详情队列
                if (this.includeNicheDetails) {
                    for (const niche of niches) {
                        this.getNicheQueue.addTask(() => this.processGetNiche(niche.nicheId));
                    }
                }
            }

            // 更新已处理节点数
            await dataCrawlerDb.updateTaskProgress(this.taskId, {
                processedNodes: (await dataCrawlerDb.crawlTasks.get(this.taskId))!.progress.processedNodes + 1
            });
        } catch (error) {
            console.error(`getNiches失败 [${node.nodeName}]:`, error);
        }
    }

    /**
     * 处理getNiche API调用
     */
    private async processGetNiche(nicheId: string): Promise<void> {
        try {
            // 添加延迟
            await new Promise(resolve => setTimeout(resolve, this.delay));

            const result = await client
                .query(GetNicheDocument, {
                    nicheInput: {
                        nicheId: nicheId,
                        obfuscatedMarketplaceId: this.marketplaceId
                    }
                })
                .toPromise();

            if (result.data?.getNiche) {
                // 保存niche详情数据
                await dataCrawlerDb.nicheDetails.put({
                    nicheId: nicheId,
                    marketplaceId: this.marketplaceId,
                    rawData: result.data.getNiche,
                    createdAt: new Date(),
                    updatedAt: new Date()
                });

                // 更新进度
                await dataCrawlerDb.updateTaskProgress(this.taskId, {
                    nichesCompleted: (await dataCrawlerDb.crawlTasks.get(this.taskId))!.progress.nichesCompleted + 1
                });
            }
        } catch (error) {
            console.error(`getNiche失败 [${nicheId}]:`, error);
        }
    }

    /**
     * 处理axGetAsins API调用
     */
    private async processAxGetAsins(node: BrowseNode): Promise<void> {
        try {
            // 添加延迟
            await new Promise(resolve => setTimeout(resolve, this.delay));

            const result = await client
                .query(AxGetAsinsDocument, {
                    filter: {
                        obfuscatedMarketplaceId: this.marketplaceId,
                        categoryPath: [node.nodeId]
                    }
                })
                .toPromise();

            if (result.data?.axGetAsins?.asins) {
                const asins = result.data.axGetAsins.asins;

                // 保存ASIN列表数据
                const asinItems: AsinListItem[] = asins.map((asin: any) => ({
                    asin: asin.asin,
                    marketplaceId: this.marketplaceId,
                    browseNodeId: node.nodeId,
                    title: asin.title,
                    price: asin.price,
                    rank: asin.rank,
                    createdAt: new Date(),
                    updatedAt: new Date()
                }));

                await dataCrawlerDb.asinList.bulkPut(asinItems);

                // 更新进度
                await dataCrawlerDb.updateTaskProgress(this.taskId, {
                    asinsTotal: (await dataCrawlerDb.crawlTasks.get(this.taskId))!.progress.asinsTotal + asins.length
                });

                // 如果需要采集详情，将每个ASIN添加到axGetAsinDataAddp详情队列
                if (this.includeAsinDetails) {
                    for (const asin of asins) {
                        this.axGetAsinDataAddpQueue.addTask(() => this.processAxGetAsinDataAddp(asin.asin));
                    }
                }
            }

            // 更新已处理节点数
            await dataCrawlerDb.updateTaskProgress(this.taskId, {
                processedNodes: (await dataCrawlerDb.crawlTasks.get(this.taskId))!.progress.processedNodes + 1
            });
        } catch (error) {
            console.error(`axGetAsins失败 [${node.nodeName}]:`, error);
        }
    }

    /**
     * 处理axGetAsinDataAddp API调用
     */
    private async processAxGetAsinDataAddp(asin: string): Promise<void> {
        try {
            // 添加延迟
            await new Promise(resolve => setTimeout(resolve, this.delay));

            const result = await client
                .query(AxGetAsinDataAddpDocument, {
                    axAsinDataAddpInput: {
                        obfuscatedMarketplaceId: this.marketplaceId,
                        obfuscatedMerchantId: this.merchantId,
                        asin: asin
                    }
                })
                .toPromise();

            if (result.data?.axGetAsinDataAddp) {
                // 保存ASIN详情数据
                await dataCrawlerDb.asinDetails.put({
                    asin: asin,
                    marketplaceId: this.marketplaceId,
                    merchantId: this.merchantId,
                    rawData: result.data.axGetAsinDataAddp,
                    createdAt: new Date(),
                    updatedAt: new Date()
                });

                // 更新进度
                await dataCrawlerDb.updateTaskProgress(this.taskId, {
                    asinsCompleted: (await dataCrawlerDb.crawlTasks.get(this.taskId))!.progress.asinsCompleted + 1
                });
            }
        } catch (error) {
            console.error(`axGetAsinDataAddp失败 [${asin}]:`, error);
        }
    }

    /**
     * 获取当前进度
     */
    async getProgress() {
        const task = await dataCrawlerDb.crawlTasks.get(this.taskId);
        return task?.progress;
    }
}
