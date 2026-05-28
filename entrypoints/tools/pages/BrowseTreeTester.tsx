import React, { useState, useMemo } from 'react';
import { Card, Tree, Input, Space, Alert, Spin, Typography, Tag, Row, Col, Table, Statistic } from 'antd';
import { FolderOutlined, SearchOutlined, ShoppingOutlined, DatabaseOutlined } from '@ant-design/icons';
import type { DataNode } from 'antd/es/tree';
import { useGetNichesQuery } from '@/api/graphql/generated/graphql-schema';
import { TabContent } from '../components/TabContent';
import { useUserContext } from '../contexts/UserContext';
import { browseNodeDb } from '@/database/browseNodeDb';
import { useLiveQuery } from 'dexie-react-hooks';

const { Text } = Typography;

interface BrowseTreeNode extends DataNode {
    browseNodeId: string;
    browseNodeName: string;
    isLeaf?: boolean;
    children?: BrowseTreeNode[];
}

export const BrowseTreeTester: React.FC = () => {
    const { marketplaceId } = useUserContext();
    const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [searchValue, setSearchValue] = useState<string>('');

    // 从数据库实时查询所有分类节点
    const allNodes = useLiveQuery(async () => {
        if (!marketplaceId) return [];
        return await browseNodeDb.browseNodes.where('marketplaceId').equals(marketplaceId).toArray();
    }, [marketplaceId]);

    // 查询 niches 数据
    const selectedBrowseNodeId = selectedKeys.length > 0 ? String(selectedKeys[0]) : null;

    // 获取选中节点的信息
    const selectedNode = useMemo(() => {
        if (!selectedBrowseNodeId || !allNodes) return null;
        return allNodes.find((node) => node.nodeId === selectedBrowseNodeId);
    }, [selectedBrowseNodeId, allNodes]);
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

    // 将扁平数据转换为树形结构
    const treeData = useMemo<BrowseTreeNode[]>(() => {
        if (!allNodes || allNodes.length === 0) return [];

        // 构建节点映射
        const nodeMap = new Map<string, BrowseTreeNode>();
        const rootNodes: BrowseTreeNode[] = [];

        // 第一遍：创建所有节点
        allNodes.forEach((node) => {
            const treeNode: BrowseTreeNode = {
                key: node.nodeId,
                title: node.nodeName,
                browseNodeId: node.nodeId,
                browseNodeName: node.nodeName,
                isLeaf: node.isLeaf,
                children: []
            };
            nodeMap.set(node.nodeId, treeNode);
        });

        // 第二遍：建立父子关系
        allNodes.forEach((node) => {
            const treeNode = nodeMap.get(node.nodeId);
            if (!treeNode) return;

            if (node.parentId === null) {
                // 根节点
                rootNodes.push(treeNode);
            } else {
                // 子节点，添加到父节点的 children
                const parentNode = nodeMap.get(node.parentId);
                if (parentNode) {
                    if (!parentNode.children) {
                        parentNode.children = [];
                    }
                    parentNode.children.push(treeNode);
                }
            }
        });

        // 按 nodeName 排序
        const sortTree = (nodes: BrowseTreeNode[]): BrowseTreeNode[] => {
            return nodes
                .sort((a, b) => a.browseNodeName.localeCompare(b.browseNodeName))
                .map((node) => ({
                    ...node,
                    children: node.children && node.children.length > 0 ? sortTree(node.children) : undefined
                }));
        };

        return sortTree(rootNodes);
    }, [allNodes]);

    // 统计信息
    const stats = useMemo(() => {
        if (!allNodes) return { total: 0, leaf: 0, branch: 0, maxLevel: 0 };

        const total = allNodes.length;
        const leaf = allNodes.filter((n) => n.isLeaf).length;
        const branch = total - leaf;
        const maxLevel = allNodes.length > 0 ? Math.max(...allNodes.map((n) => n.level)) : 0;

        return { total, leaf, branch, maxLevel };
    }, [allNodes]);

    // 搜索过滤
    const filteredTreeData = useMemo(() => {
        if (!searchValue) return treeData;

        const filterTree = (nodes: BrowseTreeNode[]): BrowseTreeNode[] => {
            const filtered: BrowseTreeNode[] = [];

            for (const node of nodes) {
                const matches = node.browseNodeName.toLowerCase().includes(searchValue.toLowerCase());
                const filteredChildren = node.children ? filterTree(node.children) : undefined;

                if (matches || (filteredChildren && filteredChildren.length > 0)) {
                    filtered.push({
                        ...node,
                        children: filteredChildren && filteredChildren.length > 0 ? filteredChildren : node.children
                    });
                }
            }

            return filtered;
        };

        return filterTree(treeData);
    }, [treeData, searchValue]);

    // 展开搜索结果
    const handleSearch = (value: string) => {
        setSearchValue(value);
        if (value) {
            // 展开所有匹配的节点的父节点
            const expandedKeys: React.Key[] = [];
            const collectKeys = (nodes: BrowseTreeNode[]) => {
                nodes.forEach((node) => {
                    if (node.children && node.children.length > 0) {
                        expandedKeys.push(node.key);
                        collectKeys(node.children);
                    }
                });
            };
            collectKeys(filteredTreeData);
            setExpandedKeys(expandedKeys);
        }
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
            render: (record: any) => <img src={record.referenceAsinImageUrl} alt={record.nicheTitle} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} />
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
                        <Text strong style={{ fontSize: 12 }}>
                            {text}
                        </Text>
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
                        return (
                            <span style={{ color }}>
                                {val > 0 ? '+' : ''}
                                {(val * 100).toFixed(2)}%
                            </span>
                        );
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
                        return (
                            <span style={{ color }}>
                                {val > 0 ? '+' : ''}
                                {(val * 100).toFixed(2)}%
                            </span>
                        );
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
            render: (val: number) => (val ? val.toLocaleString() + '+' : '-')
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
        <TabContent icon={<FolderOutlined />} title="分类浏览与商机发现" contentBackground="#ffffff">
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                {/* 统计信息 */}
                <Card
                    type="inner"
                    title="数据统计"
                    extra={
                        <Space>
                            <Text type="secondary">当前市场:</Text>
                            <Tag color="green">{marketplaceId}</Tag>
                            {selectedNode && (
                                <>
                                    <Text type="secondary">选中分类:</Text>
                                    <Tag color="blue">
                                        {selectedNode.nodeName} ({selectedNode.nodeId})
                                    </Tag>
                                </>
                            )}
                        </Space>
                    }
                    style={{ marginBottom: 16 }}
                >
                    <Row gutter={16}>
                        <Col span={6}>
                            <Statistic title="总节点数" value={stats.total} prefix={<DatabaseOutlined />} valueStyle={{ color: '#1890ff' }} />
                        </Col>
                        <Col span={6}>
                            <Statistic title="叶子节点" value={stats.leaf} valueStyle={{ color: '#52c41a' }} />
                        </Col>
                        <Col span={6}>
                            <Statistic title="分支节点" value={stats.branch} valueStyle={{ color: '#fa8c16' }} />
                        </Col>
                        <Col span={6}>
                            <Statistic title="最大层级" value={stats.maxLevel} valueStyle={{ color: '#722ed1' }} />
                        </Col>
                    </Row>
                </Card>

                {/* 主内容区域 - 左右布局 */}
                <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
                    <Row gutter={16} style={{ height: '100%' }}>
                        {/* 左侧:树形分类 */}
                        <Col span={6} style={{ height: '100%' }}>
                            <Card
                                type="inner"
                                title={
                                    <Space>
                                        <FolderOutlined />
                                        <span>分类树</span>
                                        {treeData.length > 0 && <Tag>{treeData.length} 个根节点</Tag>}
                                    </Space>
                                }
                                style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                                styles={{ body: { flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' } }}
                            >
                                {/* 搜索框 */}
                                <Input
                                    placeholder="搜索分类名称..."
                                    prefix={<SearchOutlined />}
                                    value={searchValue}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    allowClear
                                    className="mb-3"
                                />

                                {!allNodes ? (
                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
                                        <Spin size="large" />
                                        <div style={{ color: '#666' }}>正在加载分类...</div>
                                    </div>
                                ) : filteredTreeData.length > 0 ? (
                                    <div style={{ flex: 1, overflow: 'auto', border: '1px solid #d9d9d9', borderRadius: 8, padding: 4, marginTop: 10 }}>
                                        <Tree
                                            treeData={filteredTreeData}
                                            expandedKeys={expandedKeys}
                                            onExpand={(keys) => setExpandedKeys(keys)}
                                            selectedKeys={selectedKeys}
                                            onSelect={(keys) => setSelectedKeys(keys)}
                                            showLine={{ showLeafIcon: false }}
                                            showIcon
                                            virtual
                                        />
                                    </div>
                                ) : searchValue ? (
                                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>未找到匹配的分类</div>
                                ) : (
                                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>暂无数据，请先爬取分类数据</div>
                                )}
                            </Card>
                        </Col>

                        {/* 右侧:Niches 数据展示 */}
                        <Col span={18} style={{ height: '100%' }}>
                            <Card
                                type="inner"
                                title={
                                    <Space>
                                        <ShoppingOutlined />
                                        <span>商机数据</span>
                                        {niches.length > 0 && <Tag color="orange">{niches.length} 个商机</Tag>}
                                    </Space>
                                }
                                style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                                styles={{ body: { flex: 1, overflow: 'auto' } }}
                            >
                                {nichesError && <Alert message="查询失败" description={nichesError.message} type="error" showIcon closable style={{ marginBottom: 16 }} />}

                                {!selectedBrowseNodeId ? (
                                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>请在左侧选择一个分类节点</div>
                                ) : nichesFetching ? (
                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
                                        <Spin size="large" />
                                        <div style={{ color: '#666' }}>正在加载商机数据...</div>
                                    </div>
                                ) : niches.length > 0 ? (
                                    <Table
                                        dataSource={niches}
                                        columns={nichesColumns}
                                        rowKey="nicheId"
                                        pagination={{
                                            pageSize: 20,
                                            showSizeChanger: true,
                                            showTotal: (total) => `共 ${total} 条`,
                                            pageSizeOptions: ['10', '20', '50', '100']
                                        }}
                                        scroll={{ x: 2200 }}
                                        size="small"
                                        bordered
                                    />
                                ) : (
                                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>该分类下暂无商机数据</div>
                                )}
                            </Card>
                        </Col>
                    </Row>
                </div>
            </div>
        </TabContent>
    );
};
