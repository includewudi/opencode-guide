# 第三章：Oh My OpenCode 增强插件

> 返回 [总纲](/) | 上一章 [02-install-and-config](/chapters/02-install-and-config)

## 一句话介绍

Oh My OpenCode（OmO）是 OpenCode 的**最佳 Agent 编排框架**，把单一 AI 对话升级为多 Agent 协作团队。

- GitHub：https://github.com/code-yeongyu/oh-my-opencode
- Stars：36.7K+ | 贡献者：众多 | 版本：v3.10.0

## 为什么需要它？

原生 OpenCode 已经很强，但它本质上是**单 Agent 对话**。OmO 的价值在于：

| 原生 OpenCode | + Oh My OpenCode |
|---------------|------------------|
| 一个 Agent 干所有活 | 多 Agent 分工协作 |
| 手动选模型 | 按任务类型自动路由模型 |
| 无规划流程 | Prometheus 先规划再编码 |
| 写完就走 | Ralph Loop 自我检查直到完成 |
| 工具零散 | LSP + AST + MCP 完整集成 |

## 核心特性

### 1. Discipline Agents（纪律 Agent 团队）

```
你的需求
    ↓
┌─────────────────────────────────────────┐
│  Sisyphus（主编排器）                     │
│  模型：claude-opus-4-6 / kimi-k2.5       │
│                                          │
│  接收需求 → 分析意图 → 分配给合适的 Agent  │
├──────────┬──────────┬────────────────────┤
│Hephaestus│  Oracle  │   Prometheus       │
│深度执行   │ 架构顾问 │   战略规划          │
│GPT-5.3   │顶级推理  │   面试式问答        │
├──────────┼──────────┼────────────────────┤
│Librarian │ Explore  │  Multimodal Looker │
│文档检索   │代码搜索  │  图片/PDF 分析      │
└──────────┴──────────┴────────────────────┘
```

每个 Agent 用最适合的模型：
- **Sisyphus**（编排）→ Opus / Kimi K2.5 / GLM-5 — 需要强指令理解
- **Hephaestus**（执行）→ GPT-5.3 Codex — 自治编码能力最强
- **Oracle**（顾问）→ 顶级推理模型 — 复杂架构/调试
- **Prometheus**（规划）→ Opus / Kimi K2.5 — 需要结构化思维

### 2. ultrawork / ulw

OmO 的杀手锏。一个词激活全部 Agent：

```bash
# 在 OpenCode 里输入
ultrawork
# 或简写
ulw
```

效果：所有 Agent 激活，自动根据任务分工，不停干到完成。

### 3. IntentGate（意图门）

Agent 不再字面理解你的话，而是先分析**真实意图**：

| 你说的 | 字面理解 | IntentGate 理解 |
|--------|----------|-----------------|
| "看看这个函数" | 显示函数代码 | 你可能想改它 |
| "这里有问题" | 指出问题 | 你想修复它 |
| "能不能更好" | 优化建议 | 你想要具体改动 |

### 4. Hash-Anchored Edit（哈希锚定编辑）

每行代码带内容哈希标签：

```
11#VK| function hello() {
22#XJ|   return "world";
33#MB| }
```

编辑时引用哈希标签，如果文件被改过，哈希不匹配 → 编辑被拒绝，防止覆盖错误。

**效果**：编辑成功率从 6.7% 提升到 68.3%（Grok Code Fast 1 实测）。

### 5. Ralph Loop / ulw-loop

自我循环机制。Agent 完成一轮后自检，发现问题就继续修，直到 100% 完成。

```
编码 → 测试 → 发现问题 → 修复 → 再测试 → 通过 → 完成
  ↑                                          |
  └──────────── 未通过则循环 ←───────────────┘
```

### 6. /init-deep

自动生成分层 `AGENTS.md` 知识库：

```
project/
├── AGENTS.md              ← 项目级上下文
├── src/
│   ├── AGENTS.md          ← src 级上下文
│   └── components/
│       └── AGENTS.md      ← 组件级上下文
```

Agent 自动读取相关层级的上下文，省 token 又精准。

### 7. 内置 MCP

开箱即用，无需额外配置：

| MCP | 功能 |
|-----|------|
| **Exa** (websearch) | 网页搜索 |
| **Context7** | 查官方文档 |
| **Grep.app** | 搜索 GitHub 代码 |

### 8. Claude Code 兼容

如果你之前用 Claude Code，你的 hooks、commands、skills、MCP、plugins **全部兼容**。迁移零成本。

## 最低订阅成本

只需以下订阅，ultrawork 就能正常工作：

| 服务 | 价格 | 用途 |
|------|------|------|
| ChatGPT | $20/月 | Hephaestus (GPT-5.3 Codex) |
| Kimi Code | $0.99/月（限时） | Sisyphus / Prometheus |
| GLM Coding | $10/月 | 备选编排模型 |

**总计约 $31/月**，即可拥有完整的多 Agent 工作流。

---

> 下一章：[Skill 生态详解](/chapters/04-skills-ecosystem)
