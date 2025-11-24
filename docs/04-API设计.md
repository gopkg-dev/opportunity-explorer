# REST API 设计

## 一、API 概述

后端提供 REST API 供管理后台使用,用于管理分类、任务和客户端。

**Base URL**: `http://localhost:8080/api/admin`

## 二、分类管理 API

### 2.1 获取分类列表

```
GET /api/admin/categories
```

**Query 参数**:

- `marketplace_id`: 市场ID (可选)
- `parent_id`: 父分类ID (可选)
- `leaf`: 是否叶子节点 (可选)
- `page`: 页码 (默认1)
- `page_size`: 每页数量 (默认20)

**Response**:

```json
{
  "code": 0,
  "data": {
    "items": [
      {
        "id": 1,
        "browseNodeId": "1063498",
        "marketplaceId": "ATVPDKIKX0DER",
        "name": "Electronics",
        "level": 0,
        "leaf": false
      }
    ],
    "total": 100,
    "page": 1,
    "pageSize": 20
  }
}
```

### 2.2 获取分类详情

```
GET /api/admin/categories/:id
```

### 2.3 创建分类

```
POST /api/admin/categories
```

### 2.4 为分类生成任务

```
POST /api/admin/categories/:id/tasks
```

**Request Body**:

```json
{
  "taskTypes": ["niche_list", "asin_list"]
}
```

## 三、任务管理 API

### 3.1 获取任务列表

```
GET /api/admin/tasks
```

**Query 参数**:

- `status`: 任务状态 (可选)
- `task_type`: 任务类型 (可选)
- `client_id`: 客户端ID (可选)
- `page`: 页码
- `page_size`: 每页数量

### 3.2 获取任务详情

```
GET /api/admin/tasks/:id
```

### 3.3 更新任务状态

```
PUT /api/admin/tasks/:id/status
```

**Request Body**:

```json
{
  "status": "pending"
}
```

### 3.4 重试任务

```
POST /api/admin/tasks/:id/retry
```

### 3.5 删除任务

```
DELETE /api/admin/tasks/:id
```

### 3.6 任务统计

```
GET /api/admin/tasks/stats
```

**Response**:

```json
{
  "code": 0,
  "data": {
    "total": 1000,
    "pending": 100,
    "assigned": 50,
    "running": 20,
    "completed": 800,
    "failed": 30
  }
}
```

## 四、客户端管理 API

### 4.1 获取客户端列表

```
GET /api/admin/clients
```

**Query 参数**:

- `status`: 状态 (online/offline/busy)
- `page`: 页码
- `page_size`: 每页数量

### 4.2 获取客户端详情

```
GET /api/admin/clients/:id
```

### 4.3 获取客户端任务历史

```
GET /api/admin/clients/:id/tasks
```

### 4.4 更新客户端状态

```
PUT /api/admin/clients/:id/status
```

### 4.5 删除客户端

```
DELETE /api/admin/clients/:id
```

### 4.6 获取在线客户端

```
GET /api/admin/clients/online
```

## 五、统计 API

### 5.1 总览统计

```
GET /api/admin/stats/overview
```

**Response**:

```json
{
  "code": 0,
  "data": {
    "clients": {
      "total": 100,
      "online": 80,
      "busy": 20
    },
    "tasks": {
      "total": 10000,
      "completed": 8000,
      "failed": 500
    },
    "categories": {
      "total": 5000,
      "leaf": 3000
    }
  }
}
```

### 5.2 客户端统计

```
GET /api/admin/stats/clients
```

### 5.3 任务统计

```
GET /api/admin/stats/tasks
```

### 5.4 分类统计

```
GET /api/admin/stats/categories
```

## 六、通用响应格式

### 6.1 成功响应

```json
{
  "code": 0,
  "message": "success",
  "data": {}
}
```

### 6.2 错误响应

```json
{
  "code": 1001,
  "message": "参数错误",
  "data": null
}
```

### 6.3 错误码

| 错误码 | 说明 |
|-------|------|
| 0 | 成功 |
| 1001 | 参数错误 |
| 1002 | 资源不存在 |
| 1003 | 权限不足 |
| 5000 | 服务器内部错误 |
| 5001 | 数据库错误 |

## 七、相关文档

- [系统架构](./01-系统架构.md)
- [通信协议](./03-通信协议.md)
