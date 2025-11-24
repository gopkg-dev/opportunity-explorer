import React, { useState, useEffect } from 'react';
import { Card, Select, Input, Button, Space, Alert, Spin, Typography, message } from 'antd';
import { CopyOutlined, ThunderboltOutlined } from '@ant-design/icons';
import {
    useAxGetAsinsQuery,
    useGetNichesQuery,
    useGetNicheQuery,
    useGetBrowseTreeChildrenQuery,
    useAxGetAsinDataAddpQuery,
    // ASIN 相关
    useAxGetAsinsIntegQuery,
    useNichesByAsinQuery,
    // Niche 相关
    useGetTopPerformanceNichesQuery,
    useGetTopPerformanceNichesT180Query,
    useGetTrendingNichesQuery,
    useGetTrendingNichesByPdrMetricsQuery,
    // 搜索相关
    useAxSearchQueryQuery
} from '@/api/graphql/generated/graphql-schema';
import { TabContent } from './TabContent';
import { useUserContext } from '../contexts/UserContext';

const { Text } = Typography;
const { TextArea } = Input;

type ApiFunction =
    // 已有的
    | 'axGetAsins'
    | 'getNiches'
    | 'getNiche'
    | 'getBrowseTreeChildren'
    | 'axGetAsinDataAddp'
    // ASIN 相关
    | 'axGetAsinsInteg'
    | 'nichesByAsin'
    // Niche 相关
    | 'getTopPerformanceNiches'
    | 'getTopPerformanceNichesT180'
    | 'getTrendingNiches'
    | 'getTrendingNichesByPdrMetrics'
    // 搜索相关
    | 'axSearchQuery';

export const ApiTester: React.FC = () => {
    const { merchantId: contextMerchantId, marketplaceId: contextMarketplaceId, partnerAccountId: contextPartnerAccountId } = useUserContext();

    const [selectedApi, setSelectedApi] = useState<ApiFunction>('getNiches');
    const [marketplaceId, setMarketplaceId] = useState<string>(contextMarketplaceId);
    const [browseNodeId, setBrowseNodeId] = useState<string>('');
    const [nicheId, setNicheId] = useState<string>('');
    const [asin, setAsin] = useState<string>('');
    const [merchantId, setMerchantId] = useState<string>(contextMerchantId);
    const [partnerAccountId, setPartnerAccountId] = useState<string>(contextPartnerAccountId || '');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [trendDirection, setTrendDirection] = useState<string>('');
    const [shouldFetch, setShouldFetch] = useState(false);

    // 同步 Context 数据到 State
    useEffect(() => {
        if (contextMarketplaceId) {
            setMarketplaceId(contextMarketplaceId);
        }
        if (contextMerchantId) {
            setMerchantId(contextMerchantId);
        }
        if (contextPartnerAccountId) {
            setPartnerAccountId(contextPartnerAccountId);
        }
    }, [contextMarketplaceId, contextMerchantId, contextPartnerAccountId]);

    // axGetAsins Query
    const [{ data: asinsData, fetching: asinsFetching, error: asinsError }] = useAxGetAsinsQuery({
        variables: {
            filter: {
                obfuscatedMarketplaceId: marketplaceId,
                categoryPath: browseNodeId ? [browseNodeId] : []
            }
        },
        pause: selectedApi !== 'axGetAsins' || !shouldFetch || !browseNodeId
    });

    // getNiches Query
    const [{ data: nichesData, fetching: nichesFetching, error: nichesError }] = useGetNichesQuery({
        variables: {
            filter: {
                obfuscatedMarketplaceId: marketplaceId,
                browseFilter: browseNodeId ? { browseNodeId } : undefined,
                rangeFilters: [],
                multiSelectFilters: []
            },
            useNewQuery: true,
            searchImprovementsEnabled: true
        },
        pause: selectedApi !== 'getNiches' || !shouldFetch || !browseNodeId
    });

    // getNiche Query
    const [{ data: nicheData, fetching: nicheFetching, error: nicheError }] = useGetNicheQuery({
        variables: {
            nicheInput: {
                nicheId: nicheId,
                obfuscatedMarketplaceId: marketplaceId
            }
        },
        pause: selectedApi !== 'getNiche' || !shouldFetch || !nicheId
    });

    // getBrowseTreeChildren Query
    const [{ data: browseTreeData, fetching: browseTreeFetching, error: browseTreeError }] = useGetBrowseTreeChildrenQuery({
        variables: {
            browseNodeId: browseNodeId || null,
            obfuscatedMarketplaceId: marketplaceId
        },
        pause: selectedApi !== 'getBrowseTreeChildren' || !shouldFetch
    });

    // axGetAsinDataAddp Query
    const [{ data: asinDataAddpData, fetching: asinDataAddpFetching, error: asinDataAddpError }] = useAxGetAsinDataAddpQuery({
        variables: {
            axAsinDataAddpInput: {
                obfuscatedMarketplaceId: marketplaceId,
                obfuscatedMerchantId: merchantId,
                asin: asin
            }
        },
        pause: selectedApi !== 'axGetAsinDataAddp' || !shouldFetch || !asin || !merchantId
    });

    // === ASIN 相关 ===
    // axGetAsinsInteg Query
    const [{ data: asinsIntegData, fetching: asinsIntegFetching, error: asinsIntegError }] = useAxGetAsinsIntegQuery({
        variables: {
            filter: {
                obfuscatedMarketplaceId: marketplaceId,
                categoryPath: browseNodeId ? [browseNodeId] : []
            }
        },
        pause: selectedApi !== 'axGetAsinsInteg' || !shouldFetch || !browseNodeId
    });

    // nichesByAsin Query
    const [{ data: nichesByAsinData, fetching: nichesByAsinFetching, error: nichesByAsinError }] = useNichesByAsinQuery({
        variables: {
            axAsinDataAddpInput: {
                obfuscatedMarketplaceId: marketplaceId,
                obfuscatedMerchantId: merchantId,
                asin: asin
            }
        },
        pause: selectedApi !== 'nichesByAsin' || !shouldFetch || !asin || !merchantId
    });

    // === Niche 相关 ===
    // getTopPerformanceNiches Query
    const [{ data: topNichesData, fetching: topNichesFetching, error: topNichesError }] = useGetTopPerformanceNichesQuery({
        variables: {
            obfuscatedMarketplaceId: marketplaceId,
            partnerAccountId: partnerAccountId || undefined
        },
        pause: selectedApi !== 'getTopPerformanceNiches' || !shouldFetch
    });

    // getTopPerformanceNichesT180 Query
    const [{ data: topNichesT180Data, fetching: topNichesT180Fetching, error: topNichesT180Error }] = useGetTopPerformanceNichesT180Query({
        variables: {
            obfuscatedMarketplaceId: marketplaceId,
            partnerAccountId: partnerAccountId || undefined
        },
        pause: selectedApi !== 'getTopPerformanceNichesT180' || !shouldFetch
    });

    // getTrendingNiches Query
    const [{ data: trendingNichesData, fetching: trendingNichesFetching, error: trendingNichesError }] = useGetTrendingNichesQuery({
        variables: {
            obfuscatedMarketplaceId: marketplaceId,
            filter: {
                trendingType: (trendDirection === 'DOWN' ? 'DOWN' : 'TOP') as any,
                metric: 'SEARCH_VOLUME_T90' as any,
                sizeOfReults: 10
            },
            partnerAccountId: partnerAccountId || undefined
        },
        pause: selectedApi !== 'getTrendingNiches' || !shouldFetch
    });

    // getTrendingNichesByPdrMetrics Query
    const [{ data: trendingPdrData, fetching: trendingPdrFetching, error: trendingPdrError }] = useGetTrendingNichesByPdrMetricsQuery({
        variables: {
            obfuscatedMarketplaceId: marketplaceId,
            filter: {
                trendingType: 'TOP' as any,
                pdrMetric: 'MOST_NEGATIVE_MENTIONS' as any,
                sizeOfResults: 10
            },
            partnerAccountId: partnerAccountId || undefined
        },
        pause: selectedApi !== 'getTrendingNichesByPdrMetrics' || !shouldFetch
    });

    // === 搜索相关 ===
    // axSearchQuery Query
    const [{ data: searchData, fetching: searchFetching, error: searchError }] = useAxSearchQueryQuery({
        variables: {
            obfuscatedMarketplaceId: marketplaceId,
            searchText: searchTerm || ''
        },
        pause: selectedApi !== 'axSearchQuery' || !shouldFetch
    });

    // 获取当前数据和状态
    const getCurrentData = () => {
        switch (selectedApi) {
            case 'axGetAsins':
                return { data: asinsData, fetching: asinsFetching, error: asinsError };
            case 'getNiches':
                return { data: nichesData, fetching: nichesFetching, error: nichesError };
            case 'getNiche':
                return { data: nicheData, fetching: nicheFetching, error: nicheError };
            case 'getBrowseTreeChildren':
                return { data: browseTreeData, fetching: browseTreeFetching, error: browseTreeError };
            case 'axGetAsinDataAddp':
                return { data: asinDataAddpData, fetching: asinDataAddpFetching, error: asinDataAddpError };
            // ASIN 相关
            case 'axGetAsinsInteg':
                return { data: asinsIntegData, fetching: asinsIntegFetching, error: asinsIntegError };
            case 'nichesByAsin':
                return { data: nichesByAsinData, fetching: nichesByAsinFetching, error: nichesByAsinError };
            // Niche 相关
            case 'getTopPerformanceNiches':
                return { data: topNichesData, fetching: topNichesFetching, error: topNichesError };
            case 'getTopPerformanceNichesT180':
                return { data: topNichesT180Data, fetching: topNichesT180Fetching, error: topNichesT180Error };
            case 'getTrendingNiches':
                return { data: trendingNichesData, fetching: trendingNichesFetching, error: trendingNichesError };
            case 'getTrendingNichesByPdrMetrics':
                return { data: trendingPdrData, fetching: trendingPdrFetching, error: trendingPdrError };
            // 搜索相关
            case 'axSearchQuery':
                return { data: searchData, fetching: searchFetching, error: searchError };
        }
    };

    const { data, fetching, error } = getCurrentData();

    const handleQuery = () => {
        // 验证必填参数
        if (!marketplaceId) {
            message.error('请输入 Marketplace ID');
            return;
        }

        // 需要分类 ID 的 API
        if (['axGetAsins', 'getNiches', 'axGetAsinsInteg'].includes(selectedApi) && !browseNodeId) {
            message.error('请输入分类 ID');
            return;
        }

        // 需要 Niche ID 的 API
        if (['getNiche'].includes(selectedApi) && !nicheId) {
            message.error('请输入 Niche ID');
            return;
        }

        // 需要 ASIN 的 API
        if (selectedApi === 'nichesByAsin' && !asin) {
            message.error('请输入 ASIN');
            return;
        }

        // axGetAsinDataAddp 需要 ASIN 和 MerchantID
        if (selectedApi === 'axGetAsinDataAddp') {
            if (!asin) {
                message.error('请输入 ASIN');
                return;
            }
            if (!merchantId) {
                message.error('请输入 Merchant ID');
                return;
            }
        }

        // getBrowseTreeChildren, searchQuery 等可选参数的 API 不需要额外验证

        setShouldFetch(true);
    };

    const handleCopy = () => {
        if (data) {
            const jsonString = JSON.stringify(data, null, 2);
            navigator.clipboard.writeText(jsonString);
            message.success('已复制到剪贴板');
        }
    };

    const apiOptions = [
        {
            label: '📍 常用接口',
            options: [
                { label: 'getBrowseTreeChildren - 获取分类树子节点', value: 'getBrowseTreeChildren' },
                { label: 'getNiches - Niche 视图', value: 'getNiches' },
                { label: 'getNiche - 细分市场详细信息', value: 'getNiche' },
                { label: 'axGetAsins - ASIN 视图', value: 'axGetAsins' },
                { label: 'axGetAsinDataAddp - ASIN 详细数据 (含趋势和评论)', value: 'axGetAsinDataAddp' }
            ]
        },
        {
            label: '📦 ASIN 相关',
            options: [
                { label: 'axGetAsinsInteg - ASIN 列表 (集成版)', value: 'axGetAsinsInteg' },
                { label: 'nichesByAsin - 根据 ASIN 反查 Niche', value: 'nichesByAsin' }
            ]
        },
        {
            label: '🎯 Niche 相关',
            options: [
                { label: 'getTopPerformanceNiches - 热门 Niche (T90)', value: 'getTopPerformanceNiches' },
                { label: 'getTopPerformanceNichesT180 - 热门 Niche (T180)', value: 'getTopPerformanceNichesT180' },
                { label: 'getTrendingNiches - 趋势 Niche', value: 'getTrendingNiches' },
                { label: 'getTrendingNichesByPdrMetrics - 趋势 Niche (PDR指标)', value: 'getTrendingNichesByPdrMetrics' }
            ]
        },
        {
            label: '🔍 搜索相关',
            options: [
                { label: 'axSearchQuery - 通用搜索', value: 'axSearchQuery' }
            ]
        }
    ];

    return (
        <TabContent
            icon={<ThunderboltOutlined />}
            title="接口测试"
            contentBackground="#ffffff"
        >
            <Space direction="vertical" size="large" className="w-full">
                    {/* 参数配置区域 */}
                    <Card type="inner" title="参数配置">
                        <Space direction="vertical" size="middle" className="w-full">
                            {/* 选择 API */}
                            <div>
                                <Text strong>选择 API 函数:</Text>
                                <Select
                                    className="w-full mt-2"
                                    value={selectedApi}
                                    onChange={(value) => {
                                        setSelectedApi(value);
                                        setShouldFetch(false);
                                    }}
                                    options={apiOptions}
                                    size="large"
                                />
                            </div>

                            {/* Marketplace ID */}
                            <div>
                                <Text strong>Marketplace ID:</Text>
                                <Input
                                    className="mt-2"
                                    value={marketplaceId}
                                    onChange={(e) => setMarketplaceId(e.target.value)}
                                    placeholder="例如: ATVPDKIKX0DER"
                                    size="large"
                                />
                            </div>

                            {/* 分类 ID */}
                            {(['axGetAsins', 'getNiches', 'getBrowseTreeChildren', 'axGetAsinsInteg'].includes(selectedApi)) && (
                                <div>
                                    <Text strong>
                                        分类 ID (Browse Node ID)
                                        {selectedApi === 'getBrowseTreeChildren' && <Text type="secondary"> (可选,为空则获取根节点)</Text>}
                                        :
                                    </Text>
                                    <Input
                                        className="mt-2"
                                        value={browseNodeId}
                                        onChange={(e) => setBrowseNodeId(e.target.value)}
                                        placeholder={selectedApi === 'getBrowseTreeChildren' ? '留空获取根节点,或输入如: 1063498' : '例如: 1063498'}
                                        size="large"
                                    />
                                </div>
                            )}

                            {/* Niche ID */}
                            {(['getNiche'].includes(selectedApi)) && (
                                <div>
                                    <Text strong>Niche ID:</Text>
                                    <Input
                                        className="mt-2"
                                        value={nicheId}
                                        onChange={(e) => setNicheId(e.target.value)}
                                        placeholder="例如: 4ed60789ea72b2836dc03469ecaf06bf"
                                        size="large"
                                    />
                                </div>
                            )}

                            {/* ASIN */}
                            {(['axGetAsinDataAddp', 'nichesByAsin'].includes(selectedApi)) && (
                                <div>
                                    <Text strong>ASIN:</Text>
                                    <Input
                                        className="mt-2"
                                        value={asin}
                                        onChange={(e) => setAsin(e.target.value)}
                                        placeholder="例如: B07S7WF3S3"
                                        size="large"
                                    />
                                </div>
                            )}

                            {/* Merchant ID */}
                            {(['axGetAsinDataAddp', 'nichesByAsin'].includes(selectedApi)) && (
                                <div>
                                    <Text strong>Merchant ID:</Text>
                                    <Input
                                        className="mt-2"
                                        value={merchantId}
                                        onChange={(e) => setMerchantId(e.target.value)}
                                        placeholder="例如: A2LWMRZ9NZJRVQ"
                                        size="large"
                                    />
                                </div>
                            )}

                            {/* Partner Account ID (可选) */}
                            {(['getTopPerformanceNiches', 'getTopPerformanceNichesT180'].includes(selectedApi)) && (
                                <div>
                                    <Text strong>Partner Account ID <Text type="secondary">(可选)</Text>:</Text>
                                    <Input
                                        className="mt-2"
                                        value={partnerAccountId}
                                        onChange={(e) => setPartnerAccountId(e.target.value)}
                                        placeholder="可选"
                                        size="large"
                                    />
                                </div>
                            )}

                            {/* 搜索词 (可选) */}
                            {selectedApi === 'axSearchQuery' && (
                                <div>
                                    <Text strong>搜索词 <Text type="secondary">(可选)</Text>:</Text>
                                    <Input
                                        className="mt-2"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="输入搜索关键词"
                                        size="large"
                                    />
                                </div>
                            )}

                            {/* 趋势方向 (可选) */}
                            {selectedApi === 'getTrendingNiches' && (
                                <div>
                                    <Text strong>趋势方向 <Text type="secondary">(可选)</Text>:</Text>
                                    <Input
                                        className="mt-2"
                                        value={trendDirection}
                                        onChange={(e) => setTrendDirection(e.target.value)}
                                        placeholder="例如: UP 或 DOWN"
                                        size="large"
                                    />
                                </div>
                            )}

                            {/* 查询按钮 */}
                            <Button
                                type="primary"
                                size="large"
                                onClick={handleQuery}
                                loading={fetching}
                                block
                            >
                                执行查询
                            </Button>
                        </Space>
                    </Card>

                    {/* 错误提示 */}
                    {error && (
                        <Alert
                            message="查询失败"
                            description={error.message}
                            type="error"
                            showIcon
                            closable
                        />
                    )}

                    {/* 加载状态 */}
                    {fetching && (
                        <div className="flex items-center justify-center py-12">
                            <Spin size="large" tip="正在查询..." />
                        </div>
                    )}

                    {/* 结果显示 */}
                    {!fetching && data && (
                        <Card
                            type="inner"
                            title={
                                <Space className="w-full justify-between">
                                    <span>查询结果</span>
                                    <Button
                                        icon={<CopyOutlined />}
                                        onClick={handleCopy}
                                        type="primary"
                                    >
                                        复制 JSON
                                    </Button>
                                </Space>
                            }
                        >
                            <TextArea
                                value={JSON.stringify(data, null, 2)}
                                readOnly
                                autoSize={{ minRows: 20, maxRows: 40 }}
                                style={{
                                    fontFamily: 'monospace',
                                    fontSize: 13,
                                    backgroundColor: '#f5f5f5'
                                }}
                            />
                        </Card>
                    )}

                    {/* 使用说明 */}
                    <Alert
                        message="使用说明"
                        description={
                            <ul className="list-disc list-inside space-y-1 m-0">
                                <li><strong>getBrowseTreeChildren</strong>: 获取分类树的子节点,分类 ID 为空时获取根节点</li>
                                <li><strong>getNiches</strong>: Niche 视图 - 根据分类 ID 获取该分类下的商机列表</li>
                                <li><strong>getNiche</strong>: 细分市场详细信息 - 根据 Niche ID 获取单个商机的详细信息(包括趋势、评论等)</li>
                                <li><strong>axGetAsins</strong>: ASIN 视图 - 根据分类 ID 获取该分类下的所有 ASIN 产品列表</li>
                                <li><strong>axGetAsinDataAddp</strong>: ASIN 详细数据 - 获取指定 ASIN 的完整数据,包括产品信息、趋势数据、Niche 关联、评论洞察(PDR)等</li>
                                <li>Marketplace ID 和 Merchant ID 已自动从用户上下文中获取并填充</li>
                                <li>点击"复制 JSON"按钮可以将结果复制到剪贴板</li>
                            </ul>
                        }
                        type="info"
                        showIcon
                    />
                </Space>
            </TabContent>
    );
};
