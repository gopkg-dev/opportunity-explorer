import React, { useState } from 'react';
import { Card, Tree, Input, Space, Alert, Spin, Typography, Tag, Button, Row, Col, Table } from 'antd';
import { FolderOutlined, ReloadOutlined, SearchOutlined, ShoppingOutlined } from '@ant-design/icons';
import type { DataNode } from 'antd/es/tree';
import { useGetBrowseTreeChildrenQuery, useGetNichesQuery } from '@/api/graphql/generated/graphql-schema';
import { TabContent } from './TabContent';
import { getSettings } from '../utils/settings';

const { Text } = Typography;

interface BrowseTreeNode extends DataNode {
    browseNodeId: string;
    browseNodeName: string;
    isLeaf?: boolean;
    children?: BrowseTreeNode[];
}

export const BrowseTreeTester: React.FC = () => {
    const settings = getSettings();
    const [marketplaceId, setMarketplaceId] = useState<string>(settings.marketplaceId);
    const [inputMarketplaceId, setInputMarketplaceId] = useState<string>(settings.marketplaceId);
    const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

    // 缓存:记录哪些节点已经加载过子节点
    const [loadedNodes, setLoadedNodes] = useState<Set<string>>(new Set());

    // 当前正在加载的节点
    const [loadingNodeId, setLoadingNodeId] = useState<string | null>(null);

    // 查询根节点
    const [{ data: rootData, fetching: rootFetching, error: rootError }, refetchRoot] = useGetBrowseTreeChildrenQuery({
        variables: {
            browseNodeId: null,
            obfuscatedMarketplaceId: marketplaceId
        },
        pause: !marketplaceId
    });

    // 查询选中节点的子节点
    const [{ data: childrenData, fetching: childrenFetching }] = useGetBrowseTreeChildrenQuery({
        variables: {
            browseNodeId: loadingNodeId,
            obfuscatedMarketplaceId: marketplaceId
        },
        pause: !loadingNodeId || !marketplaceId
    });

    // 查询 niches 数据
    const selectedBrowseNodeId = selectedKeys.length > 0 ? String(selectedKeys[0]) : null;
    const [{ data: nichesData, fetching: nichesFetching, error: nichesError }] = useGetNichesQuery({
        variables: {
            filter: {
                obfuscatedMarketplaceId: marketplaceId,
                browseFilter: selectedBrowseNodeId ? { browseNodeId: selectedBrowseNodeId } : undefined,
                rangeFilters: [],
                multiSelectFilters: []
            },
            useNewQuery: true,
            searchImprovementsEnabled: true
        },
        pause: !selectedBrowseNodeId || !marketplaceId
    });

    // 转换 GraphQL 数据为 Tree 组件所需的格式
    const convertToTreeData = (nodes: Array<{ browseNodeId: string; browseNodeName: string } | null> | undefined): BrowseTreeNode[] => {
        if (!nodes || nodes.length === 0) return [];

        return nodes
            .filter((node): node is { browseNodeId: string; browseNodeName: string } => node !== null)
            .map(node => ({
                key: node.browseNodeId,
                title: node.browseNodeName,
                browseNodeId: node.browseNodeId,
                browseNodeName: node.browseNodeName,
                isLeaf: false
            }));
    };

    // 树数据
    const [treeData, setTreeData] = useState<BrowseTreeNode[]>([]);

    // 当根数据加载完成时更新树数据
    React.useEffect(() => {
        if (rootData?.browseTreeChildren) {
            setTreeData(convertToTreeData(rootData.browseTreeChildren));
            setLoadedNodes(new Set());
            setExpandedKeys([]);
            setSelectedKeys([]);
        }
    }, [rootData]);

    // 当子节点数据加载完成时更新树数据
    React.useEffect(() => {
        if (childrenData?.browseTreeChildren && loadingNodeId) {
            const newChildren = convertToTreeData(childrenData.browseTreeChildren);

            // 递归更新树数据
            const updateTreeData = (list: BrowseTreeNode[]): BrowseTreeNode[] =>
                list.map(node => {
                    if (node.browseNodeId === loadingNodeId) {
                        return {
                            ...node,
                            children: newChildren,
                            isLeaf: newChildren.length === 0
                        };
                    }
                    if (node.children) {
                        return {
                            ...node,
                            children: updateTreeData(node.children)
                        };
                    }
                    return node;
                });

            setTreeData(prevData => updateTreeData(prevData));

            // 标记该节点已加载
            setLoadedNodes(prev => new Set(prev).add(loadingNodeId));

            setLoadingNodeId(null);
        }
    }, [childrenData, loadingNodeId]);

    // 加载子节点
    const onLoadData = (treeNode: DataNode): Promise<void> => {
        return new Promise(resolve => {
            const node = treeNode as BrowseTreeNode;

            // 如果已经加载过,直接返回
            if (loadedNodes.has(node.browseNodeId)) {
                resolve();
                return;
            }

            setLoadingNodeId(node.browseNodeId);

            // 等待数据加载完成
            const checkInterval = setInterval(() => {
                if (!childrenFetching) {
                    clearInterval(checkInterval);
                    resolve();
                }
            }, 100);
        });
    };

    const handleMarketplaceSearch = () => {
        setMarketplaceId(inputMarketplaceId);
        setTreeData([]);
        setExpandedKeys([]);
        setSelectedKeys([]);
        setLoadedNodes(new Set());
        refetchRoot();
    };

    const handleReset = () => {
        const defaultMarketplaceId = getSettings().marketplaceId;
        setInputMarketplaceId(defaultMarketplaceId);
        setMarketplaceId(defaultMarketplaceId);
        setTreeData([]);
        setExpandedKeys([]);
        setSelectedKeys([]);
        setLoadedNodes(new Set());
        refetchRoot();
    };

    // Niches 表格列定义(使用分组表头)
    const nichesColumns: any = [
        {
            title: '细分市场',
            key: 'niche',
            width: 150,
            fixed: 'left' as const,
            render: (record: any) => {
                const firstSearchTerm = record.topSearchTermMetrics?.[0]?.searchTerm || record.nicheTitle;
                return <Text strong>{firstSearchTerm}</Text>;
            }
        },
        {
            title: '图片',
            key: 'image',
            width: 70,
            render: (record: any) => (
                <img
                    src={record.referenceAsinImageUrl}
                    alt={record.nicheTitle}
                    style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }}
                />
            )
        },
        {
            title: '热门搜索词',
            dataIndex: 'nicheTitle',
            key: 'nicheTitle',
            width: 180,
            render: (text: string, record: any) => {
                const searchTerms = record.topSearchTermMetrics?.map((t: any) => t.searchTerm).filter(Boolean) || [];
                return (
                    <Space direction="vertical" size={1} style={{ width: '100%' }}>
                        <Text strong style={{ fontSize: 12 }}>{text}</Text>
                        {searchTerms.length > 0 && (
                            <Text type="secondary" style={{ fontSize: 10 }}>
                                {searchTerms.slice(0, 3).join(', ')}
                            </Text>
                        )}
                    </Space>
                );
            }
        },
        {
            title: '点击量最多的商品数量',
            dataIndex: ['nicheSummary', 'productCount'],
            key: 'productCount',
            width: 100,
            align: 'right' as const,
            render: (val: number) => val?.toLocaleString() || '-'
        },
        {
            title: '搜索量',
            children: [
                {
                    title: '总计 (过去 90 天)',
                    key: 'searchVolumeT90',
                    width: 120,
                    align: 'right' as const,
                    render: (record: any) => {
                        const vol = record.nicheSummary?.searchVolumeT90;
                        return vol ? vol.toLocaleString() : '-';
                    }
                },
                {
                    title: '增长 (过去 90 天)',
                    dataIndex: ['nicheSummary', 'searchVolumeGrowthT90'],
                    key: 'searchVolumeGrowthT90',
                    width: 100,
                    align: 'right' as const,
                    render: (val: number) => {
                        if (val === undefined || val === null) return '-';
                        const color = val > 0 ? '#52c41a' : '#ff4d4f';
                        return <span style={{ color }}>{val > 0 ? '+' : ''}{(val * 100).toFixed(2)}%</span>;
                    }
                },
                {
                    title: '总计 (过去 360 天)',
                    key: 'searchVolumeT360',
                    width: 120,
                    align: 'right' as const,
                    render: (record: any) => {
                        const vol = record.nicheSummary?.searchVolumeT360;
                        return vol ? vol.toLocaleString() : '-';
                    }
                },
                {
                    title: '增长 (过去 360 天)',
                    dataIndex: ['nicheSummary', 'searchVolumeGrowthT360'],
                    key: 'searchVolumeGrowthT360',
                    width: 100,
                    align: 'right' as const,
                    render: (val: number) => {
                        if (val === undefined || val === null) return '-';
                        const color = val > 0 ? '#52c41a' : '#ff4d4f';
                        return <span style={{ color }}>{val > 0 ? '+' : ''}{(val * 100).toFixed(2)}%</span>;
                    }
                }
            ]
        },
        {
            title: '最低销量预测 (过去 90 天)',
            dataIndex: ['nicheSummary', 'minimumUnitsSoldT90'],
            key: 'minimumUnitsSoldT90',
            width: 130,
            align: 'right' as const,
            render: (val: number) => val ? val.toLocaleString() + '+' : '-'
        },
        {
            title: '平均月销量趋势预测 (过去 360 天)',
            key: 'avgSalesTrend',
            width: 150,
            align: 'center' as const,
            render: (record: any) => {
                const min = record.nicheSummary?.minimumAverageUnitsSoldT360;
                const max = record.nicheSummary?.maximumAverageUnitsSoldT360;
                if (min !== undefined && max !== undefined) {
                    return `${min.toLocaleString()}-${max.toLocaleString()}`;
                }
                return '-';
            }
        },
        {
            title: '进货额',
            key: 'purchaseAmount',
            width: 90,
            align: 'right' as const,
            render: (record: any) => {
                const avgPrice = record.nicheSummary?.avgPrice;
                if (!avgPrice) return '-';
                const numPrice = typeof avgPrice === 'string' ? parseFloat(avgPrice) : avgPrice;
                return !isNaN(numPrice) ? `${numPrice.toFixed(2)}%` : '-';
            }
        },
        {
            title: '价格数据',
            children: [
                {
                    title: '价格范围',
                    key: 'priceRange',
                    width: 130,
                    align: 'right' as const,
                    render: (record: any) => {
                        const min = record.nicheSummary?.minimumPrice;
                        const max = record.nicheSummary?.maximumPrice;
                        const currency = record.currency || 'USD';
                        if (min === undefined || max === undefined) return '-';
                        const minNum = typeof min === 'string' ? parseFloat(min) : min;
                        const maxNum = typeof max === 'string' ? parseFloat(max) : max;
                        if (isNaN(minNum) || isNaN(maxNum)) return '-';
                        return `${currency}${minNum.toFixed(2)}-${maxNum.toFixed(2)}`;
                    }
                },
                {
                    title: '平均价格',
                    key: 'avgPriceT360',
                    width: 100,
                    align: 'right' as const,
                    render: (record: any) => {
                        const price = record.nicheSummary?.avgPriceT360;
                        const currency = record.currency || 'USD';
                        if (price === undefined || price === null) return '-';
                        const numPrice = typeof price === 'string' ? parseFloat(price) : price;
                        return !isNaN(numPrice) ? `${currency}${numPrice.toFixed(2)}` : '-';
                    }
                },
                {
                    title: '价格趋势',
                    key: 'priceTrend',
                    width: 130,
                    align: 'right' as const,
                    render: (record: any) => {
                        const min = record.nicheSummary?.minimumPrice;
                        const max = record.nicheSummary?.maximumPrice;
                        const currency = record.currency || 'USD';
                        if (min === undefined || max === undefined) return '-';
                        const minNum = typeof min === 'string' ? parseFloat(min) : min;
                        const maxNum = typeof max === 'string' ? parseFloat(max) : max;
                        if (isNaN(minNum) || isNaN(maxNum)) return '-';
                        return `${currency}${minNum.toFixed(2)}-${maxNum.toFixed(2)}`;
                    }
                }
            ]
        }
    ];

    const niches = nichesData?.niches || [];

    return (
        <TabContent
            icon={<FolderOutlined />}
            title="分类浏览与商机发现"
            contentBackground="#ffffff"
        >
            {/* 搜索区域 */}
            <Card type="inner" title="查询参数" className="mb-4">
                    <Space.Compact className="w-full">
                        <Input
                            placeholder="输入 Marketplace ID (例如: ATVPDKIKX0DER)"
                            value={inputMarketplaceId}
                            onChange={e => setInputMarketplaceId(e.target.value)}
                            onPressEnter={handleMarketplaceSearch}
                            prefix={<SearchOutlined />}
                            size="large"
                        />
                        <Button
                            type="primary"
                            size="large"
                            onClick={handleMarketplaceSearch}
                            loading={rootFetching}
                        >
                            查询
                        </Button>
                        <Button
                            size="large"
                            icon={<ReloadOutlined />}
                            onClick={handleReset}
                        >
                            重置
                        </Button>
                    </Space.Compact>
                    <div className="mt-4">
                        <Text type="secondary">当前市场: </Text>
                        <Tag color="green">{marketplaceId}</Tag>
                        {selectedBrowseNodeId && (
                            <>
                                <Text type="secondary"> | 选中分类: </Text>
                                <Tag color="blue">{selectedBrowseNodeId}</Tag>
                            </>
                        )}
                    </div>
                </Card>

                {/* 错误提示 */}
                {rootError && (
                    <Alert
                        message="查询失败"
                        description={`根节点错误: ${rootError.message}`}
                        type="error"
                        showIcon
                        closable
                        className="mb-4"
                    />
                )}

                {/* 主内容区域 - 左右布局 */}
                <div className="flex-1 overflow-hidden">
                    <Row gutter={16} className="h-full">
                        {/* 左侧:树形分类 */}
                        <Col span={5} className="h-full">
                            <Card
                                type="inner"
                                title={
                                    <Space>
                                        <FolderOutlined />
                                        <span>分类树</span>
                                        {treeData.length > 0 && <Tag>{treeData.length} 个根节点</Tag>}
                                    </Space>
                                }
                                className="h-full flex flex-col"
                                styles={{ body: { flex: 1, overflow: 'auto' } }}
                            >
                                {rootFetching && !treeData.length ? (
                                    <div className="flex items-center justify-center h-full">
                                        <Spin size="large" tip="正在加载分类..." />
                                    </div>
                                ) : treeData.length > 0 ? (
                                    <>
                                        <Tree
                                            treeData={treeData}
                                            loadData={onLoadData}
                                            expandedKeys={expandedKeys}
                                            onExpand={keys => setExpandedKeys(keys)}
                                            selectedKeys={selectedKeys}
                                            onSelect={(keys) => {
                                                // 单选模式
                                                setSelectedKeys(keys);
                                            }}
                                            showLine={{ showLeafIcon: false }}
                                            showIcon
                                            defaultExpandParent
                                        />
                                        {childrenFetching && (
                                            <div className="mt-4 text-center">
                                                <Spin size="small" tip="正在加载子节点..." />
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-400">
                                        暂无数据,请查询
                                    </div>
                                )}
                            </Card>
                        </Col>

                        {/* 右侧:Niches 数据展示 */}
                        <Col span={19} className="h-full">
                            <Card
                                type="inner"
                                title={
                                    <Space>
                                        <ShoppingOutlined />
                                        <span>商机数据</span>
                                        {niches.length > 0 && <Tag color="orange">{niches.length} 个商机</Tag>}
                                    </Space>
                                }
                                className="h-full flex flex-col"
                                styles={{ body: { flex: 1, overflow: 'auto' } }}
                            >
                                {nichesError && (
                                    <Alert
                                        message="查询失败"
                                        description={nichesError.message}
                                        type="error"
                                        showIcon
                                        closable
                                        className="mb-4"
                                    />
                                )}

                                {!selectedBrowseNodeId ? (
                                    <div className="flex items-center justify-center h-full text-gray-400">
                                        请在左侧选择一个分类节点
                                    </div>
                                ) : nichesFetching ? (
                                    <div className="flex items-center justify-center h-full">
                                        <Spin size="large" tip="正在加载商机数据..." />
                                    </div>
                                ) : niches.length > 0 ? (
                                    <Table
                                        dataSource={niches}
                                        columns={nichesColumns}
                                        rowKey="nicheId"
                                        pagination={{
                                            pageSize: 20,
                                            showSizeChanger: true,
                                            showTotal: total => `共 ${total} 条`,
                                            pageSizeOptions: ['10', '20', '50', '100']
                                        }}
                                        scroll={{ x: 2200, y: 'calc(100vh - 400px)' }}
                                        size="small"
                                        bordered
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-400">
                                        该分类下暂无商机数据
                                    </div>
                                )}
                            </Card>
                        </Col>
                    </Row>
                </div>
            </TabContent>
    );
};
