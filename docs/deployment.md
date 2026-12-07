# 演示站点发布

参考 [ai-native-ensemble](https://github.com/fangfengxiang/ai-native-ensemble) 的静态站点发布方式。只发布 `prototype/`，不发布 `docs/` 等目录。无需构建步骤。

## 首次配置

1. 建议先建立私有仓库，确认所有文件可以对预期受众公开。GitHub Pages 的站点可见性可能与源码仓库不同，请按账户方案和组织政策核查。
2. 在 Settings → Pages → Build and deployment 将 Source 设为 **GitHub Actions**（需账户支持 Pages）。
3. 在 Settings → Secrets and variables → Actions → Variables 新建仓库变量 `PUBLISH_PAGES`，值为 `true`，明确开启发布。
4. 在 Actions → Deploy → Run workflow 手动触发首次发布。之后 main 更新自动部署。
5. 检查 Actions 中实际部署输出以及 Pages 地址。默认公开项目站点地址通常为 `https://fangfengxiang.github.io/ai-native-data-agent/`，以实际部署返回为准。

每次工作流及重跑使用独立 artifact 名称（run ID + attempt），避免历史同名 artifact 冲突。未设置变量时发布 job 跳过。

## 本地预览

`python3 -m http.server 8000`，访问 `http://localhost:8000/prototype/`。
