# 07 — AI 项目推荐清单

> 精选 9 个 OpenCode 生态项目，涵盖核心工具、Agent 编排、Skill 扩展和前端设计。

← [上一章：实战工作流](/chapters/06-workflow) · [返回总纲](/)

---

## 核心工具

### 1. OpenCode

| 项 | 值 |
|-----|-----|
| 官网 | [opencode.ai](https://opencode.ai/) |
| GitHub | ⭐ 100K+ |
| 定位 | 终端 AI 编程助手，Claude Code 开源替代 |
| 安装 | `curl -fsSL https://opencode.ai/install | bash` |

**亮点**：多 Provider 支持（Anthropic / OpenAI / Gemini / OpenRouter / 本地模型），零配置即可启动，内置 LSP 集成、文件编辑、终端操作。

**适合人群**：所有需要 AI 辅助编程的开发者。终端党首选。

---

### 2. Oh My OpenCode

| 项 | 值 |
|-----|-----|
| GitHub | [code-yeongyu/oh-my-opencode](https://github.com/code-yeongyu/oh-my-opencode) |
| ⭐ | 36.7K+ |
| 定位 | Agent 编排框架，OpenCode 的「超级增强包」 |
| 安装 | `git clone` 后按 README 配置 |

**亮点**：Sisyphus（编排调度）、Prometheus（计划生成）、Atlas（计划执行）、Oracle（高 IQ 咨询）、Hephaestus（深度自治）。将 OpenCode 从单 Agent 升级为多 Agent 团队。

**核心理念**：
- 顶级 AI（Claude Sonnet）做架构决策，减少返工
- 便宜 AI（Haiku / GPT-4o-mini）做简单任务，节省 token
- Agent 间自动路由，人类只需下达高层指令

**适合人群**：需要处理复杂项目、追求效率最大化的高级开发者。

---

## Skill 生态

### 3. fast-edit

| 项 | 值 |
|-----|-----|
| GitHub | [includewudi/fast-edit](https://github.com/includewudi/fast-edit) |
| 定位 | AI 快速编辑写入 Skill |
| 安装 | clone 到 skill 目录 |

**亮点**：行号定位编辑，500 行文件 3 处修改 < 0.1s（传统 Edit 工具需 ~15s）。支持批量编辑、粘贴保存、自动备份与回滚、语法验证。

**核心命令**：`replace` / `batch` / `paste` / `verify` / `restore`

**适合人群**：所有 OpenCode 用户。编辑大文件的必备 Skill。

---

### 4. oh-my-opencode-config

| 项 | 值 |
|-----|-----|
| GitHub | [includewudi/oh-my-opencode-config](https://github.com/includewudi/oh-my-opencode-config) |
| 定位 | OpenCode 配置管理 Skill |
| 安装 | clone 到 skill 目录 |

**亮点**：提供 OpenCode 配置的最佳实践模板，涵盖 Provider 设置、模型路由、Skill 加载路径、Agent 行为参数等。新手开箱即用，老手快速调优。

**适合人群**：刚上手 OpenCode 的用户，或需要标准化团队配置的 Lead。

---

### 5. Superpowers

| 项 | 值 |
|-----|-----|
| GitHub | [obra/superpowers](https://github.com/obra/superpowers) |
| ⭐ | 70K+ |
| 定位 | 完整开发工作流 Skill 集合 |
| 安装 | clone 到 skill 目录 |

**亮点**：覆盖开发全流程的 Skill 包——TDD、系统化调试、Git Worktree、代码审查、计划编写与执行、头脑风暴、并行 Agent 调度。每个 Skill 都是生产级实践的提炼。

**精选 Skill**：

| Skill | 用途 |
|-------|------|
| `test-driven-development` | 红绿重构循环 |
| `systematic-debugging` | 结构化排错 |
| `using-git-worktrees` | 多分支并行开发 |
| `dispatching-parallel-agents` | Agent 并发调度 |
| `writing-plans` | Prometheus 风格计划 |
| `verification-before-completion` | 完成前验证清单 |

**适合人群**：追求工程纪律的开发者。与 Oh My OpenCode 搭配效果最佳。

---

### 6. Skill Creator

| 项 | 值 |
|-----|-----|
| GitHub | [anthropics/skills/.../skill-creator](https://github.com/anthropics/skills/tree/main/skill-creator) |
| 定位 | 创建 Skill 的 Skill（元 Skill） |
| 安装 | clone 到 skill 目录 |

**亮点**：标准化 Skill 开发流程——从需求分析到 `SKILL.md` 生成。确保新 Skill 符合 Anthropic 规范，包含正确的触发条件、工具声明、安全边界。

**适合人群**：想要封装团队经验为可复用 Skill 的开发者。

---

## 前端与 UI

### 7. ui-ux-pro-max

| 项 | 值 |
|-----|-----|
| GitHub | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| 定位 | 前端 UI/UX 设计 Skill |
| 安装 | clone 到 skill 目录 |

**亮点**：让 AI Agent 在前端开发中具备设计感——响应式布局、配色方案、组件层级、交互细节。不再只是「能用」，而是「好看好用」。

**适合人群**：全栈开发者，特别是后端强、前端弱的同学。

---

### 8. Claude Frontend Design

| 项 | 值 |
|-----|-----|
| GitHub | [anthropics/claude-code/.../frontend-design](https://github.com/anthropics/claude-code/tree/main/.claude/skills/frontend-design) |
| 定位 | Claude 官方前端设计 Skill |
| 来源 | Claude Code 内置 |

**亮点**：Anthropic 官方出品，针对 Claude 模型优化的前端设计指导。包含组件结构、样式系统、可访问性、动画等方面的 Prompt Engineering。

**适合人群**：使用 Claude 系模型做前端的开发者。

---

## 浏览器自动化

### 9. Agent Browser

| 项 | 值 |
|-----|-----|
| GitHub | [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) |
| 定位 | AI 浏览器操作 Skill |
| 安装 | clone 到 skill 目录 |

**亮点**：让 AI Agent 控制真实浏览器——导航、点击、输入、截图、提取内容。基于 Playwright，支持有头/无头模式。适用于 Web 测试、数据采集、自动化流程。

**适合人群**：需要 AI 与 Web 页面交互的开发者（测试、爬虫、RPA）。

---

## 推荐安装顺序

针对不同阶段，按优先级安装：

### 🟢 第一阶段：基础必装

```
1. OpenCode              # 核心工具
2. fast-edit             # 编辑效率 10x 提升
3. oh-my-opencode-config # 快速配好配置
```

### 🟡 第二阶段：效率升级

```
4. Oh My OpenCode        # 多 Agent 编排
5. Superpowers           # 工程工作流
```

### 🔵 第三阶段：按需扩展

```
6. ui-ux-pro-max         # 需要做前端时
7. Frontend Design       # Claude 模型 + 前端
8. Agent Browser         # 需要浏览器自动化时
9. Skill Creator         # 想自己写 Skill 时
```

---

## 一句话总结

> **OpenCode 是引擎，Oh My OpenCode 是变速箱，Skill 是零件库。**
> 组合得当，一个人 = 一支团队。

← [上一章：实战工作流](/chapters/06-workflow) · [返回总纲](/)
