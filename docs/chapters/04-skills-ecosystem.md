# 第四章：Skill 生态详解

> 返回 [总纲](/) | 上一章 [03-oh-my-opencode](/chapters/03-oh-my-opencode)

## 什么是 Skill？

Skill 是一份结构化的指令文档（`SKILL.md`），告诉 AI Agent 在特定场景下该怎么做。

它不是普通 prompt，而是：
- 自带专属工具（可嵌入 MCP Server）
- 限定权限范围
- 按需加载，不污染上下文

## Skill 目录结构

```
~/.config/opencode/skills/     ← 用户级（全局）
  ├── fast-edit/
  │   └── SKILL.md
  ├── superpowers/
  │   └── skills/
  │       ├── test-driven-development/SKILL.md
  │       ├── brainstorming/SKILL.md
  │       └── ...
  └── agent-browser/
      └── SKILL.md

.opencode/skills/              ← 项目级（仅当前项目）
  └── my-custom-skill/
      └── SKILL.md
```

## 推荐 Skill 清单

### 编辑增强类

#### fast-edit — AI 快速编辑写入
- **GitHub**：https://github.com/includewudi/fast-edit
- **解决的问题**：原生 Edit 工具太慢（LSP 同步 + 字符串匹配），500 行文件改 3 处要 15 秒
- **核心能力**：
  - 行号定位编辑（replace/insert/delete），不用输出 old+new 全文
  - 批量操作（batch），一次改多处
  - 剪贴板/stdin 粘贴，支持 base64 编码
  - 代码生成写文件（generate），200+ 行文件压缩输出
  - 自动备份 + 一键回滚
- **性能**：15 秒 → 0.1 秒（100x 提速）
- **安装**：
```bash
git clone https://github.com/includewudi/fast-edit.git \
  ~/.config/opencode/skills/fast-edit
```

### 开发工作流类

#### Superpowers — 完整软件开发方法论
- **GitHub**：https://github.com/obra/superpowers （⭐ 70K）
- **解决的问题**：AI 写代码没有工程纪律，不测试、不规划、不审查
- **核心工作流**：

```
brainstorming → 需求对话 → 设计文档
      ↓
writing-plans → 拆分任务 → 实施计划
      ↓
subagent-driven-development → 子 Agent 逐个执行任务
      ↓
test-driven-development → 红绿重构，先写测试
      ↓
requesting-code-review → 自动代码审查
      ↓
finishing-a-development-branch → 合并/PR
```

- **包含的 Skill**：

| Skill | 功能 |
|-------|------|
| brainstorming | 苏格拉底式需求对话 |
| writing-plans | 拆解实施计划 |
| executing-plans | 批量执行 + 检查点 |
| test-driven-development | 红绿重构 TDD |
| systematic-debugging | 系统化调试 |
| subagent-driven-development | 子 Agent 驱动开发 |
| dispatching-parallel-agents | 并行 Agent 调度 |
| using-git-worktrees | Git Worktree 并行开发 |
| writing-skills | 创建新 Skill 的 Skill |

- **安装**：
```bash
# 在 OpenCode 中
Fetch and follow instructions from \
  https://raw.githubusercontent.com/obra/superpowers/refs/heads/main/.opencode/INSTALL.md
```

### 前端开发类

#### ui-ux-pro-max — 前端 UI/UX Skill
- **GitHub**：https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- **解决的问题**：AI 写的前端代码功能能用但设计很丑
- **核心能力**：设计优先的 UI 开发，注重视觉效果和用户体验
- **安装**：
```bash
git clone https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.git \
  ~/.config/opencode/skills/ui-ux-pro-max
```

#### frontend-design — Claude 前端设计 Skill
- **来源**：Anthropic 官方 Claude Code 插件
- **GitHub**：https://github.com/anthropics/claude-code (plugins/frontend-design)
- **核心能力**：结构化的前端设计流程，从线框到实现

### 浏览器自动化类

#### agent-browser — AI 操作浏览器
- **GitHub**：https://github.com/vercel-labs/agent-browser
- **解决的问题**：AI 无法与 Web 页面交互
- **核心能力**：
  - 基于 Playwright 的浏览器自动化
  - AI 可以打开网页、点击、填表、截图
  - 用于测试、爬取、调试前端

### 配置管理类

#### oh-my-opencode-config — OmO 模型配置 Skill
- **GitHub**：https://github.com/includewudi/oh-my-opencode-config
- **解决的问题**：OmO 有 17 个 Agent，手动配模型太复杂
- **核心能力**：
  - 预设方案：`ultra` / `high-performance` / `budget` / `hybrid`
  - 一键切换全部 Agent 的模型配置
  - 自动验证模型名称
  - 禁用/启用 Agent、Skill、Hook、MCP
- **安装**：
```bash
git clone https://github.com/includewudi/oh-my-opencode-config.git \
  ~/.config/opencode/skills/oh-my-opencode-config
```

### 元技能类

#### skill-creator — 创建 Skill 的 Skill
- **来源**：Anthropic 官方
- **GitHub**：https://github.com/anthropics/skills/tree/main/skills/skill-creator
- **核心能力**：帮你从零创建新的 SKILL.md，遵循最佳实践

## 自定义 Skill

创建你自己的 Skill 非常简单。在 skill 目录下创建 `SKILL.md`：

```markdown
# My Custom Skill

## 触发条件
当用户要求 [场景描述] 时激活。

## 执行流程
1. 第一步...
2. 第二步...

## 规则
- 必须做...
- 禁止做...
```

---

> 下一章：[模型策略：顶配 vs 低配](/chapters/05-model-strategy)
