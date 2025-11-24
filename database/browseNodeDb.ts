import Dexie, { Table } from 'dexie';

/**
 * 浏览节点数据结构
 */
export interface BrowseNode {
    nodeId: string;
    nodeName: string;
    level: number;
    isLeaf: boolean;
    parentId: string | null;
    marketplaceId: string;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * 爬取任务数据结构
 */
export interface CrawlTask {
    id?: number;
    nodeId: string | null;
    parentId: string | null;
    level: number;
    marketplaceId: string;
    status: 'pending' | 'processing' | 'completed' | 'failed';
    error?: string;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * 浏览节点数据库
 */
class BrowseNodeDatabase extends Dexie {
    browseNodes!: Table<BrowseNode, string>;
    crawlTasks!: Table<CrawlTask, number>;

    constructor() {
        super('BrowseNodeDatabase');

        // Version 2: 移除 crawlSessions 表
        this.version(2).stores({
            browseNodes: 'nodeId, marketplaceId, level, isLeaf, parentId, [marketplaceId+level]',
            crawlTasks: '++id, nodeId, parentId, marketplaceId, status, level',
            crawlSessions: null // 删除 crawlSessions 表
        });

        // Version 1: 原始版本（保留用于数据库升级）
        this.version(1).stores({
            browseNodes: 'nodeId, marketplaceId, level, isLeaf, parentId, [marketplaceId+level]',
            crawlTasks: '++id, nodeId, parentId, marketplaceId, status, level',
            crawlSessions: '++id, marketplaceId, status, startedAt'
        });
    }

    /**
     * 清空指定市场的所有数据
     */
    async clearMarketplace(marketplaceId: string): Promise<void> {
        await this.transaction('rw', [this.browseNodes, this.crawlTasks], async () => {
            await this.browseNodes.where('marketplaceId').equals(marketplaceId).delete();
            await this.crawlTasks.where('marketplaceId').equals(marketplaceId).delete();
        });
    }

    /**
     * 获取指定市场的统计信息
     */
    async getMarketplaceStats(marketplaceId: string) {
        const totalNodes = await this.browseNodes.where('marketplaceId').equals(marketplaceId).count();
        const leafNodes = await this.browseNodes.where({ marketplaceId, isLeaf: true }).count();
        const maxLevel = await this.browseNodes.where('marketplaceId').equals(marketplaceId).toArray().then(nodes => {
            return Math.max(...nodes.map(n => n.level), 0);
        });

        return {
            totalNodes,
            leafNodes,
            maxLevel,
            branchNodes: totalNodes - leafNodes
        };
    }

    /**
     * 获取指定节点的所有子节点
     */
    async getChildren(nodeId: string, marketplaceId: string): Promise<BrowseNode[]> {
        return await this.browseNodes.where({ parentId: nodeId, marketplaceId }).toArray();
    }

    /**
     * 获取指定层级的所有节点
     */
    async getNodesByLevel(level: number, marketplaceId: string): Promise<BrowseNode[]> {
        return await this.browseNodes.where({ marketplaceId, level }).toArray();
    }

    /**
     * 导出数据为 JSON
     */
    async exportToJSON(marketplaceId: string): Promise<string> {
        const nodes = await this.browseNodes.where('marketplaceId').equals(marketplaceId).toArray();
        return JSON.stringify(nodes, null, 2);
    }

    /**
     * 导出数据为 CSV
     */
    async exportToCSV(marketplaceId: string): Promise<string> {
        const nodes = await this.browseNodes.where('marketplaceId').equals(marketplaceId).toArray();
        const headers = ['nodeId', 'nodeName', 'level', 'isLeaf', 'parentId', 'marketplaceId', 'createdAt', 'updatedAt'];
        const rows = nodes.map(node => [
            node.nodeId,
            `"${node.nodeName.replace(/"/g, '""')}"`,
            node.level,
            node.isLeaf,
            node.parentId || '',
            node.marketplaceId,
            node.createdAt.toISOString(),
            node.updatedAt.toISOString()
        ]);

        return [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    }
}

export const browseNodeDb = new BrowseNodeDatabase();
