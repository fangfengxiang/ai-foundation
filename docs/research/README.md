# 业界机制研究与设计吸收

不照搬厂商架构。每项机制都须结合已有基础设施、业务需求、工程成本和真实评测。

| 参考 | 可学习的机制 | 我们的取舍 |
|---|---|---|
| [Anthropic Building Effective Agents](https://www.anthropic.com/research/building-effective-agents) | 简单增强型模型、工作流与 Agent | 默认直接工具调用；复杂度由收益证明 |
| [Effective Context Engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) | 按需上下文与最小充分信息 | 不把企业全量语义模型塞入系统提示词 |
| [Writing Effective Tools](https://www.anthropic.com/research/writing-tools-for-agents) | 低认知负载工具、评测改进 | 统一请求与状态、限制返回规模 |
| [Databricks Genie](https://docs.databricks.com/gcp/en/genie-agents/tune-quality) | 实体匹配与可信知识 | 实例字典和语义契约分离 |
| [Snowflake Verified Query Repository](https://docs.snowflake.com/en/user-guide/views-semantic/verified-query-repository) | 验证查询资产 | 认证参数与查询约束，独立评测集 |
| [dbt Semantic Manifest](https://docs.getdbt.com/reference/artifacts/sl-manifest) | 结构化发布及指标执行 | Semantic IR、确定性编译、复用已有指标 |
| [Apache Ossie](https://github.com/apache/ossie) / [NVIDIA Auto Ontology](https://github.com/NVIDIA/auto-ontology) | 语义模型及互操作 | 先 Native；外部目标固定版本并验证 |
| [Kimball](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/additive-semi-additive-non-additive-fact/) | 粒度与可加性 | 合法聚合与不可计算阻断 |
| [OpenTelemetry](https://opentelemetry.io/docs/concepts/signals/traces/) / [OpenLineage](https://openlineage.io/docs/) | Trace 及运行血缘 | 从真实证据定位责任与变更影响 |

这些链接作为机制学习资料，不表示已完成当前版本接口与生产性能验证。
