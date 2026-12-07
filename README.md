# ai-native-data-agent

**AI Native 企业可信用数体系** — 从财务 Agent 出发，以可信业务认知、语义工程和确定性数据执行支撑多业务域 Agent。

当前为架构讨论与交互学习原型 V2.0，不是已部署的业务系统。业务接口、示例数据及 Trace 为设计示意，真实生产验收尚待完成。

## 当前交付物

- [财务 Agent 建设蓝图 V2.0（首页）](prototype/index.html)
- [愿景与架构规划](prototype/semantic-architecture.html)
- [理念与交互学习](prototype/semantic-learning.html)
- [实施与生产问题排障](prototype/semantic-implementation.html)
- [早期 Data Runtime 设计（历史参考）](prototype/data-runtime-blueprint.html)
- [总体设计与工程取舍](docs/design.md)
- [演示站点部署说明](docs/deployment.md)
- [更新记录](CHANGELOG.md)

以 V2.0 首页为当前建议架构基线，前序手册保留设计演进记录。

## 本地打开

直接在浏览器打开 `prototype/index.html`，或在仓库根目录运行：

```sh
python3 -m http.server 8000
```

访问 `http://localhost:8000/prototype/`。无需安装前端依赖。

## 发布

参考 `ai-native-ensemble`：使用 GitHub Actions 将 `prototype/` 发布至 GitHub Pages，main 更新自动部署，亦可手动执行。公开仓库已启用自动部署工作流，无需额外变量。首次发布须在 Settings → Pages 将 Source 设为 GitHub Actions。
