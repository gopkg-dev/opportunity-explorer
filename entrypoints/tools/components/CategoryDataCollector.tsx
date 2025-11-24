import React, { useState } from 'react';
import { Button, Space, Progress, Statistic, Alert, Tag, Modal, message, Row, Col, Card, Descriptions } from 'antd';
import {
    PlayCircleOutlined,
    StopOutlined,
    DeleteOutlined,
    DatabaseOutlined,
    FileTextOutlined,
    FolderOutlined,
    BranchesOutlined,
    DownloadOutlined,
    SettingOutlined
} from '@ant-design/icons';
import { useLiveQuery } from 'dexie-react-hooks';
import { BrowseNodeCrawler, CrawlerConfig, CrawlerProgress } from '@/services/BrowseNodeCrawler';
import { browseNodeDb } from '@/database/browseNodeDb';
import { TabContent } from './TabContent';
import { getSettings } from '../utils/settings';

export const CategoryDataCollector: React.FC = () => {
    const [crawler, setCrawler] = useState<BrowseNodeCrawler | null>(null);

    const [progress, setProgress] = useState<CrawlerProgress>({
        totalNodes: 0,
        processedNodes: 0,
        failedNodes: 0,
        currentLevel: 0,
        status: 'completed'
    });

    // 从设置获取配置
    const settings = getSettings();
    const { marketplaceId, maxConcurrency, retryCount, delayBetweenRequests, enableAutoBackoff } = settings;

    // 实时查询数据库统计
    const dbStats = useLiveQuery(async () => {
        if (!marketplaceId) return null;
        return await browseNodeDb.getMarketplaceStats(marketplaceId);
    }, [marketplaceId]);

    // 创建爬虫实例
    const createCrawler = () => {
        const config: CrawlerConfig = {
            marketplaceId,
            maxConcurrency,
            retryCount,
            delayBetweenRequests
        };

        const newCrawler = new BrowseNodeCrawler(config);
        newCrawler.onProgress(setProgress);
        setCrawler(newCrawler);

        return newCrawler;
    };

    // 开始爬取
    const handleStart = async () => {
        try {
            const newCrawler = createCrawler();
            await newCrawler.start();
            message.success('爬取完成!');
        } catch (error) {
            message.error('爬取失败: ' + (error instanceof Error ? error.message : String(error)));
        }
    };

    // 停止爬取
    const handleStop = () => {
        if (crawler) {
            crawler.stop();
            setCrawler(null);
            message.warning('爬取已停止');
        }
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

    // 导出 CSV
    const handleExportCSV = async () => {
        try {
            const csv = await browseNodeDb.exportToCSV(marketplaceId);
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `browse-nodes-${marketplaceId}-${Date.now()}.csv`;
            a.click();
            URL.revokeObjectURL(url);
            message.success('导出成功!');
        } catch (error) {
            message.error('导出失败: ' + (error instanceof Error ? error.message : String(error)));
        }
    };

    // 计算进度百分比
    const getProgressPercent = () => {
        if (progress.totalNodes === 0) return 0;
        return Math.round((progress.processedNodes / progress.totalNodes) * 100);
    };

    // 获取状态标签
    const getStatusTag = () => {
        const statusConfig = {
            running: { color: 'processing', text: '爬取中' },
            completed: { color: 'success', text: '已完成' },
            failed: { color: 'error', text: '失败' }
        };

        const config = statusConfig[progress.status];
        return <Tag color={config.color}>{config.text}</Tag>;
    };

    const isRunning = progress.status === 'running';

    return (
        <TabContent
            icon={<DatabaseOutlined />}
            title="分类数据采集"
            extra={dbStats && <Tag color="blue">{dbStats.totalNodes.toLocaleString()} 个节点</Tag>}
        >
            <Space direction="vertical" size="large" className="w-full">
                {/* 当前配置信息 */}
                <Card
                    type="inner"
                    title={
                        <Space>
                            <SettingOutlined />
                            <span>当前配置</span>
                            <Tag color="cyan">来自插件设置</Tag>
                        </Space>
                    }
                    size="small"
                >
                    <Descriptions column={2} size="small" bordered>
                        <Descriptions.Item label="市场 ID">{marketplaceId}</Descriptions.Item>
                        <Descriptions.Item label="最大并发数">{maxConcurrency}</Descriptions.Item>
                        <Descriptions.Item label="当前并发数">
                            {progress.currentConcurrency !== undefined ? (
                                <Tag color={progress.currentConcurrency < maxConcurrency ? 'warning' : 'success'}>
                                    {progress.currentConcurrency}
                                </Tag>
                            ) : (
                                '-'
                            )}
                        </Descriptions.Item>
                        <Descriptions.Item label="失败重试次数">{retryCount}</Descriptions.Item>
                        <Descriptions.Item label="初始请求间隔">{delayBetweenRequests} ms</Descriptions.Item>
                        <Descriptions.Item label="当前请求间隔">
                            {progress.currentDelay !== undefined ? (
                                <Tag color={progress.currentDelay > delayBetweenRequests ? 'warning' : 'default'}>
                                    {progress.currentDelay} ms
                                </Tag>
                            ) : (
                                '-'
                            )}
                        </Descriptions.Item>
                        <Descriptions.Item label="智能退避" span={2}>
                            <Space>
                                <Tag color={enableAutoBackoff ? 'success' : 'default'}>
                                    {enableAutoBackoff ? '已启用' : '未启用'}
                                </Tag>
                                {progress.rateLimitHits !== undefined && progress.rateLimitHits > 0 && (
                                    <Tag color="error">限流 {progress.rateLimitHits} 次</Tag>
                                )}
                            </Space>
                        </Descriptions.Item>
                    </Descriptions>
                </Card>

                {/* 操作控制 */}
                <Card type="inner" title="操作控制" size="small">
                    <Space wrap size="middle">
                        {progress.status !== 'running' && (
                            <Button
                                type="primary"
                                icon={<PlayCircleOutlined />}
                                onClick={handleStart}
                                size="large"
                            >
                                开始爬取
                            </Button>
                        )}

                        {progress.status === 'running' && (
                            <Button
                                danger
                                icon={<StopOutlined />}
                                onClick={handleStop}
                                size="large"
                            >
                                停止
                            </Button>
                        )}

                        <Button
                            icon={<DownloadOutlined />}
                            onClick={handleExportJSON}
                            size="large"
                        >
                            导出 JSON
                        </Button>

                        <Button
                            icon={<DownloadOutlined />}
                            onClick={handleExportCSV}
                            size="large"
                        >
                            导出 CSV
                        </Button>

                        <Button
                            danger
                            icon={<DeleteOutlined />}
                            onClick={handleClear}
                            size="large"
                        >
                            清空数据
                        </Button>
                    </Space>
                </Card>

                {/* 数据库统计 */}
                {dbStats && (
                    <Card type="inner" title="数据统计" size="small">
                        <Row gutter={[16, 16]}>
                            <Col span={6}>
                                <Card>
                                    <Statistic
                                        title="总节点数"
                                        value={dbStats.totalNodes}
                                        prefix={<DatabaseOutlined style={{ color: '#1890ff' }} />}
                                        valueStyle={{ color: '#1890ff', fontSize: '24px', fontWeight: 'bold' }}
                                    />
                                </Card>
                            </Col>
                            <Col span={6}>
                                <Card>
                                    <Statistic
                                        title="最大层级"
                                        value={dbStats.maxLevel}
                                        prefix={<BranchesOutlined style={{ color: '#722ed1' }} />}
                                        valueStyle={{ color: '#722ed1', fontSize: '24px', fontWeight: 'bold' }}
                                    />
                                </Card>
                            </Col>
                            <Col span={6}>
                                <Card>
                                    <Statistic
                                        title="叶子节点"
                                        value={dbStats.leafNodes}
                                        prefix={<FileTextOutlined style={{ color: '#52c41a' }} />}
                                        valueStyle={{ color: '#52c41a', fontSize: '24px', fontWeight: 'bold' }}
                                    />
                                </Card>
                            </Col>
                            <Col span={6}>
                                <Card>
                                    <Statistic
                                        title="分支节点"
                                        value={dbStats.branchNodes}
                                        prefix={<FolderOutlined style={{ color: '#fa8c16' }} />}
                                        valueStyle={{ color: '#fa8c16', fontSize: '24px', fontWeight: 'bold' }}
                                    />
                                </Card>
                            </Col>
                        </Row>
                    </Card>
                )}

                {/* 爬取进度 */}
                {isRunning && (
                    <Card
                        type="inner"
                        title={
                            <Space>
                                <span>爬取进度</span>
                                {getStatusTag()}
                            </Space>
                        }
                        size="small"
                    >
                        <Progress
                            percent={getProgressPercent()}
                            status={progress.status === 'running' ? 'active' : 'normal'}
                            strokeColor={{
                                '0%': '#1890ff',
                                '100%': '#52c41a'
                            }}
                            strokeWidth={12}
                            style={{ marginBottom: '24px' }}
                        />

                        <Row gutter={[16, 16]}>
                            <Col span={6}>
                                <div className="text-center p-3 bg-blue-50 rounded">
                                    <div className="text-2xl font-bold text-blue-600">{progress.totalNodes}</div>
                                    <div className="text-xs text-gray-500 mt-1">总节点数</div>
                                </div>
                            </Col>
                            <Col span={6}>
                                <div className="text-center p-3 bg-green-50 rounded">
                                    <div className="text-2xl font-bold text-green-600">{progress.processedNodes}</div>
                                    <div className="text-xs text-gray-500 mt-1">已处理</div>
                                </div>
                            </Col>
                            <Col span={6}>
                                <div className="text-center p-3 bg-red-50 rounded">
                                    <div className="text-2xl font-bold text-red-600">{progress.failedNodes}</div>
                                    <div className="text-xs text-gray-500 mt-1">失败</div>
                                </div>
                            </Col>
                            <Col span={6}>
                                <div className="text-center p-3 bg-purple-50 rounded">
                                    <div className="text-2xl font-bold text-purple-600">{progress.currentLevel}</div>
                                    <div className="text-xs text-gray-500 mt-1">当前层级</div>
                                </div>
                            </Col>
                        </Row>
                    </Card>
                )}

                {/* 使用说明 */}
                <Alert
                    message="使用说明"
                    description={
                        <ul className="list-disc list-inside space-y-1 m-0 text-sm">
                            <li>所有配置参数从"插件设置"页面读取,修改配置请前往设置页面</li>
                            <li>使用 BFS 广度优先遍历,递归获取所有分类节点</li>
                            <li>启用智能退避后,遇到 429 错误会自动降速</li>
                            <li>支持停止爬取,进度实时保存到 IndexedDB</li>
                            <li>完成后可导出为 JSON 或 CSV 格式</li>
                        </ul>
                    }
                    type="info"
                    showIcon
                />
            </Space>
        </TabContent>
    );
};
