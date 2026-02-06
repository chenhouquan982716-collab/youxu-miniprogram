# 有序APP (Orderly APP)

本项目采用前后端分离架构，旨在构建一个高效、可扩展的小程序应用。

## 技术栈规划

### 前端 (小程序/H5/App)
- **框架**: [Uni-app](https://uniapp.dcloud.net.cn/)
- **核心库**: Vue 3 + TypeScript
- **构建工具**: Vite
- **UI 组件库**: (待定，推荐 uni-ui 或 uview-plus)
- **状态管理**: Pinia

### 后端 (API 服务)
- **框架**: [NestJS](https://nestjs.com/)
- **语言**: TypeScript
- **运行时**: Node.js
- **数据库**: PostgreSQL (推荐)
- **ORM**: Prisma

## 目录结构
- `frontend/`: 存放 Uni-app 前端代码
- `backend/`: 存放 NestJS 后端代码

## 快速开始

### 前端
进入 `frontend` 目录，安装依赖并运行：
```bash
cd frontend
pnpm install
pnpm dev:mp-weixin  # 运行微信小程序开发环境
```

### 后端
进入 `backend` 目录，安装依赖并运行：
```bash
cd backend
pnpm install
pnpm start:dev
```
