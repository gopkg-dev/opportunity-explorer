import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Button, Space, Statistic, Tag, Modal, App, Row, Col, Card, Tooltip } from 'antd';
import {
    PlayCircleOutlined,
    StopOutlined,
    DeleteOutlined,
    DownloadOutlined,
    ClockCircleOutlined,
    CheckCircleOutlined,
    ExclamationCircleOutlined,
    SyncOutlined,
    ThunderboltOutlined,
    RedoOutlined,
    ClearOutlined,
    UploadOutlined
} from '@ant-design/icons';
import { useLiveQuery } from 'dexie-react-hooks';
import { TaskQueue, Task, TaskStatus } from 'taskon';
import { client } from '@/api/graphql/client';
import { GetBrowseTreeChildrenDocument, GetBrowseTreeChildrenQuery, GetBrowseTreeChildrenQueryVariables } from '@/api/graphql/generated/graphql-schema';
import { browseNodeDb } from '@/database/browseNodeDb';
import { TabContent } from '../components/TabContent';
import { useUserContext } from '../contexts/UserContext';

// 爬虫状态
type CrawlerStatus = 'running' | 'completed' | 'stopped';

// 内存任务接口
interface MemoryTask {
    nodeId: string | null;
    parentId: string | null;
    level: number;
}

export const CategoryCrawler: React.FC = () => {
    // 从 UserContext 获取 marketplaceId
    const { marketplaceId } = useUserContext();
    const { message } = App.useApp();

    // 爬虫状态
    const [status, setStatus] = useState<CrawlerStatus>('completed');
    const [totalNodes, setTotalNodes] = useState(0);
    const [processedNodes, setProcessedNodes] = useState(0);
    const [failedNodes, setFailedNodes] = useState(0);

    // 任务队列
    const queueRef = useRef<TaskQueue | null>(null);
    const [queueTasks, setQueueTasks] = useState<Task[]>([]);
    const isStopped = useRef(false);
    const isCompleted = useRef(false); // 防止重复触发完成

    // 文件上传
    const fileInputRef = useRef<HTMLInputElement>(null);

    // 实时查询数据库统计
    const totalBrowseNodes = useLiveQuery(async () => {
        return await browseNodeDb.browseNodes.count();
    }, []);

    // 初始化任务队列
    useEffect(() => {
        // 创建任务队列
        const queue = new TaskQueue({
            concurrency: 2,
            returnError: true,
            memorizeTasks: true
        });
        queueRef.current = queue;

        // 订阅任务状态变化（主要更新机制）
        queue.subscribeTaskStatusChange((status: TaskStatus, task: Task<any>) => {
            iLog('subscribeTaskStatusChange', status, task);
            if (isStopped.current) {
                return;
            }

            // 更新任务列表
            const allTasks = queue.getAllTasksDetails();
            setQueueTasks(allTasks);

            // 检测是否所有任务都完成了
            const pendingTasks = allTasks.filter((t) => t.status === 'running' || t.status === 'idle');
            if (pendingTasks.length === 0 && allTasks.length > 0 && !isCompleted.current) {
                // 所有任务都完成了
                isCompleted.current = true;
                setStatus('completed');
                message.success('爬取完成!');
                iLog('爬取完成!', { totalNodes, processedNodes, failedNodes });
            }
        });

        iLog('任务队列已初始化');

        // 清理函数
        return () => {
            if (queueRef.current) {
                queueRef.current.stop();
                queueRef.current = null;
                iLog('任务队列已销毁');
            }
        };
    }, []); // 只在组件挂载时执行一次

    // 查询子节点
    const fetchChildren = async (browseNodeId: string | null): Promise<Array<{ browseNodeId: string; browseNodeName: string }>> => {
        try {
            const result = await client
                .query<GetBrowseTreeChildrenQuery, GetBrowseTreeChildrenQueryVariables>(GetBrowseTreeChildrenDocument, {
                    browseNodeId,
                    obfuscatedMarketplaceId: marketplaceId
                })
                .toPromise();

            if (result.error) {
                throw new Error(`GraphQL Error: ${result.error.message}`);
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
            eLog(errorMessage);
            throw error;
        }
    };

    // 处理单个任务
    const processTask = async (task: MemoryTask): Promise<void> => {
        if (isStopped.current) {
            return;
        }

        try {
            // 查询子节点
            const children = await fetchChildren(task.nodeId);

            if (isStopped.current) {
                return;
            }

            // 保存节点数据
            if (children.length === 0) {
                // 叶子节点
                if (task.nodeId && !isStopped.current) {
                    const existingNode = await browseNodeDb.browseNodes.get(task.nodeId);
                    if (existingNode) {
                        await browseNodeDb.browseNodes.update(task.nodeId, {
                            isLeaf: true,
                            updatedAt: new Date()
                        });
                    }
                }
            } else {
                // 有子节点，批量保存节点
                if (isStopped.current) {
                    return;
                }

                // 获取父节点的 path 信息（如果有）
                let parentNamePath = '';
                let parentIdPath = '';
                if (task.nodeId) {
                    const parentNode = await browseNodeDb.browseNodes.get(task.nodeId);
                    if (parentNode) {
                        parentNamePath = parentNode.namePath;
                        parentIdPath = parentNode.idPath;
                    }
                }

                // 批量保存所有子节点
                const childNodes = children.map((child) => ({
                    nodeId: child.browseNodeId,
                    nodeName: child.browseNodeName,
                    level: task.level + 1,
                    isLeaf: false,
                    parentId: task.nodeId,
                    marketplaceId: marketplaceId,
                    namePath: parentNamePath ? `${parentNamePath}/${child.browseNodeName}` : child.browseNodeName,
                    idPath: parentIdPath ? `${parentIdPath}/${child.browseNodeId}` : child.browseNodeId,
                    createdAt: new Date(),
                    updatedAt: new Date()
                }));
                await browseNodeDb.browseNodes.bulkPut(childNodes);

                // 批量添加子任务到队列
                if (queueRef.current && !isStopped.current) {
                    for (const child of children) {
                        const childTask: MemoryTask = {
                            nodeId: child.browseNodeId,
                            parentId: task.nodeId,
                            level: task.level + 1
                        };
                        queueRef.current.addTask(() => processTask(childTask));
                    }
                }

                setTotalNodes((prev) => prev + children.length);
            }

            if (isStopped.current) {
                return;
            }

            // 累加本次抓取到的子节点数量
            setProcessedNodes((prev) => prev + children.length);

            iLog(`处理完成 [Level ${task.level}]:`, task.nodeId, `(${children.length} 个子节点)`);
        } catch (error) {
            eLog('处理任务失败:', task, error);
            setFailedNodes((prev) => prev + 1);
        }
    };

    // 开始爬取
    const handleStart = async () => {
        if (!queueRef.current) {
            message.error('任务队列未初始化');
            return;
        }

        try {
            // 检查是否有待处理的任务（idle 或 running）
            const allTasks = queueRef.current.getAllTasksDetails();
            const pendingTasks = allTasks.filter((t) => t.status === 'idle' || t.status === 'running');

            // 重置标志
            isStopped.current = false;
            isCompleted.current = false;
            setStatus('running');

            if (pendingTasks.length > 0) {
                // 有待处理任务，继续执行
                iLog(`继续执行任务，剩余 ${pendingTasks.length} 个待处理任务`);
                message.info(`继续执行，剩余 ${pendingTasks.length} 个任务`);
            } else {
                // 没有待处理任务，从头开始
                setTotalNodes(1);
                setProcessedNodes(0);
                setFailedNodes(0);

                iLog('开始爬取分类树:', marketplaceId);

                // 创建根节点任务（从头开始）
                const rootTask: MemoryTask = {
                    nodeId: null,
                    parentId: null,
                    level: 0
                };

                // 添加任务到队列
                queueRef.current.addTask(() => processTask(rootTask));
                message.success('开始新的爬取任务');
            }

            // 启动队列
            queueRef.current.start();
        } catch (error) {
            eLog('爬取失败:', error);
            setStatus('completed');
            message.error('爬取失败: ' + (error instanceof Error ? error.message : String(error)));
        }
    };

    // 停止爬取
    const handleStop = () => {
        isStopped.current = true;
        if (queueRef.current) {
            queueRef.current.stop();
        }
        setStatus('stopped');
        message.warning('爬取已停止');
        iLog('爬取已停止');
    };

    // 重试错误任务
    const handleRetry = () => {
        if (!queueRef.current) {
            message.warning('没有可用的任务队列');
            return;
        }

        const failedCount = queueStats.failed;
        if (failedCount === 0) {
            message.info('没有失败的任务需要重试');
            return;
        }

        // 重置标志，允许继续执行
        isStopped.current = false;
        isCompleted.current = false;
        setStatus('running');

        // 调用 TaskQueue 的 retry 方法重试所有失败任务
        queueRef.current.retry();

        message.success(`正在重试 ${failedCount} 个失败任务...`);
        iLog(`重试失败任务: ${failedCount} 个`);
    };

    // 清空数据
    const handleClear = () => {
        Modal.confirm({
            title: '确认清空数据?',
            content: `将删除市场 ${marketplaceId} 的所有爬取数据,此操作不可恢复!`,
            okText: '确认',
            okType: 'danger',
            cancelText: '取消',
            onOk: async () => {
                await browseNodeDb.clearMarketplace(marketplaceId);
                message.success('数据已清空');
            }
        });
    };

    // 导出 JSON
    const handleExportJSON = async () => {
        try {
            const json = await browseNodeDb.exportToJSON(marketplaceId);
            const blob = new Blob([json], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `browse-nodes-${marketplaceId}-${Date.now()}.json`;
            a.click();
            URL.revokeObjectURL(url);
            message.success('导出成功!');
        } catch (error) {
            message.error('导出失败: ' + (error instanceof Error ? error.message : String(error)));
        }
    };

    // 导入 JSON
    const handleImportJSON = () => {
        // 触发文件选择
        fileInputRef.current?.click();
    };

    // 处理文件选择
    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        // 验证文件类型
        if (!file.name.endsWith('.json')) {
            message.error('请选择 JSON 文件');
            return;
        }

        // 显示加载提示
        const hideLoading = message.loading('正在读取文件...', 0);

        try {
            // 读取文件内容
            const text = await file.text();
            const fileSize = (text.length / 1024).toFixed(2); // KB

            hideLoading();

            // 显示导入进度
            const hideImporting = message.loading(`正在导入数据 (${fileSize} KB)...`, 0);

            // 导入到数据库
            const count = await browseNodeDb.importFromJSON(text, marketplaceId);

            hideImporting();
            message.success(`成功导入 ${count} 个节点! 文件大小: ${fileSize} KB`);
            iLog(`导入完成: ${count} 个节点, 文件大小: ${fileSize} KB`);
        } catch (error) {
            hideLoading();
            message.error('导入失败: ' + (error instanceof Error ? error.message : String(error)));
            eLog('导入失败:', error);
        } finally {
            // 清空 input，允许重复选择同一个文件
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    // 统计队列任务状态（使用 useMemo 缓存计算结果）
    const queueStats = useMemo(() => {
        return {
            waiting: queueTasks.filter((t) => t.status === 'idle').length,
            running: queueTasks.filter((t) => t.status === 'running').length,
            success: queueTasks.filter((t) => t.status === 'success').length,
            failed: queueTasks.filter((t) => t.status === 'error').length,
            total: queueTasks.length
        };
    }, [queueTasks]); // 只在 queueTasks 变化时重新计算

    return (
        <TabContent
            icon={<ThunderboltOutlined />}
            title="分类数据采集"
            extra={<Space>{totalBrowseNodes !== undefined && <Tag color="blue">{totalBrowseNodes.toLocaleString()} 个节点</Tag>}</Space>}
        >
            {/* 隐藏的文件选择器 */}
            <input ref={fileInputRef} type="file" accept=".json" style={{ display: 'none' }} onChange={handleFileChange} />
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'auto', gap: 16 }}>
                {/* 操作控制 */}
                <Card type="inner" title="操作控制" size="small">
                    <Space wrap size="middle">
                        <Tooltip title={status === 'running' ? '任务正在运行中' : '开始新的爬取任务'}>
                            <Button type="primary" icon={<PlayCircleOutlined />} onClick={handleStart} disabled={status === 'running'} size="large">
                                开始任务
                            </Button>
                        </Tooltip>

                        <Tooltip title={status !== 'running' ? '没有正在运行的任务' : '停止当前运行的任务'}>
                            <Button type="default" icon={<StopOutlined />} onClick={handleStop} disabled={status !== 'running'} size="large">
                                停止任务
                            </Button>
                        </Tooltip>

                        <Tooltip title={status === 'running' ? '请先停止当前任务' : queueStats.failed === 0 ? '没有失败的任务' : `重试 ${queueStats.failed} 个失败任务`}>
                            <Button type="default" icon={<RedoOutlined />} onClick={handleRetry} disabled={queueStats.failed === 0 || status === 'running'} size="large">
                                重试错误
                            </Button>
                        </Tooltip>

                        <Button icon={<UploadOutlined />} onClick={handleImportJSON} size="large">
                            导入 JSON
                        </Button>

                        <Button icon={<DownloadOutlined />} onClick={handleExportJSON} size="large">
                            导出 JSON
                        </Button>

                        <Button danger icon={<DeleteOutlined />} onClick={handleClear} size="large">
                            清空数据
                        </Button>
                    </Space>
                </Card>

                {/* 任务状态 */}
                <Card type="inner" title="任务状态" size="small">
                    <Row gutter={[16, 16]}>
                        <Col span={8}>
                            <Card>
                                <Statistic
                                    title="等待执行"
                                    value={queueStats.waiting}
                                    prefix={<ClockCircleOutlined style={{ color: '#1890ff' }} />}
                                    valueStyle={{ color: '#1890ff', fontSize: '20px', fontWeight: 'bold' }}
                                />
                            </Card>
                        </Col>
                        <Col span={8}>
                            <Card>
                                <Statistic
                                    title="正在执行"
                                    value={queueStats.running}
                                    prefix={<SyncOutlined style={{ color: '#fa8c16' }} />}
                                    valueStyle={{ color: '#fa8c16', fontSize: '20px', fontWeight: 'bold' }}
                                />
                            </Card>
                        </Col>
                        <Col span={8}>
                            <Card>
                                <Statistic
                                    title="执行成功"
                                    value={queueStats.success}
                                    prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
                                    valueStyle={{ color: '#52c41a', fontSize: '20px', fontWeight: 'bold' }}
                                />
                            </Card>
                        </Col>
                    </Row>
                    <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                        <Col span={8}>
                            <Card>
                                <Statistic
                                    title="执行失败"
                                    value={queueStats.failed}
                                    prefix={<ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />}
                                    valueStyle={{ color: '#ff4d4f', fontSize: '20px', fontWeight: 'bold' }}
                                />
                            </Card>
                        </Col>
                        <Col span={8}>
                            <Card>
                                <Statistic
                                    title="数据库分类节点数"
                                    value={totalBrowseNodes || 0}
                                    prefix={<ThunderboltOutlined style={{ color: '#722ed1' }} />}
                                    valueStyle={{ color: '#722ed1', fontSize: '20px', fontWeight: 'bold' }}
                                />
                            </Card>
                        </Col>
                        <Col span={8}>
                            <Card>
                                <Statistic
                                    title="本次已抓取节点数"
                                    value={processedNodes}
                                    prefix={<CheckCircleOutlined style={{ color: '#13c2c2' }} />}
                                    valueStyle={{ color: '#13c2c2', fontSize: '20px', fontWeight: 'bold' }}
                                />
                            </Card>
                        </Col>
                    </Row>
                </Card>
            </div>
        </TabContent>
    );
};
