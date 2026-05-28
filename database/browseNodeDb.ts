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
    namePath: string;
    idPath: string;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * 浏览节点数据库
 */
class BrowseNodeDatabase extends Dexie {
    browseNodes!: Table<BrowseNode, string>;

    constructor() {
        super('BrowseNodeDatabase');

        this.version(1).stores({
            browseNodes: 'nodeId, marketplaceId, level, isLeaf, parentId, idPath, namePath, [marketplaceId+level]'
        });
    }

    /**
     * 清空指定市场的所有数据
     */
    async clearMarketplace(marketplaceId: string): Promise<void> {
        await this.browseNodes.where('marketplaceId').equals(marketplaceId).delete();
    }

    /**
     * 获取指定市场的统计信息
     */
    async getMarketplaceStats(marketplaceId: string) {
        const totalNodes = await this.browseNodes.where('marketplaceId').equals(marketplaceId).count();
        const leafNodes = await this.browseNodes.where({ marketplaceId, isLeaf: true }).count();
        const maxLevel = await this.browseNodes
            .where('marketplaceId')
            .equals(marketplaceId)
            .toArray()
            .then((nodes) => {
                return Math.max(...nodes.map((n) => n.level), 0);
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
     * 从 JSON 导入数据
     */
    async importFromJSON(jsonString: string, marketplaceId: string): Promise<number> {
        try {
            const nodes: BrowseNode[] = JSON.parse(jsonString);

            // 验证数据格式
            if (!Array.isArray(nodes)) {
                throw new Error('JSON 格式错误：数据必须是数组');
            }

            // 转换日期字符串为 Date 对象，并更新 marketplaceId
            const validNodes = nodes.map((node) => ({
                ...node,
                marketplaceId: marketplaceId, // 使用当前市场 ID
                createdAt: new Date(node.createdAt),
                updatedAt: new Date(node.updatedAt)
            }));

            // 批量导入数据（使用 bulkPut 会自动覆盖已存在的记录）
            await this.browseNodes.bulkPut(validNodes);

            return validNodes.length;
        } catch (error) {
            throw new Error(`导入失败: ${error instanceof Error ? error.message : String(error)}`);
        }
    }

    /**
     * 导出数据为 CSV
     */
    async exportToCSV(marketplaceId: string): Promise<string> {
        const nodes = await this.browseNodes.where('marketplaceId').equals(marketplaceId).toArray();
        const headers = ['nodeId', 'nodeName', 'level', 'isLeaf', 'parentId', 'marketplaceId', 'createdAt', 'updatedAt'];
        const rows = nodes.map((node) => [
            node.nodeId,
            `"${node.nodeName.replace(/"/g, '""')}"`,
            node.level,
            node.isLeaf,
            node.parentId || '',
            node.marketplaceId,
            node.createdAt.toISOString(),
            node.updatedAt.toISOString()
        ]);

        return [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    }

    /**
     * 获取指定节点的所有后代节点（基于 idPath）
     */
    async getDescendants(nodeId: string, marketplaceId: string): Promise<BrowseNode[]> {
        const allNodes = await this.browseNodes.where('marketplaceId').equals(marketplaceId).toArray();

        return allNodes.filter((node) => {
            if (!node.idPath) return false;
            // 匹配 idPath 以 "nodeId/" 开头的节点（子节点）
            return node.idPath.startsWith(`${nodeId}/`) || node.idPath === nodeId;
        });
    }

    /**
     * 获取一级分类节点（level 1）
     */
    async getRootNodes(marketplaceId: string): Promise<BrowseNode[]> {
        return await this.browseNodes.where({ marketplaceId, level: 1 }).toArray();
    }
}

export const browseNodeDb = new BrowseNodeDatabase();
