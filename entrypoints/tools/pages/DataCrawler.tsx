import React, { useEffect, useState, useRef } from 'react';
import { Card, Spin, Statistic, Row, Col, Space, Tag, App, Checkbox, InputNumber, Button, Progress, Descriptions, Alert } from 'antd';
import { CloudDownloadOutlined, FolderOutlined, FileOutlined, BranchesOutlined, PlayCircleOutlined, PauseCircleOutlined, StopOutlined } from '@ant-design/icons';
import { TabContent } from '../components/TabContent';
import { browseNodeDb, BrowseNode } from '@/database/browseNodeDb';
import { dataCrawlerDb } from '@/database/dataCrawlerDb';
import { DataCrawlerService } from '@/services/DataCrawlerService';
import { useUserContext } from '@/entrypoints/tools/contexts/UserContext';

export const DataCrawler: React.FC = () => {
    const { marketplaceId, merchantId } = useUserContext();
    const { message } = App.useApp();

    const [rootCategories, setRootCategories] = useState<BrowseNode[]>([]);
    const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
    const [allDescendants, setAllDescendants] = useState<BrowseNode[]>([]);
    const [loading, setLoading] = useState(false);
    const [statsLoading, setStatsLoading] = useState(false);

    // 采集配置 - 4个API独立控制
    const [enableGetNiches, setEnableGetNiches] = useState(true);
    const [enableGetNiche, setEnableGetNiche] = useState(true);
    const [enableAxGetAsins, setEnableAxGetAsins] = useState(true);
    const [enableAxGetAsinDataAddp, setEnableAxGetAsinDataAddp] = useState(true);
    const [concurrency, setConcurrency] = useState(2);
    const [delay, setDelay] = useState(1000);

    // 任务执行状态
    const [isRunning, setIsRunning] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [currentTaskId, setCurrentTaskId] = useState<number | null>(null);
    const [progress, setProgress] = useState({
        totalNodes: 0,
        processedNodes: 0,
        nichesTotal: 0,
        nichesCompleted: 0,
        asinsTotal: 0,
        asinsCompleted: 0
    });

    const crawlerServiceRef = useRef<DataCrawlerService | null>(null);
    const progressTimerRef = useRef<number | null>(null);

    // 加载一级分类
    useEffect(() => {
        const loadRootCategories = async () => {
            setLoading(true);
            try {
                const roots = await browseNodeDb.getRootNodes(marketplaceId);
                // 按名称排序
                const sortedRoots = roots.sort((a, b) => a.nodeName.localeCompare(b.nodeName));
                setRootCategories(sortedRoots);
                if (sortedRoots.length === 0) {
                    message.warning('暂无分类数据，请先在"分类数据"标签页抓取分类');
                }
            } catch (error) {
                message.error(`加载分类失败: ${error instanceof Error ? error.message : String(error)}`);
            } finally {
                setLoading(false);
            }
        };

        loadRootCategories();
    }, [marketplaceId]);

    // 选择分类后加载所有子节点
    const handleCategoryChange = async (checkedIds: string[]) => {
        setSelectedCategoryIds(checkedIds);
        setStatsLoading(true);

        try {
            if (checkedIds.length === 0) {
                setAllDescendants([]);
            } else {
                // 获取所有选中分类的后代节点
                const descendantsPromises = checkedIds.map(id =>
                    browseNodeDb.getDescendants(id, marketplaceId)
                );
                const descendantsArrays = await Promise.all(descendantsPromises);

                // 合并并去重（使用nodeId去重）
                const mergedDescendants = descendantsArrays.flat();
                const uniqueDescendants = Array.from(
                    new Map(mergedDescendants.map(node => [node.nodeId, node])).values()
                );

                setAllDescendants(uniqueDescendants);
            }
        } catch (error) {
            message.error(`加载分类数据失败: ${error instanceof Error ? error.message : String(error)}`);
        } finally {
            setStatsLoading(false);
        }
    };

    // 清理定时器
    useEffect(() => {
        return () => {
            if (progressTimerRef.current) {
                clearInterval(progressTimerRef.current);
            }
        };
    }, []);

    // 开始采集任务
    const handleStart = async () => {
        if (selectedCategoryIds.length === 0 || allDescendants.length === 0) {
            message.warning('请先选择分类');
            return;
        }

        // 检查至少选择了一个API
        if (!enableGetNiches && !enableGetNiche && !enableAxGetAsins && !enableAxGetAsinDataAddp) {
            message.warning('请至少选择一个API');
            return;
        }

        // 检查merchantId
        if (!merchantId && enableAxGetAsinDataAddp) {
            message.error('采集ASIN详情需要merchantId，请检查配置');
            return;
        }

        // 根据选择的API确定crawlTypes
        const crawlTypes: ('niches' | 'asins')[] = [];
        if (enableGetNiches || enableGetNiche) {
            crawlTypes.push('niches');
        }
        if (enableAxGetAsins || enableAxGetAsinDataAddp) {
            crawlTypes.push('asins');
        }

        try {
            // 获取选中的分类名称
            const selectedCategories = rootCategories.filter(c => selectedCategoryIds.includes(c.nodeId));
            const categoryNames = selectedCategories.map(c => c.nodeName).join(', ');

            // 创建采集任务
            const taskId = await dataCrawlerDb.createTask({
                taskName: `采集 ${categoryNames}`,
                marketplaceId: marketplaceId,
                merchantId: merchantId,
                rootBrowseNodeId: selectedCategoryIds[0], // 主分类ID
                rootBrowseNodeName: categoryNames,
                crawlTypes: crawlTypes,
                concurrency: concurrency,
                delay: delay,
                status: 'pending',
                progress: {
                    totalNodes: allDescendants.length,
                    processedNodes: 0,
                    nichesTotal: 0,
                    nichesCompleted: 0,
                    asinsTotal: 0,
                    asinsCompleted: 0
                }
            });

            setCurrentTaskId(taskId);
            setIsRunning(true);
            setIsPaused(false);

            // 创建采集服务
            const crawlerService = new DataCrawlerService({
                marketplaceId: marketplaceId,
                merchantId: merchantId,
                taskId: taskId,
                nodes: allDescendants,
                concurrency: concurrency,
                delay: delay,
                includeNicheDetails: enableGetNiche,
                includeAsinDetails: enableAxGetAsinDataAddp
            });

            crawlerServiceRef.current = crawlerService;

            // 启动进度更新定时器
            progressTimerRef.current = window.setInterval(async () => {
                const task = await dataCrawlerDb.crawlTasks.get(taskId);
                if (task) {
                    setProgress(task.progress);
                }
            }, 500);

            // 启动采集
            await crawlerService.start(crawlTypes);

            message.success('采集任务完成！');
            setIsRunning(false);

            // 清理定时器
            if (progressTimerRef.current) {
                clearInterval(progressTimerRef.current);
                progressTimerRef.current = null;
            }
        } catch (error) {
            message.error(`采集失败: ${error instanceof Error ? error.message : String(error)}`);
            setIsRunning(false);

            if (progressTimerRef.current) {
                clearInterval(progressTimerRef.current);
                progressTimerRef.current = null;
            }
        }
    };

    // 暂停任务
    const handlePause = () => {
        if (crawlerServiceRef.current) {
            crawlerServiceRef.current.pause();
            setIsPaused(true);
            message.info('任务已暂停');
        }
    };

    // 恢复任务
    const handleResume = () => {
        if (crawlerServiceRef.current) {
            crawlerServiceRef.current.resume();
            setIsPaused(false);
            message.info('任务已恢复');
        }
    };

    // 停止任务
    const handleStop = () => {
        if (crawlerServiceRef.current) {
            crawlerServiceRef.current.stop();
            setIsRunning(false);
            setIsPaused(false);
            message.info('任务已停止');

            if (progressTimerRef.current) {
                clearInterval(progressTimerRef.current);
                progressTimerRef.current = null;
            }

            if (currentTaskId) {
                dataCrawlerDb.updateTaskStatus(currentTaskId, 'paused');
            }
        }
    };

    // 计算统计信息
    const leafNodes = allDescendants.filter(node => node.isLeaf).length;
    const branchNodes = allDescendants.filter(node => !node.isLeaf).length;

    // 计算进度百分比
    const nodeProgress = progress.totalNodes > 0 ? Math.round((progress.processedNodes / progress.totalNodes) * 100) : 0;
    const nicheProgress = progress.nichesTotal > 0 ? Math.round((progress.nichesCompleted / progress.nichesTotal) * 100) : 0;
    const asinProgress = progress.asinsTotal > 0 ? Math.round((progress.asinsCompleted / progress.asinsTotal) * 100) : 0;

    return (
        <TabContent icon={<CloudDownloadOutlined />} title="数据采集" contentBackground="#ffffff">
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 16 }}>
                {/* 分类选择 */}
                <Card type="inner" title="分类选择" size="small">
                    {loading ? (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
                            <Spin />
                        </div>
                    ) : (
                        <Space direction="vertical" style={{ width: '100%' }} size="small">
                            {rootCategories.length > 0 ? (
                                <Checkbox.Group
                                    value={selectedCategoryIds}
                                    onChange={handleCategoryChange}
                                    style={{ width: '100%' }}
                                >
                                    <Row gutter={[8, 8]}>
                                        {rootCategories.map(cat => (
                                            <Col span={6} key={cat.nodeId}>
                                                <Checkbox value={cat.nodeId} style={{ fontSize: 13 }}>
                                                    {cat.nodeName}
                                                </Checkbox>
                                            </Col>
                                        ))}
                                    </Row>
                                </Checkbox.Group>
                            ) : (
                                <div style={{ color: '#999', textAlign: 'center', padding: 16 }}>
                                    暂无分类数据
                                </div>
                            )}

                            {selectedCategoryIds.length > 0 && (
                                <>
                                    <div style={{ paddingTop: 8, borderTop: '1px solid #f0f0f0' }}>
                                        <Space wrap size="small">
                                            {rootCategories
                                                .filter(c => selectedCategoryIds.includes(c.nodeId))
                                                .map(cat => (
                                                    <Tag
                                                        key={cat.nodeId}
                                                        icon={<FolderOutlined />}
                                                        color="blue"
                                                    >
                                                        {cat.nodeName}
                                                    </Tag>
                                                ))}
                                        </Space>
                                    </div>

                                    {statsLoading ? (
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
                                            <Spin />
                                        </div>
                                    ) : (
                                        <Row gutter={8}>
                                            <Col span={8}>
                                                <Card size="small">
                                                    <Statistic
                                                        title="总节点数"
                                                        value={allDescendants.length}
                                                        prefix={<BranchesOutlined />}
                                                        valueStyle={{ color: '#1890ff', fontSize: 20 }}
                                                    />
                                                </Card>
                                            </Col>
                                            <Col span={8}>
                                                <Card size="small">
                                                    <Statistic
                                                        title="叶子节点"
                                                        value={leafNodes}
                                                        prefix={<FileOutlined />}
                                                        valueStyle={{ color: '#52c41a', fontSize: 20 }}
                                                    />
                                                </Card>
                                            </Col>
                                            <Col span={8}>
                                                <Card size="small">
                                                    <Statistic
                                                        title="分支节点"
                                                        value={branchNodes}
                                                        prefix={<FolderOutlined />}
                                                        valueStyle={{ color: '#faad14', fontSize: 20 }}
                                                    />
                                                </Card>
                                            </Col>
                                        </Row>
                                    )}
                                </>
                            )}
                        </Space>
                    )}
                </Card>

                {/* 采集配置 */}
                {selectedCategoryIds.length > 0 && !isRunning && (
                    <Card type="inner" title="采集配置" size="small">
                        <Space direction="vertical" style={{ width: '100%' }} size="middle">
                            {/* 采集API选择 */}
                            <div>
                                <div style={{ marginBottom: 8, color: '#666', fontWeight: 'bold' }}>选择要调用的API（可多选）</div>
                                <Row gutter={[8, 8]}>
                                    <Col span={12}>
                                        <Checkbox
                                            checked={enableGetNiches}
                                            onChange={(e) => setEnableGetNiches(e.target.checked)}
                                        >
                                            <span style={{ fontWeight: 'bold' }}>getNiches</span>
                                            <span style={{ color: '#999', fontSize: 12, marginLeft: 8 }}>（获取Niche列表）</span>
                                        </Checkbox>
                                    </Col>
                                    <Col span={12}>
                                        <Checkbox
                                            checked={enableGetNiche}
                                            onChange={(e) => setEnableGetNiche(e.target.checked)}
                                        >
                                            <span style={{ fontWeight: 'bold' }}>getNiche</span>
                                            <span style={{ color: '#999', fontSize: 12, marginLeft: 8 }}>（获取Niche详情）</span>
                                        </Checkbox>
                                    </Col>
                                    <Col span={12}>
                                        <Checkbox
                                            checked={enableAxGetAsins}
                                            onChange={(e) => setEnableAxGetAsins(e.target.checked)}
                                        >
                                            <span style={{ fontWeight: 'bold' }}>axGetAsins</span>
                                            <span style={{ color: '#999', fontSize: 12, marginLeft: 8 }}>（获取ASIN列表）</span>
                                        </Checkbox>
                                    </Col>
                                    <Col span={12}>
                                        <Checkbox
                                            checked={enableAxGetAsinDataAddp}
                                            onChange={(e) => setEnableAxGetAsinDataAddp(e.target.checked)}
                                        >
                                            <span style={{ fontWeight: 'bold' }}>axGetAsinDataAddp</span>
                                            <span style={{ color: '#999', fontSize: 12, marginLeft: 8 }}>（获取ASIN详情）</span>
                                        </Checkbox>
                                    </Col>
                                </Row>
                            </div>

                            {/* 并发配置 */}
                            <Row gutter={16}>
                                <Col span={12}>
                                    <div style={{ marginBottom: 8, color: '#666' }}>并发数</div>
                                    <InputNumber
                                        style={{ width: '100%' }}
                                        min={1}
                                        max={10}
                                        value={concurrency}
                                        onChange={(value) => setConcurrency(value || 2)}
                                        addonAfter="个"
                                    />
                                </Col>
                                <Col span={12}>
                                    <div style={{ marginBottom: 8, color: '#666' }}>请求延迟</div>
                                    <InputNumber
                                        style={{ width: '100%' }}
                                        min={100}
                                        max={10000}
                                        step={100}
                                        value={delay}
                                        onChange={(value) => setDelay(value || 1000)}
                                        addonAfter="ms"
                                    />
                                </Col>
                            </Row>

                            {/* 开始按钮 */}
                            <Button
                                type="primary"
                                size="large"
                                icon={<PlayCircleOutlined />}
                                onClick={handleStart}
                                block
                            >
                                开始采集
                            </Button>
                        </Space>
                    </Card>
                )}

                {/* 任务进度 */}
                {isRunning && (
                    <Card
                        type="inner"
                        title="采集进度"
                        extra={
                            <Space>
                                {!isPaused ? (
                                    <Button
                                        icon={<PauseCircleOutlined />}
                                        onClick={handlePause}
                                    >
                                        暂停
                                    </Button>
                                ) : (
                                    <Button
                                        icon={<PlayCircleOutlined />}
                                        onClick={handleResume}
                                        type="primary"
                                    >
                                        继续
                                    </Button>
                                )}
                                <Button
                                    icon={<StopOutlined />}
                                    onClick={handleStop}
                                    danger
                                >
                                    停止
                                </Button>
                            </Space>
                        }
                        style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}
                        styles={{ body: { flex: 1, overflow: 'auto' } }}
                    >
                        <Space direction="vertical" style={{ width: '100%' }} size="large">
                            {/* 状态提示 */}
                            {isPaused && (
                                <Alert
                                    message="任务已暂停"
                                    description="点击「继续」按钮恢复采集"
                                    type="warning"
                                    showIcon
                                />
                            )}

                            {/* 总体进度 */}
                            <div>
                                <div style={{ marginBottom: 8, fontWeight: 'bold' }}>节点处理进度</div>
                                <Progress
                                    percent={nodeProgress}
                                    status={isPaused ? 'exception' : 'active'}
                                    format={() => `${progress.processedNodes} / ${progress.totalNodes}`}
                                />
                            </div>

                            {/* Niches进度 */}
                            {(enableGetNiches || enableGetNiche) && (
                                <div>
                                    <div style={{ marginBottom: 8, fontWeight: 'bold' }}>Niches采集进度</div>
                                    <Descriptions size="small" bordered column={2}>
                                        <Descriptions.Item label="列表总数">{progress.nichesTotal}</Descriptions.Item>
                                        <Descriptions.Item label="详情已完成">{progress.nichesCompleted}</Descriptions.Item>
                                    </Descriptions>
                                    <div style={{ marginTop: 8 }}>
                                        <Progress
                                            percent={nicheProgress}
                                            status={isPaused ? 'exception' : progress.nichesCompleted === progress.nichesTotal && progress.nichesTotal > 0 ? 'success' : 'active'}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* ASINs进度 */}
                            {(enableAxGetAsins || enableAxGetAsinDataAddp) && (
                                <div>
                                    <div style={{ marginBottom: 8, fontWeight: 'bold' }}>ASINs采集进度</div>
                                    <Descriptions size="small" bordered column={2}>
                                        <Descriptions.Item label="列表总数">{progress.asinsTotal}</Descriptions.Item>
                                        <Descriptions.Item label="详情已完成">{progress.asinsCompleted}</Descriptions.Item>
                                    </Descriptions>
                                    <div style={{ marginTop: 8 }}>
                                        <Progress
                                            percent={asinProgress}
                                            status={isPaused ? 'exception' : progress.asinsCompleted === progress.asinsTotal && progress.asinsTotal > 0 ? 'success' : 'active'}
                                        />
                                    </div>
                                </div>
                            )}
                        </Space>
                    </Card>
                )}
            </div>
        </TabContent>
    );
};
