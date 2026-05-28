# 亚马逊商机探测器数据采集

一个基于 WXT + React + TypeScript 的浏览器扩展工具，用于采集、浏览和分析亚马逊类目与 Niche 相关数据，支持接口调试、分类树遍历、ASIN 维度查询与本地数据沉淀。

## 项目定位与能力边界

- 开发方式：全程 AI Vibe Coding（以 AI 辅助快速迭代与验证为主）。
- 可作为浏览器插件开发学习 Demo，适合理解 WXT + React + TypeScript 的工程组织与调试流程。
- 当前版本未包含数据推送功能（例如消息队列、远程仓库、第三方系统自动同步）。
- 项目定位为较完善的 Demo，用于流程验证、接口调试和小规模数据探索。
- 不适合大批量、长时间、高并发的生产级采集任务。
- 如需生产化，请补充任务调度、限流重试、分布式采集、监控告警与合规审计能力。

## 功能介绍

- 分类树浏览与节点下钻：支持按 Marketplace 获取类目树，并逐级遍历 Browse Node。
- Niche 数据采集：支持 Niche 列表、Niche 详情、趋势 Niche、高表现 Niche 数据查询。
- ASIN 数据采集：支持 ASIN 列表查询、ASIN 详情与基于 ASIN 的 Niche 反查。
- 接口测试面板：内置参数配置、请求触发、结果查看与 JSON 一键复制。
- 本地数据存储：基于 Dexie 的浏览节点库和采集库，便于后续分析和导出。
- 页面化工具台：包含分类采集、数据采集、接口测试和工作日志等页面。

## 工作流程图

```mermaid
flowchart TD
 A[启动插件工具台] --> B[读取用户上下文
Marketplace / Merchant / Partner]
 B --> C{选择任务}
 C --> D[分类树浏览
getBrowseTreeChildren]
 C --> E[Niche 采集
getNiches / getNiche]
 C --> F[ASIN 采集
axGetAsins / axGetAsinDataAddp]
 C --> G[趋势分析
Top/Trending Niche]

 D --> H[写入 browseNodeDb]
 E --> I[写入 dataCrawlerDb]
 F --> I
 G --> I

 H --> J[工具页展示与筛选]
 I --> J
 J --> K[结果复核/导出]
```

## 接口测试支持

当前接口测试页支持以下 GraphQL 查询能力：

### 常用接口

- getBrowseTreeChildren：获取分类树子节点（可从根节点开始）
- getNiches：获取 Niche 视图数据
- getNiche：获取 Niche 详情
- axGetAsins：获取 ASIN 视图列表
- axGetAsinDataAddp：获取 ASIN 详细数据（含趋势与评论相关信息）

### ASIN 相关

- axGetAsinsInteg：ASIN 列表（集成版）
- nichesByAsin：根据 ASIN 反查关联 Niche

### Niche 相关

- getTopPerformanceNiches：热门 Niche（T90）
- getTopPerformanceNichesT180：热门 Niche（T180）
- getTrendingNiches：趋势 Niche
- getTrendingNichesByPdrMetrics：基于 PDR 指标的趋势 Niche

### 搜索相关

- axSearchQuery：通用搜索查询

### 常用入参

- obfuscatedMarketplaceId（必填）
- browseNodeId（分类相关接口常用）
- nicheId（Niche 详情接口必填）
- asin（ASIN 相关接口必填）
- obfuscatedMerchantId（部分 ASIN 接口必填）
- partnerAccountId（趋势/热门 Niche 接口可选）

## 图片展示

> 图片位于 doc/images

### 商机浏览

![商机浏览](doc/images/商机浏览.png)

### 分类数据

![分类数据](doc/images/分类数据.png)

### 数据采集

![数据采集](doc/images/数据采集.png)

### 接口测试

![接口测试](doc/images/接口测试.png)

## 快速开始

```bash
npm install
npm run dev
```

常用命令：

- npm run dev：本地开发
- npm run build：构建扩展
- npm run zip：打包发布文件
- npm run compile：TypeScript 类型检查

## 免责协议

本项目仅用于技术研究、学习交流与内部效率提升，不构成任何商业建议或经营承诺。使用者应自行确保：

- 对目标平台的访问与数据处理行为符合当地法律法规。
- 对目标平台的使用符合其服务条款、开发者协议与数据政策。
- 不将本项目用于未授权采集、滥用接口、侵犯隐私或其他违法违规行为。
- 已知限制：当前版本不含数据推送能力，且不面向大规模生产采集场景。

因使用本项目产生的任何直接或间接损失、合规风险或第三方争议，项目维护者不承担责任。

## 开源协议

本项目采用 MIT License 开源。

如果仓库根目录尚未添加 LICENSE 文件，请在发布前补充标准 MIT License 文本，以确保协议声明与代码仓库一致。
