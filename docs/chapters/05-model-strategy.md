# 第五章：模型策略 — 顶配 vs 低配

> 返回 [总纲](/) | 上一章 [04-skills-ecosystem](/chapters/04-skills-ecosystem)

## 核心原则

> **顶级 AI 做架构、复杂的事情，少返工。便宜 AI 做简单的事情，节省 token。**

不是所有任务都需要最贵的模型。关键是**按任务分层**。

## 模型能力分级

### 第一梯队：顶级模型（架构/推理/审查）

| 模型 | 供应商 | 强项 | 适合 Agent |
|------|--------|------|-----------|
| claude-opus-4-6 | Anthropic | 指令理解、长上下文 | Sisyphus, Prometheus |
| gpt-5.2 / gpt-5.3-codex | OpenAI | 代码生成、自治编码 | Hephaestus, Oracle |
| gemini-2.5-pro | Google | 创意、长上下文 | 文档写作 |

**用在哪**：架构设计、复杂调试、代码审查、需求规划

### 第二梯队：性价比模型（日常编码）

| 模型 | 供应商 | 强项 | 价格 |
|------|--------|------|------|
| claude-sonnet-4 | Anthropic | 均衡 | 中等 |
| gpt-4o | OpenAI | 快速 | 中等 |
| kimi-k2.5 | Kimi | 编码强 | $0.99/月 |

**用在哪**：功能实现、普通 bug 修复、测试编写

### 第三梯队：经济模型（简单任务）

| 模型 | 供应商 | 强项 | 价格 |
|------|--------|------|------|
| glm-5 / glm-4.7 | 智谱 | 编码 | $10/月 |
| minimax | Minimax | 速度快 | 便宜 |
| deepseek-v3 | DeepSeek | 推理 | 便宜 |

**用在哪**：格式化、简单修改、批量重命名、文档补全

## Oh My OpenCode 预设方案

使用 `oh-my-opencode-config` Skill 一键切换：

### ultra（全顶配）

```bash
python3 scripts/configure.py --preset ultra
```

所有 Agent 用顶级模型。适合重要项目、不在乎成本。

### high-performance（高性能）

```bash
python3 scripts/configure.py --preset high-performance
```

所有 Agent 用 github-copilot/claude-opus-4.5、gpt-5.2。利用 Copilot 免费额度。

### budget（省钱）

```bash
python3 scripts/configure.py --preset budget
```

所有 Agent 用 zhipuai-coding-plan/glm-4.7。月费 $10 起。

### hybrid（推荐）

```bash
python3 scripts/configure.py --preset hybrid
```

核心 Agent（Sisyphus/Hephaestus/Oracle）用顶级模型，辅助 Agent（Explore/Librarian）用便宜模型。**性价比最高**。

## 手动配置单个 Agent

```bash
# 把 Oracle 换成 GPT-5.2
python3 scripts/configure.py --agent oracle --model "github-copilot/gpt-5.2"

# 禁用不需要的 Agent（省上下文）
python3 scripts/configure.py --disable-agent financial-risk-auditor

# 查看当前配置
python3 scripts/configure.py --show
```

## Category 自动路由

Oh My OpenCode 的任务分类系统会自动选模型：

| Category | 任务类型 | 自动选用 |
|----------|----------|----------|
| `visual-engineering` | 前端/UI/设计 | 前端优化模型 |
| `ultrabrain` | 复杂逻辑/算法 | 顶级推理模型 |
| `deep` | 自治研究+执行 | GPT-5.3 Codex |
| `quick` | 单文件小改 | 便宜快速模型 |
| `writing` | 文档/技术写作 | 写作优化模型 |

**你不需要手动选模型**。Sisyphus 判断任务类型 → Category 路由到对应模型。

## 省钱实战策略

### 策略 1：善用免费额度

GitHub Copilot 的免费额度可以覆盖很多场景：

```json
{
  "provider": {
    "github-copilot": {}
  },
  "model": "github-copilot/claude-sonnet-4"
}
```

### 策略 2：智谱 GLM 做日常

智谱 GLM Coding Plan（$10/月），编码能力不错，适合辅助 Agent：

```bash
python3 scripts/configure.py --agent explore --model "zhipuai-coding-plan/glm-4.7"
python3 scripts/configure.py --agent librarian --model "zhipuai-coding-plan/glm-4.7"
```

### 策略 3：Kimi 做编排

Kimi K2.5 目前 $0.99/月促销，编排能力接近 Opus：

```bash
python3 scripts/configure.py --agent sisyphus --model "kimi/kimi-k2.5"
python3 scripts/configure.py --agent prometheus --model "kimi/kimi-k2.5"
```

### 策略 4：关键时刻用顶配

只在架构设计、复杂 debug、代码审查时切到顶配：

```bash
# 临时切 Oracle 到 Opus
python3 scripts/configure.py --agent oracle --model "anthropic/claude-opus-4-6"
# 搞完切回来
python3 scripts/configure.py --agent oracle --model "github-copilot/gpt-5.2"
```

## 月费预算参考

| 方案 | 月费 | 适合 |
|------|------|------|
| 纯免费 | $0 | GitHub Copilot 免费额度 |
| 最低可用 | ~$11 | GLM ($10) + Kimi ($0.99) |
| 推荐 hybrid | ~$31 | ChatGPT ($20) + Kimi ($0.99) + GLM ($10) |
| 全顶配 | ~$220+ | Anthropic + OpenAI API 按量付费 |

---

> 下一章：[实战工作流](/chapters/06-workflow)
