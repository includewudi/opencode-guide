# 第六章：实战工作流

> 返回 [总纲](/) | 上一章 [05-model-strategy](/chapters/05-model-strategy)

## 核心工作流：先对齐，后编码

```
┌──────────────────────────────────────────────────┐
│  Phase 1: 需求对齐（Prometheus）                   │
│  按两下 Tab 切换到 Prometheus                      │
│  AI 面试你 → 理清需求 → 输出设计文档                 │
├──────────────────────────────────────────────────┤
│  Phase 2: 任务规划（Prometheus → Plan）             │
│  设计文档 → 拆解任务列表 → 每个任务有明确的文件和步骤  │
├──────────────────────────────────────────────────┤
│  Phase 3: 执行（Sisyphus → Agents）               │
│  ultrawork 一键启动 → Agent 团队并行执行             │
├──────────────────────────────────────────────────┤
│  Phase 4: 验证（自动）                              │
│  Ralph Loop 自检 → 测试 → 代码审查 → 完成           │
└──────────────────────────────────────────────────┘
```

## 场景 1：开发一个新功能

### Step 1: 需求对齐

按两下 Tab 切换到 Prometheus Agent，描述你的需求：

```
我想给 API 加一个用户收藏功能。用户可以收藏消息，
查看收藏列表，取消收藏。
```

Prometheus 会反问你：
- "收藏是否支持分类/标签？"
- "收藏列表是否需要分页？"
- "是否支持批量取消收藏？"
- "收藏的消息被删除后怎么处理？"

你回答完，它输出设计文档。

### Step 2: 确认计划

Prometheus 生成实施计划：

```
任务 1: 创建 favorite 数据模型 (models/favorite.py)
任务 2: 创建 CRUD 层 (crud/favorite_crud.py)
任务 3: 创建 Schema (schemas/favorite.py)
任务 4: 创建 Router (routers/favorite.py)
任务 5: 创建 Service 层 (services/favorite_service.py)
任务 6: 编写测试 (tests/test_favorite.py)
任务 7: 注册路由到 main.py
```

每个任务都有：文件路径、具体代码、验证步骤。

### Step 3: 执行

切换回 Sisyphus（主 Agent），输入：

```
ultrawork
```

或者用 `/start-work` 命令，它会自动读取 Prometheus 的计划并执行。

### Step 4: 等待完成

Agent 团队自动工作：
1. Hephaestus 按任务逐个编码
2. 每个任务完成后自动运行测试
3. Ralph Loop 检查是否有遗漏
4. 完成后报告结果

## 场景 2：修复一个 Bug

不需要 Prometheus 规划，直接描述：

```
用户登录后，token 过期没有自动刷新，
导致 API 返回 401。请修复。
```

Sisyphus 会：
1. 用 Explore 搜索 auth 相关代码
2. 用 Oracle 分析根因
3. 最小化修复（不顺手重构）
4. 跑测试验证

## 场景 3：重构/优化

```
把 services/ 目录下的重复数据库查询逻辑
抽取到一个公共的 base service。
```

Sisyphus 会先用 Explore 扫描代码，再用 Prometheus 做计划，最后执行。

## 场景 4：前端页面开发

```
参考 Figma 设计稿（附截图），
用 Flutter 实现一个聊天消息列表页面。
```

Sisyphus 分配给 `visual-engineering` Category，加载 `ui-ux-pro-max` 和 `frontend-design` Skill。

## 快捷命令速查

| 命令 | 作用 |
|------|------|
| `ultrawork` / `ulw` | 一键启动全部 Agent 工作 |
| `/start-work` | 从 Prometheus 计划开始执行 |
| `/init-deep` | 生成分层 AGENTS.md |
| `/ulw-loop` | 开始自我循环直到完成 |
| `/ralph-loop` | 自引用开发循环 |
| `/handoff` | 生成上下文摘要，方便换 session 继续 |
| Tab Tab | 切换到 Prometheus 规划 Agent |

## 并行开发模式

利用 OpenCode 的多会话能力，可以同时开多个终端：

```
终端 1: opencode → 后端 API 开发
终端 2: opencode → 前端页面开发
终端 3: opencode → 测试编写
```

三个 Agent 各自独立工作，互不干扰。

## 最佳实践

### DO
- 先用 Prometheus 对齐需求，再编码
- 用 ultrawork 让 Agent 自治完成
- 用 /init-deep 给 Agent 足够上下文
- 大功能用 Superpowers 的 TDD 流程
- 重要决策前问 Oracle

### DON'T
- 不要上来就写代码，先对齐
- 不要手动挑模型，让 Category 自动路由
- 不要一个 Agent 干所有活，让它分工
- 不要跳过测试（Superpowers 会强制执行）
- 不要忽略代码审查步骤

---

> 下一章：[AI 项目推荐清单](/chapters/07-recommended-projects)
