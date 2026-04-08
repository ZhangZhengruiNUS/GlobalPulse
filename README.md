# GlobalPulse

GlobalPulse 是一个国际新闻聚合与分析应用，目标是把同一事件的多源报道聚成一条“故事”，再给出带引用的中文分析，明确区分媒体事实层和观点/舆情层。

## 当前实现

- `src/`：静态 Web 应用，面向 GitHub Pages 构建
- `pipeline/`：本地手动触发的数据流水线
- `site/data/`：发布产物目录，前端直接读取
- `memory/`：项目记忆与里程碑记录
- `.agents/skills/`：项目级 Codex skills

## 本地运行

如果你的用户级 npm 配置有镜像或本地代理污染，优先使用项目里的临时配置：

```bash
npm install --userconfig .npmrc.temp
```

开发与验证命令：

```bash
npm run data:seed
npm run test
npm run build
npm run dev
```

如需手动跑一轮流水线：

```bash
npm run news:cycle
```

如需离线样例模式：

```bash
npm run news:cycle -- --mock
```

## 数据流

GlobalPulse 当前按六段流水线运行：

`collect -> normalize -> cluster -> rank -> analyze -> publish`

- `collect`：从 `GDELT + 官方 RSS` 拉取样本
- `normalize`：统一成共享新闻结构
- `cluster`：把同一事件的不同报道聚成一条 story
- `rank`：按来源数、国家分散度、来源权重、时效综合打分
- `analyze`：生成中文摘要、角度对照、待核实点和公众关注信号
- `publish`：写入 `site/data/latest.json`、`site/data/runs/`、`site/data/stories/`

## 技能与记忆

- `$globalpulse-start-session`：最小上下文启动
- `$globalpulse-run-news-cycle`：执行一轮新闻周期
- `$globalpulse-close-session`：回写决策、日志、待办

关键记忆文件：

- `memory/PROJECT_BRIEF.md`
- `memory/ACTIVE_CONTEXT.md`
- `memory/DECISIONS.md`
- `memory/PROJECT_LOG.md`
- `memory/SOURCE_REGISTRY.md`

## GitHub Pages

Pages 工作流会执行完整构建并发布 `dist/`。`site/` 只负责静态公开资源和数据产物，真正上线的页面来自 Vite build 结果。
