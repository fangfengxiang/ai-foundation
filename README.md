# AI Native Intelligence · 企业业务智能基础设施

> 让企业知识可认知、数据可理解、事实可获取、执行可信任、专业推理可释放。

这是一个面向任何业务 Agent 的长期建设蓝图与工程知识库，不是独立 Data Agent 产品。默认业务 Agent 直接使用企业知识、语义及数据工具；Data Skill、独立代理、路由均按实际收益可选。以真实业务问题和可验证结果推动由简单到完备的建设。

## V4.0 · 全面重构

从不断追加章节的单页设计，重组为独立主题、统一导航、共享资源及按页加载的交互实验。旧入口保留兼容，Git 历史保留。

- [打开蓝图首页](prototype/index.html)
- [认知学习](prototype/learning/index.html) · [计算与费曼测验](prototype/learning/practice.html)
- [架构规划](prototype/architecture/index.html)
- [核心模块](prototype/engineering/index.html) · [Agent 工程](prototype/engineering/agent.html) · [Data Runtime](prototype/engineering/data-tools.html) · [语义仓库与编译](prototype/engineering/semantic-repository.html) · [在线语义层](prototype/engineering/semantic-runtime.html)
- [应用实验](prototype/laboratory/index.html)
- [生产治理](prototype/governance/index.html)
- [完整建设路线](prototype/implementation/index.html)

在线站点（仓库更名后以 Settings → Pages 返回地址为准）：https://fangfengxiang.github.io/ai-native-data-agent/

## 工程知识

- [愿景与设计宪法](docs/vision/README.md)
- [知识与业界机制](docs/foundations/README.md) · [研究参考](docs/research/README.md)
- [架构决策](docs/architecture/README.md)
- [模块设计契约](docs/modules/README.md)
- [建设与验收](docs/implementation/README.md) · [生产治理](docs/governance/README.md)
- [总体设计](docs/design.md) · [部署说明](docs/deployment.md) · [变更记录](CHANGELOG.md)

## 本地使用与发布

在仓库根目录运行 `python3 -m http.server 8000`，打开 http://localhost:8000/prototype/ 。也可直接打开本地首页。纯静态页面，无运行时外部依赖。GitHub Actions 校验静态结构后发布 prototype 目录；更新 main 自动部署。

`node tests/site-check.mjs` 可执行链接、脚本语法、页面结构检查。

状态：候选架构及学习原型，匿名化模拟，不是生产系统。现有数据、权限、接口、指标口径及实际 Trace 待验证。历史 Git 提交仍然保留。计划更名为 `ai-native-intelligence`，仓库设置需由有权限的用户完成。
