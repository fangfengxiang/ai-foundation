# GitHub Pages 部署

保持已验证的 Pages 部署方式：main 自动发布，artifact 名称包含 run_id 与 run_attempt。只发布 prototype 目录；先执行 `node tests/site-check.mjs`。

仓库已更名为 `ai-foundation`。在线站点：https://fangfengxiang.github.io/ai-foundation/ 。Settings → Pages Source 使用 GitHub Actions；main 更新后自动运行 Deploy。实际站点 URL 以部署输出为准；不要假定旧 Pages 地址自动重定向。源码全部使用相对站内链接，不依赖仓库名。

本地访问：仓库根目录 `python3 -m http.server 8000`，打开 http://localhost:8000/prototype/ 。

旧 HTML 入口与首页主要 hash 锚点迁移到新主题页面。V4.0 是学习与设计原型，未接入生产数据。
