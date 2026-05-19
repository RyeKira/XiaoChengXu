# 项目协作与提交规则

## 1. 交接记录

- 每次完成阶段性开发、修复、配置调整或重要决策后，必须追加记录到 `DEVELOPMENT_LOG.md`。
- 日志建议包含：`完成内容`、`涉及文件`、`验证结果`、`遗留问题/下一步`。
- 新对话接手项目时，优先阅读 `project-plan.md`、`DEVELOPMENT_LOG.md`、`src/types/index.ts`、`src/utils/mock.ts` 和本文件。

## 2. Git 提交历史要求

- 项目开发过程中必须使用 Git 进行版本管理。
- 每完成一个阶段性工作后，应及时创建 Git commit，避免多个无关任务混在一次提交中。
- 提交信息必须清晰描述本次改动内容，建议使用类似以下格式：
    - `feat: 添加用户登录功能`
    - `fix: 修复列表加载失败问题`
    - `chore: 更新项目规则文档`
    - `docs: 记录阶段性交接说明`
- 提交记录应能体现完整的开发过程，禁止一次性提交所有代码。
- 提交前必须检查 `git status`，确认只提交与本阶段工作相关的文件。
- 不应提交 `node_modules`、`dist`、临时 Office 锁文件、Vite 缓存等生成产物。

## 3. 验证要求

- 涉及 TypeScript、Vue 页面或数据结构变更时，优先运行 `npm run build`。
- 涉及 Mock 数据结构变更时，至少运行 TypeScript 语法检查或完整构建。
- 如果验证命令失败，必须在 `DEVELOPMENT_LOG.md` 和最终回复中说明失败原因。
