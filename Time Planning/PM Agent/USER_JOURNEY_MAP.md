# “有序”小程序 - 用户旅行地图 (User Journey Map)

这份地图参考了您提供的结构图样式，以**首页（守护空间）**为绝对核心，梳理了用户从“初见”到“日常”，再到“重启”和“成就”的完整流转逻辑。

## 逻辑结构说明
- **核心节点（深色）**：用户停留时间最长、交互最高频的页面。
- **分支路径（浅色）**：从核心节点延伸出的具体功能或流程。
- **特色路径**：独特的“重启/救赎”闭环。

```mermaid
graph LR
    %% 样式定义：模拟参考图的视觉风格
    %% core: 核心页面（深蓝色背景，白色文字）
    classDef core fill:#4A90E2,stroke:#333,stroke-width:0px,color:white,rx:20,ry:20,font-size:14px;
    %% node: 普通节点（白色背景，灰色边框）
    classDef node fill:#fff,stroke:#E0E0E0,stroke-width:1px,color:#333,rx:20,ry:20,font-size:12px;
    %% action: 动作节点（浅灰色背景）
    classDef action fill:#F5F7FA,stroke:#E0E0E0,stroke-width:1px,color:#666,rx:20,ry:20,font-size:12px;

    %% ====================================================
    %% 1. 入口与初见 (Onboarding)
    %% ====================================================
    Visitor[游客/初见]:::node --> Guide[情感引导页<br/>(树的独白)]:::node
    Guide --> TargetSet[目标设定<br/>(AI对话)]:::node
    TargetSet --> PlanGen[生成360天计划]:::action
    PlanGen --> PlanConfirm[确认种植]:::action
    
    %% 汇聚到核心
    PlanConfirm --> Home
    Login[微信一键登录]:::node --> Home

    %% ====================================================
    %% 2. 核心枢纽：首页 (守护空间)
    %% ====================================================
    Home(首页<br/>守护空间):::core

    %% ====================================================
    %% 3. 分支 A：日常执行与陪伴 (Daily Loop)
    %% ====================================================
    Home --> DailyTask[今日微行动]:::node
    DailyTask --> DoTask[执行任务<br/>(5-15min)]:::action
    DoTask --> CheckIn[一键浇灌/打卡]:::core
    CheckIn --> Feedback[树的生长反馈<br/>(光效/音效)]:::action
    Feedback --> Home

    %% ====================================================
    %% 4. 分支 B：中断与救赎 (Reset Loop - 特色)
    %% ====================================================
    Home -.->|中断后进入| ResetFlow[情感抚慰弹窗<br/>(别抱歉,我都在)]:::node
    ResetFlow --> ResetChoice[重启决策]:::core
    
    ResetChoice --> LocalReset[局部重启<br/>(顺延任务)]:::action
    ResetChoice --> GlobalReset[全局轻重启<br/>(保留树高/新芽)]:::action
    
    LocalReset --> MiniPlan[激活迷你计划<br/>(减负回归)]:::node
    GlobalReset --> MiniPlan
    MiniPlan --> Home

    %% ====================================================
    %% 5. 分支 C：成就与复盘 (Achievement)
    %% ====================================================
    Home -->|上滑/点击| Footprint[成长足迹/年轮]:::node
    Footprint --> Review[周期复盘]:::core
    
    Review --> Report[10天小结报告]:::action
    Review --> Medal[解锁勋章/果实]:::action
    Medal --> Share[分享成就]:::action
    
    %% 个人中心
    Home --> Mine[我的]:::core
    Mine --> Settings[偏好设置]:::node
    Mine --> History[历史档案]:::node
```

## 路径详解

### 1. 启程路径 (Onboarding)
- **游客/初见** -> **情感引导**：用户第一次打开，看到的是一棵等待被领养的树，文字传达“陪伴”而非“管理”。
- **目标设定** -> **首页**：通过简单的 AI 对话（如“我想减肥”），生成计划并确认种植，直接进入首页。

### 2. 陪伴路径 (Daily Loop)
- **首页** -> **今日微行动** -> **浇灌**：这是最高频的路径。用户不需要去寻找任务，任务就挂在树的旁边。
- **反馈**：点击浇灌后，树会发光或轻微生长，给予即时的视觉奖赏。

### 3. 救赎路径 (Reset Loop) - **核心差异点**
- **中断进入** -> **情感抚慰**：当用户断签 3 天以上回归时，不会看到红色的“失败”，而是温柔的“你回来了”。
- **重启决策** -> **迷你计划**：用户选择顺延或重新发芽，系统会自动开启 3 天的“减负模式”（迷你计划），帮助用户轻松找回状态，最终回到首页。

### 4. 收获路径 (Achievement)
- **成长足迹** -> **周期复盘**：用户想看过去成就时，进入复盘页面，查看每 10 天生成的里程碑（果实）。
- **我的**：管理个人设置和历史数据。
