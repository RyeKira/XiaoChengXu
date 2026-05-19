# 项目开发日志 (Development Log)

## 2026-05-19

### 1. 项目初始化与架构搭建
- **技术选型**：确立 Vue 3 + Vite + Capacitor + Vant 4 + Pinia + TypeScript。
- **环境初始化**：
    - 手动配置 `package.json` 并安装依赖。
    - 搭建 `src` 目录结构（views, components, store, router, types, utils）。
    - 配置 `vite.config.ts`、`tsconfig.json` 路径别名。
    - 初始化 `Capacitor` 配置文件。
- **基础骨架**：
    - 编写 `index.html`、`main.ts`、`App.vue`。
    - 实现基础路由配置及 `Home.vue` 首页原型。
    - 定义核心数据模型接口 (`src/types/index.ts`)。
- **版本控制**：初始化 Git 仓库，建立规范的提交历史。

### 2. 模拟数据准备 (进行中)
- **任务描述**：构建大学英语四级 (CET-4) 难度样例数据。
- **数据要求**：每个义项包含 3 条语境卡片，其中至少一条来自权威英英解释。
