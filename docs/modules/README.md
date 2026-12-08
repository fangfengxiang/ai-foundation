# 模块设计与实施契约

| 模块 | 输入 | 输出 | 首期与演进 |
|---|---|---|---|
| 业务认知 | 可信身份、任务历史、词典、业务知识 | Business Request | 静态 JSON 与领域 Skill；动态索引与消歧逐步扩展 |
| Agent 工程 | 使命、领域规则、能力协议 | 计划、专业分析 | 简化提示词、按需 Skill，后续通过评测移除不再必要的辅助组件 |
| Data Runtime | 认证指标、数据集、SQL、表达式、权限 | DatasetRef、结果、Trace | Go 单服务；标准指标、计算、渲染先行；后续扩展全部六工具及组合调度 |
| 语义仓库 | 文档、代码、指标、Schema、ETL、字典/API | 双本体、三契约、物理绑定、证据 | 少量真实资产、统一 ID、Git 与权威来源引用；多源 Provider 与领域自治 |
| Compiler | 已审核结构化语义与快照 | IR、索引、Manifest、目标模型 | 程序确定性编译，原子发布；按需 Ossie/NVIDIA 适配及等价验证 |
| Semantic Runtime | 请求、发布版本、可信授权、实时状态 | Context Bundle、绑定、状态 | 内存索引与批量解析；按消费者投影；必要时探索 |
| 治理 | Trace、对账、质量、来源变化 | 问题分类、责任归属、影响与验证 | 复用监控；反馈、最小修订、认证与撤销 |

## 专项设计

- [业务 Agent、系统提示词及语义转写](../../prototype/engineering/agent.html)
- [六工具及运行时计划契约](../../prototype/engineering/data-tools.html)
- [语义元仓库、建设 Skill、多源 Provider 与编译](../../prototype/engineering/semantic-repository.html)
- [在线语义层、Registry / Resolver / MCP](../../prototype/engineering/semantic-runtime.html)

运行时不能相信模型自报身份，所有执行、数据集引用、缓存及导出按可信权限复核。语义发布版本与实际可用性/撤销分离。

## 环境与验证工程（V4.1）

验证不作为独立 Agent，而作为知识生产、语义解析、数据执行、业务交付、治理反馈和模型退役的显式契约。统一证据引用、检查状态、责任方、来源与局限，区分 not_run、fail、pass。不可将未运行检查视为通过。权限不明必须关闭访问。业务结论可包含假设，但事实与推断须区分。

[详细验证契约](verification.md) · [交互实验](../../prototype/engineering/verification.html)。
