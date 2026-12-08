# Enterprise Intelligence Infrastructure · 企业业务智能基础设施

**让企业知识可认知、数据可理解、事实可获取、执行可信任、专业推理可释放。**

本仓库保留原名称 `ai-native-data-agent` 作为链接兼容，但不以独立 Data Agent 为建设目标。业务 Agent 可直接使用语义与数据工具；Data Skill、独立代理及专用路由是可选的能力组装方式。随模型能力增强，辅助组件应能够渐进简化。

## 在线建设蓝图

- [在线 V3.0 交互蓝图](https://fangfengxiang.github.io/ai-native-data-agent/)（18 章）
- [15 完整目标架构](https://fangfengxiang.github.io/ai-native-data-agent/#future-vision)
- [16 模块设计与实施契约](https://fangfengxiang.github.io/ai-native-data-agent/#module-build)
- [17 渐进演进与建设路线](https://fangfengxiang.github.io/ai-native-data-agent/#evolution-plan)
- [18 长期治理与工程验收](https://fangfengxiang.github.io/ai-native-data-agent/#knowledge-governance)

## 专题材料

- [愿景与架构规划](prototype/semantic-architecture.html)
- [理念与交互学习](prototype/semantic-learning.html)
- [实施与生产问题排障](prototype/semantic-implementation.html)
- [Data Runtime 早期设计（历史参考）](prototype/data-runtime-blueprint.html)
- [总体设计与工程取舍](docs/design.md)
- [部署说明](docs/deployment.md) · [更新记录](CHANGELOG.md)

## 建设路径

P0 真实问题与基线 → P1 最小标准问数闭环 → P2 复杂查询与确定性执行 → P3 独立语义资产、编译与在线服务 → P4 多域治理及标准互操作 → P5 模型增强后逐步简化辅助组件。

逻辑能力不等于独立服务。复用现有业务系统、指标、数仓、身份、质量和监控能力，必要时再新增模块。

## 本地打开

浏览器直接打开 `prototype/index.html`，或运行 `python3 -m http.server 8000`，访问 http://localhost:8000/prototype/ 。无需依赖。

## 发布及状态

GitHub Actions 将 `prototype/` 自动部署至 Pages。首次需配置 Pages Source 为 GitHub Actions；无需额外发布变量。

公开站点采用匿名化通用示例。当前为设计、学习和工程实施参考原型，不是生产业务系统。所有模拟结果及接口均待真实数据、权限、版本与 Trace 验证。现行文件的匿名化不代表 Git 历史已经清理。
