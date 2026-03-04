# 第二章：安装与配置

> 返回 [总纲](/) | 上一章 [01-what-is-opencode](/chapters/01-what-is-opencode)

## 安装 OpenCode

四种安装方式，任选其一：

```bash
# curl（推荐）
curl -fsSL https://opencode.ai/install | bash

# npm
npm install -g opencode

# bun
bun install -g opencode

# brew (macOS)
brew install opencode
```

安装完成后验证：

```bash
opencode --version
```

## 基本配置

配置文件位置：`~/.config/opencode/opencode.json`

### 最简配置（GitHub Copilot 用户）

如果你有 GitHub Copilot 订阅，零配置即可使用：

```bash
opencode
# 首次启动会引导你登录 GitHub
```

### API Key 配置

如果用自己的 API Key：

```json
{
  "provider": {
    "anthropic": {
      "apiKey": "sk-xxx"
    },
    "openai": {
      "apiKey": "sk-xxx"
    }
  },
  "model": "anthropic/claude-sonnet-4"
}
```

### 常用模型标识

| 供应商 | 模型标识 | 说明 |
|--------|----------|------|
| GitHub Copilot | `github-copilot/claude-sonnet-4` | 免费额度 |
| GitHub Copilot | `github-copilot/gpt-5.2` | 免费额度 |
| Anthropic | `anthropic/claude-opus-4-6` | 顶级，贵 |
| Anthropic | `anthropic/claude-sonnet-4` | 性价比 |
| OpenAI | `openai/gpt-5.3-codex` | 代码专用 |
| Kimi | `kimi/kimi-k2.5` | 便宜，$0.99/月 |
| 智谱 | `zhipuai-coding-plan/glm-5` | 便宜，$10/月 |
| Google | `google/gemini-2.5-pro` | 创意型 |

## 安装 Oh My OpenCode

Oh My OpenCode 是 OpenCode 的顶级增强插件，强烈建议安装。

### 方式一：让 AI 帮你装（推荐）

在 OpenCode 里直接说：

```
Install and configure oh-my-opencode by following the instructions here:
https://raw.githubusercontent.com/code-yeongyu/oh-my-opencode/refs/heads/dev/docs/guide/installation.md
```

### 方式二：手动安装

```bash
# 安装 npm 包
npm install -g oh-my-opencode

# 配置为 OpenCode 插件
# 编辑 ~/.config/opencode/opencode.json
```

在 `opencode.json` 中添加：

```json
{
  "plugin": ["oh-my-opencode"]
}
```

### 验证安装

```bash
opencode
# 启动后应该看到 Oh My OpenCode 的 Agent 系统加载
# 试试输入 "ultrawork" 或 "ulw"
```

## 安装 Skill

Skill 是 OpenCode/Oh My OpenCode 的能力扩展。安装方式：

### 用户级 Skill（所有项目生效）

```bash
# 克隆到 skill 目录
git clone https://github.com/xxx/some-skill.git \
  ~/.config/opencode/skills/some-skill
```

### 项目级 Skill（仅当前项目）

```bash
# 克隆到项目的 .opencode/skills/ 目录
git clone https://github.com/xxx/some-skill.git \
  .opencode/skills/some-skill
```

每个 Skill 目录必须包含 `SKILL.md` 文件。

## 配置文件速查

| 文件 | 位置 | 作用 |
|------|------|------|
| `opencode.json` | `~/.config/opencode/` | OpenCode 主配置 |
| `oh-my-opencode.json` | `~/.config/opencode/` | OmO 全局配置 |
| `oh-my-opencode.json` | `.opencode/` (项目) | OmO 项目配置 |
| `AGENTS.md` | 项目根目录 | 项目上下文（AI 自动读取） |
| `SKILL.md` | skill 目录 | Skill 定义文件 |

---

> 下一章：[Oh My OpenCode 增强插件](/chapters/03-oh-my-opencode)
