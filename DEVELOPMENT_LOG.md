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

### 3. 交接规则确认
- **固定约定**：后续每次完成开发、修复、配置或重要决策后，都要把工作内容追加到本文件，保证新对话只阅读 `project-plan.md`、`DEVELOPMENT_LOG.md`、`src/types/index.ts`、`src/utils/mock.ts` 即可接手。
- **记录格式**：建议每次追加包含 `完成内容`、`涉及文件`、`验证结果`、`遗留问题/下一步` 四项，避免只写笼统进度。
- **当前交接背景**：项目已完成 Vue 3 + Vite + Vant 4 + Pinia + Capacitor 6 基础架构和 CET-4 Mock 数据准备，下一阶段准备进入移动端 UI 页面开发。
- **补充建议**：如后续任务变复杂，可在项目根目录新增 `NEXT_STEPS.md` 作为短期任务看板；`DEVELOPMENT_LOG.md` 继续作为已完成工作的事实记录，避免把计划和历史混在一起。

### 4. 首页学习工作台与 Mock 数据第一批扩充
- **完成内容**：
    - 扩充 `src/utils/mock.ts` 到 82 个 CET-4 风格单词、82 个义项、246 条语境卡片。
    - 语境生成规则调整为：每个义项至少 1 条英英释义风格 `system` 语境，其余语境按现代典型应用场景生成，例如校园、考试、职场、新闻、科技、交通、规则、日常沟通、社交媒体、健康、消费等。
    - 将首页从单按钮原型改为移动端学习工作台，包含今日统计、词表选择、语境闪卡、反馈按钮和语境样例列表。
    - 闪卡正面展示英文语境，并对目标单词进行高亮和斜体强调；点击翻面后先展示语境翻译，再展示当前单词的全部义项翻译。
    - 为最近一批示例词中的 `attract`、`available`、`average`、`aware`、`balance`、`benefit`、`beyond`、`bitter`、`boundary`、`budget` 添加手工语境覆盖，修正模板生成导致的部分不自然表达。
    - 在 `main.ts` 注册 Vant 插件，保证 Vant 组件可正常渲染。
    - 将 `vue-tsc` 升级到 `^2.2.12`，并将 `typescript` 收窄到 `~5.6.3`，修复旧 `vue-tsc` 与新 TypeScript 组合导致的构建错误。
- **涉及文件**：
    - `src/utils/mock.ts`
    - `src/views/Home.vue`
    - `src/main.ts`
    - `package.json`
    - `package-lock.json`
    - `DEVELOPMENT_LOG.md`
- **验证结果**：
    - `npm run build`：通过。
    - `npx tsc --noEmit --module esnext --target es2020 --moduleResolution node src/types/index.ts src/utils/mock.ts`：通过。
- **遗留问题/下一步**：
    - 400 个单词目标当前完成 82 个，后续可继续沿 `WORD_SEEDS + WORD_SCENES + 生成器` 结构分批补齐。
    - 当前仓库把 `node_modules` 纳入了 Git 跟踪，后续建议单独处理为 `.gitignore` + `git rm --cached -r node_modules dist`，避免依赖安装和构建产物污染提交。
    - 开发服务器前台运行正常显示 `http://127.0.0.1:5173/`，但后台 `Start-Process` 启动后进程会退出，后续如需浏览器预览可直接在前台运行 `npm run dev -- --host 127.0.0.1 --port 5173`。

### 5. Git 提交与项目规则补充
- **完成内容**：
    - 新增 `PROJECT_RULES.md`，明确每完成阶段性工作后必须进行 Git commit，并要求提交信息清晰、能体现完整开发过程，禁止一次性提交所有代码。
    - 新增 `.gitignore`，忽略 `node_modules/`、`dist/`、Vite/Vue 缓存、日志文件和 Office 临时锁文件。
    - 准备将已被跟踪的 `node_modules` 从 Git 索引移除但保留本地文件，减少后续依赖安装造成的提交污染。
- **涉及文件**：
    - `PROJECT_RULES.md`
    - `.gitignore`
    - `DEVELOPMENT_LOG.md`
- **验证结果**：
    - 上一阶段已执行 `npm run build` 并通过。
- **遗留问题/下一步**：
    - 后续每个独立阶段完成后都应单独提交，例如数据扩充、页面功能、样式优化、构建配置修复应尽量拆分为可读的 commit。

### 6. 交接总览与数据规范补充
- **完成内容**：
    - 新增 `WORD_CONTEXT_GUIDELINES.md`，规定后续添加单词、义项和语境卡片时必须遵守的数据质量标准。
    - 更新 `PROJECT_RULES.md`，明确添加单词必须遵守 `WORD_CONTEXT_GUIDELINES.md`，并补充项目开发方法：小步迭代、先闭环后扩展、每阶段实现后验证、记录、提交。
    - 确认当前阶段已完成：首页学习工作台、闪卡翻面交互、82 个 CET-4 风格 Mock 词条、Vant 注册、构建工具链修复、Git 提交规则和生成产物忽略规则。
- **全局规划**：
    - 第一阶段：完成可展示的学习闭环原型，包括首页、词表、语境闪卡、反馈按钮和 Mock 数据。
    - 第二阶段：继续扩充高质量 CET-4 词库，目标逐步补到 400 个词；每批扩充必须遵守 `WORD_CONTEXT_GUIDELINES.md`，并进行人工抽查。
    - 第三阶段：抽离学习状态逻辑，使用 Pinia 管理当前词表、当前卡片、反馈结果、复习计划和本地统计。
    - 第四阶段：实现独立页面路由，包括词表页、学习闪卡页、单词详情页、投稿语境页和学习统计页。
    - 第五阶段：实现简化记忆曲线调度函数和本地持久化，让“认识 / 模糊 / 忘记”真正影响下一次复习时间。
    - 第六阶段：完善移动端视觉、截图材料和课程设计文档，保证项目演示与提交材料一致。
- **下一步建议**：
    - 优先清理并确认当前 Git 状态，确保 `node_modules`、`dist` 不再进入版本控制。
    - 下一次开发建议从 Pinia 学习状态模块开始，把首页中的临时状态迁移到 store，为后续多页面做准备。
    - 词库扩充不要一次性追求 400 个；建议每批 40-80 个，并对抽象词、介词、形容词进行手工语境覆盖。
- **开发方法确认**：
    - 当前项目开发遵守小步迭代方法：先做可运行 MVP，再分阶段补齐数据、状态、页面和文档。
    - 每个阶段都应执行“读上下文 -> 改动 -> 验证 -> 写日志 -> Git commit”的流程。
    - 提交历史必须能体现开发过程，禁止最后一次性提交所有代码。

### 7. 架构、质量与测试规范补充
- **完成内容**：
    - 将本项目适用的 9 条通用开发规范写入 `PROJECT_RULES.md`，覆盖模块化架构、UI/业务/数据分离、Pinia 状态集中管理、常量化、单一职责、代码复用、lint 与类型检查、关键逻辑测试以及 CI 自动验证。
    - 规范内容已按当前技术栈改写为 `Vue 3 + Pinia + TypeScript + Capacitor` 可直接执行的表述，避免照搬原生 Android/iOS 术语。
- **涉及文件**：
    - `PROJECT_RULES.md`
    - `DEVELOPMENT_LOG.md`
- **验证结果**：
    - 本次为文档更新，未修改运行时代码；已完成结构补充并保存。
- **遗留问题/下一步**：
    - 后续可以继续补充更细的项目级约束，例如 `store` 命名规则、`services` 分层边界、测试覆盖优先级和 GitHub Actions 的具体 workflow 要求。
