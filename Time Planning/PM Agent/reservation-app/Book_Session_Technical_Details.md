# Book Session - 预约系统技术文档

## 项目概览
**Book Session** 是一个现代化的响应式 Web 应用程序，专为管理时间段预约而设计。它具有极具未来感的深色主题 UI、实时预约历史记录，以及流畅的预约调度和取消体验。

## 技术栈

### 前端 (Frontend)
- **框架**: [Next.js 16.1.4](https://nextjs.org/) (App Router)
- **语言**: TypeScript
- **样式**: 
  - [Tailwind CSS 4.0](https://tailwindcss.com/)
  - `clsx` & `tailwind-merge` 用于动态类名管理
  - [Lucide React](https://lucide.dev/) 用于图标库
- **状态管理**: React Hooks (`useState`, `useEffect`)

### 后端 (Backend)
- **运行时**: Node.js
- **API**: Next.js Serverless API Routes (`app/api/bookings/route.ts`)
- **数据库**: [Neon](https://neon.tech/) (Serverless PostgreSQL)
- **驱动**: `@neondatabase/serverless`

## 核心功能

1.  **预约管理**
    - **时间段选择**: 用户可以从网格视图中选择可用的时间段。
    - **表单提交**: 采集姓名、电话和备注信息，并进行验证。
    - **即时反馈**: 提交成功后显示“预约已确认 (Booking Confirmed)”弹窗。
    - **实时更新**: 预约后自动刷新可用时间段。

2.  **历史记录与监控**
    - **实时动态**: 显示最新的 10 条预约记录，按时间顺序排列。
    - **自动刷新**: 每 10 秒轮询服务器，保持历史记录同步。
    - **可滚动界面**: 历史记录区域拥有独立的滚动条，保持页面整体布局稳定。

3.  **取消流程**
    - **应用内取消**: 用户可以取消自己的预约（模拟流程）。
    - **确认机制**: “取消预约？是/否” 弹窗，防止误删除操作。

4.  **响应式布局**
    - **固定高度**: 专为单屏浏览优化 (`h-screen`, `overflow-hidden`)，无整体滚动条。
    - **自适应设计**: 使用 CSS Grid 和 Flexbox 确保各个组件（历史记录、时间段、帮助栏）按比例缩放。

## 项目结构

```
reservation-app/
├── app/
│   ├── api/
│   │   └── bookings/
│   │       └── route.ts       # API 端点 (GET, POST, DELETE)
│   ├── components/
│   │   ├── BookingForm.tsx    # 用户输入表单
│   │   ├── BookingHistory.tsx # 实时历史记录动态
│   │   ├── Calendar.tsx       # 日期选择器组件
│   │   └── TimeSlots.tsx      # 时间段网格 & 取消/成功弹窗
│   ├── globals.css            # Tailwind & 全局样式
│   ├── layout.tsx             # 根布局
│   └── page.tsx               # 主控制器 & 布局容器
├── public/                    # 静态资源
└── package.json               # 依赖 & 脚本
```

## 数据库结构 (PostgreSQL)

**表名**: `bookings`

| 字段名 | 类型 | 描述 |
| :--- | :--- | :--- |
| `id` | UUID | 主键 |
| `name` | VARCHAR | 用户姓名 |
| `phone` | VARCHAR | 联系电话 |
| `notes` | TEXT | 可选备注 |
| `booking_date` | DATE | 预约日期 |
| `booking_time` | VARCHAR | 时间段 (例如 "10:00") |
| `created_at` | TIMESTAMP | 记录创建时间 |

## 快速开始

1.  **安装依赖**:
    ```bash
    npm install
    ```

2.  **环境配置**:
    创建一个 `.env.local` 文件，填入你的 Neon 数据库连接字符串:
    ```env
    DATABASE_URL=postgres://user:pass@host/dbname?sslmode=require
    ```

3.  **运行开发服务器**:
    ```bash
    npm run dev
    ```
    在浏览器中打开 [http://localhost:3000](http://localhost:3000)。

## 最近更新
- 实现了全屏固定布局，内部组件独立滚动。
- 在成功弹窗中添加了 "Confirm" (确定) 按钮。
- 集成了 "Cancel Booking" (取消预约) 确认工作流。
- 优化了 API 排序逻辑，确保历史记录按时间顺序显示。
