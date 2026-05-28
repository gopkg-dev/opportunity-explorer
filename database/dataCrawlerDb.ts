import Dexie, { Table } from 'dexie';

/**
 * Niche列表数据（来自getNiches）
 */
export interface NicheListItem {
    nicheId: string;
    marketplaceId: string;
    browseNodeId: string; // 所属分类ID
    // 从getNiches返回的基础数据
    title?: string;
    searchVolume?: number;
    competitionScore?: number;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Niche详情数据（来自getNiche）
 */
export interface NicheDetail {
    nicheId: string;
    marketplaceId: string;
    // 详细数据将存储为JSON
    rawData: any;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * ASIN列表数据（来自axGetAsins）
 */
export interface AsinListItem {
    asin: string;
    marketplaceId: string;
    browseNodeId: string; // 所属分类ID
    // 从axGetAsins返回的基础数据
    title?: string;
    price?: number;
    rank?: number;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * ASIN详情数据（来自axGetAsinDataAddp）
 */
export interface AsinDetail {
    asin: string;
    marketplaceId: string;
    merchantId: string;
    // 详细数据将存储为JSON
    rawData: any;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * 采集任务配置
 */
export interface CrawlTask {
    id?: number;
    taskName: string;
    marketplaceId: string;
    merchantId?: string;
    rootBrowseNodeId: string; // 根分类ID
    rootBrowseNodeName: string; // 根分类名称
    crawlTypes: ('niches' | 'asins')[]; // 要采集的数据类型
    concurrency: number; // 并发数
    delay: number; // 延迟(ms)
    status: 'pending' | 'running' | 'paused' | 'completed' | 'failed';
    progress: {
        totalNodes: number; // 总节点数
        processedNodes: number; // 已处理节点数
        nichesTotal: number; // niches总数
        nichesCompleted: number; // niches已完成
        asinsTotal: number; // asins总数
        asinsCompleted: number; // asins已完成
    };
    createdAt: Date;
    updatedAt: Date;
    completedAt?: Date;
}

/**
 * 数据采集数据库
 */
class DataCrawlerDatabase extends Dexie {
    nicheList!: Table<NicheListItem, string>;
    nicheDetails!: Table<NicheDetail, string>;
    asinList!: Table<AsinListItem, string>;
    asinDetails!: Table<AsinDetail, string>;
    crawlTasks!: Table<CrawlTask, number>;

    constructor() {
        super('DataCrawlerDatabase');

        this.version(1).stores({
            nicheList: 'nicheId, marketplaceId, browseNodeId, [marketplaceId+browseNodeId]',
            nicheDetails: 'nicheId, marketplaceId',
            asinList: 'asin, marketplaceId, browseNodeId, [marketplaceId+browseNodeId]',
            asinDetails: '[asin+marketplaceId], asin, marketplaceId, merchantId',
            crawlTasks: '++id, marketplaceId, rootBrowseNodeId, status'
        });
    }

    /**
     * 创建采集任务
     */
    async createTask(task: Omit<CrawlTask, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> {
        return await this.crawlTasks.add({
            ...task,
            createdAt: new Date(),
            updatedAt: new Date()
        });
    }

    /**
     * 更新任务进度
     */
    async updateTaskProgress(taskId: number, progress: Partial<CrawlTask['progress']>): Promise<void> {
        await this.crawlTasks.update(taskId, {
            progress: {
                ...(await this.crawlTasks.get(taskId))?.progress,
                ...progress
            } as CrawlTask['progress'],
            updatedAt: new Date()
        });
    }

    /**
     * 更新任务状态
     */
    async updateTaskStatus(taskId: number, status: CrawlTask['status'], completedAt?: Date): Promise<void> {
        await this.crawlTasks.update(taskId, {
            status,
            updatedAt: new Date(),
            completedAt
        });
    }

    /**
     * 获取指定分类下的所有Niche
     */
    async getNichesByBrowseNode(marketplaceId: string, browseNodeId: string): Promise<NicheListItem[]> {
        return await this.nicheList.where({ marketplaceId, browseNodeId }).toArray();
    }

    /**
     * 获取指定分类下的所有ASIN
     */
    async getAsinsByBrowseNode(marketplaceId: string, browseNodeId: string): Promise<AsinListItem[]> {
        return await this.asinList.where({ marketplaceId, browseNodeId }).toArray();
    }

    /**
     * 清空指定市场的所有数据
     */
    async clearMarketplace(marketplaceId: string): Promise<void> {
        await this.transaction('rw', [this.nicheList, this.nicheDetails, this.asinList, this.asinDetails, this.crawlTasks], async () => {
            await this.nicheList.where('marketplaceId').equals(marketplaceId).delete();
            await this.nicheDetails.where('marketplaceId').equals(marketplaceId).delete();
            await this.asinList.where('marketplaceId').equals(marketplaceId).delete();
            await this.asinDetails.where('marketplaceId').equals(marketplaceId).delete();
            await this.crawlTasks.where('marketplaceId').equals(marketplaceId).delete();
        });
    }
}

export const dataCrawlerDb = new DataCrawlerDatabase();
