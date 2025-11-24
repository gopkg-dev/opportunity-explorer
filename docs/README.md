# Amazon 商机爬虫后端系统文档

## 📖 文档说明

本项目使用 **GoFiber + MySQL + RabbitMQ** 构建分布式爬虫任务管理平台。

## 📚 文档导航

### 核心文档

1. **[系统架构](./01-系统架构.md)** - 系统定位、技术栈选型、架构设计
2. **[数据库设计](./02-数据库设计.md)** - 完整的数据库表结构、ER图、迁移指南
3. **[通信协议](./03-通信协议.md)** - WebSocket 消息格式和类型定义
4. **[API设计](./04-API设计.md)** - REST API 接口文档和响应格式
5. **[核心模块实现](./05-核心模块实现.md)** - WebSocket Hub、任务调度器、MQ服务
6. **[业务流程](./06-业务流程.md)** - 分类/商机/ASIN 采集流程图
7. **[部署运维](./07-部署运维.md)** - Docker部署、监控、安全、扩展性
8. **[开发指南](./08-开发指南.md)** - 快速开始、开发优先级、调试技巧

### 快速导航

**第一步**: [系统架构](./01-系统架构.md) - 了解整体设计
**第二步**: [数据库设计](./02-数据库设计.md) - 查看表结构
**第三步**: [通信协议](./03-通信协议.md) - 了解通信协议
**第四步**: [API设计](./04-API设计.md) - 查看管理后台API
**第五步**: [部署运维](./07-部署运维.md) - Docker部署

---

## 🏗️ 系统架构

查看 [系统架构文档](./01-系统架构.md)

**核心功能:**
- 分类管理: Amazon 分类树数据采集
- 任务调度: 智能任务分配和负载均衡
- 客户端管理: 实时监控插件状态
- 双向通信: WebSocket 实时通信
- 数据推送: RabbitMQ 消息队列

**技术栈:**
- **语言**: Go 1.21+
- **框架**: GoFiber v2.52+
- **数据库**: MySQL 8.0+
- **消息队列**: RabbitMQ 3.12+
- **缓存**: Redis 7.0+

---

## 💾 数据库设计

**[查看完整数据库设计文档](./02-数据库设计.md)**

**核心表:**

1. **categories** - 分类表(Amazon分类树)
2. **tasks** - 任务表(任务管理和状态追踪)
3. **clients** - 客户端表(插件客户端信息)
4. **task_logs** - 任务日志表(审计追踪)
5. **crawled_data** - 爬取数据缓存表(可选)

**包含内容:**
- ER 关系图(Mermaid)
- 完整表结构 SQL
- 字段说明和索引
- 数据库迁移指南
- 性能优化建议
- 常用查询示例

---

## 🔌 WebSocket协议

查看 [通信协议文档](./03-通信协议.md)

**客户端 → 服务端消息:**
- `register` - 注册连接
- `heartbeat` - 心跳保活
- `request_task` - 请求任务
- `task_status` - 状态更新
- `task_result` - 提交结果
- `error` - 错误报告

**服务端 → 客户端消息:**
- `register_ack` - 注册响应
- `heartbeat_ack` - 心跳响应
- `task_assign` - 任务分配
- `no_task` - 无可用任务
- `task_cancel` - 任务取消

---

## 🌐 REST API

查看 [API设计文档](./04-API设计.md)

**分类管理:**
- `GET /api/admin/categories` - 获取分类列表
- `POST /api/admin/categories/:id/tasks` - 生成任务

**任务管理:**
- `GET /api/admin/tasks` - 获取任务列表
- `GET /api/admin/tasks/stats` - 任务统计

**客户端管理:**
- `GET /api/admin/clients` - 获取客户端列表
- `GET /api/admin/clients/online` - 在线客户端

---

## 🚀 部署指南

查看 [部署运维文档](./07-部署运维.md)

**快速启动:**

```bash
# 1. 克隆代码
git clone <repo-url>
cd opportunity-crawler-backend

# 2. 启动服务
docker-compose up -d

# 3. 检查健康
curl http://localhost:8080/health
```

**服务端口:**
- 后端服务: `8080`
- MySQL: `3306`
- Redis: `6379`
- RabbitMQ: `5672` (AMQP)
- RabbitMQ管理: `15672`

---

## 🛠️ 开发指南

查看 [开发指南文档](./08-开发指南.md)

**初始化项目:**

```bash
# 1. 安装Go依赖
go mod download

# 2. 数据库迁移
migrate -path scripts/migrations -database "mysql://..." up

# 3. 运行开发服务
go run cmd/server/main.go
```

---

## 📊 业务流程

查看 [业务流程文档](./06-业务流程.md)

**核心流程:**
1. 分类数据采集流程(递归采集)
2. Niche 数据采集流程(列表+详情)
3. ASIN 数据采集流程(列表+详情)

---

## 🔗 相关资源

- [GoFiber 官方文档](https://docs.gofiber.io/)
- [GORM 官方文档](https://gorm.io/docs/)
- [RabbitMQ 教程](https://www.rabbitmq.com/getstarted.html)
- [MySQL 官方文档](https://dev.mysql.com/doc/)
