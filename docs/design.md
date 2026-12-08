# 企业业务智能基础设施 · V3.0 设计基线

## 愿景与第一性原理

让任何业务 Agent 都能够理解企业特有知识、取得授权范围内可信数据、释放专业分析与推理能力；让知识、数据和系统随业务变化持续演进。模型可以变强，权威业务事实、数据、权限、质量、证据和确定性执行依然必须来自可信基础设施。

独立 Data Agent 不必要。默认业务 Agent 直接消费知识与数据接口；Data Skill 是可选方法论，独立代理仅在上下文隔离、独立任务或复杂探索存在实测收益时采用。保持已有仓库名与 URL 兼容。

## 系统边界

- 业务认知：业务本体、领域 Skill、字典、可信用户上下文及语义转写。
- 数据认知：指标口径、数据本体、粒度、关联基数、计算能力、三契约与物理绑定。
- 知识生产：多源 Provider、AI 建设 Skill、版本化语义资产、人工/程序校验；静态定义、快照、动态引用及运行状态独立。
- 知识交付：确定性 Semantic IR 编译、Native JSON、Registry/MCP、最小 Context Bundle；标准外部目标按需验证。
- 可信执行：标准指标、登记数据集、受控 SQL、精确计算、数据集转换与渲染六个工具；组合执行、服务端授权、结果引用及 Trace。
- 反馈治理：区分业务理解、语义、数据供给、执行与展示问题，定位关键路径，最小修改并进行充分回归。

已有数仓、指标生产、数据质量、主数据和 IAM 不是本项目替代目标。一个 Go 服务即可承载初期数据执行；逻辑语义模块可以复用现有能力或同进程实现，不先建多个服务。

## 分期实施与验证

### P0 · 调查与基线

目标：先证明问题，而不是先证明架构

实施：选真实标准财务问数、实体续问、复杂经营分析和负例；收集正确值、权限、Trace、现有数据/工具接口；明确权威定义。

交付：基线问题集；答案与数据快照；耗时/错误分类；现有能力清单；责任人。

验收：可以重复运行并对账；明确慢和错的初步根因；不把模拟当生产证据。

暂缓：不建新平台、不改数据口径、不提前做全集团本体。

### P1 · 最小可信用数闭环

目标：一个业务 Agent 正确理解并取得一个标准指标

实施：复用已有 Harness、静态组织字典和权威指标接口；轻量提示词/领域 Skill；query_metrics、calculate、render_dataset；可信身份与业务级事件过滤。

交付：最小可用业务 Agent、三个工具能力、用例与接口契约、真实 Trace。

验收：真实问数对账通过；零越权；缺上下文先澄清；数值不依赖心算；比基线有可测收益。

暂缓：不要求独立 Data Agent、全量语义平台、向量库、额外编排集群。

### P2 · 扩展真实复杂取数

目标：覆盖登记宽表、SQL、跨源计算与独立任务并行

实施：复用已有本体论或 BI 语义资产；登记数据集、粒度、维度、关联约束；六工具按实际需求补齐；批量解析、调度、SQL 安全。

交付：query_dataset / query_sql / transform_dataset；批量执行接口；小型语义契约；对账和并发 Trace。

验收：复杂任务真实结果正确、非法聚合/关联被阻断；关键路径收益可测；现有语义接口可复用。

暂缓：不重做 SQL 引擎、不建新的指标生产平台。

### P3 · 独立语义基础设施

目标：将已经证明有价值的知识沉淀为可复用资产

实施：稳定语义 ID、业务/数据双本体、三契约、Provider、Native JSON 编译、Registry/MCP。人工审核候选知识；动态字典独立更新。

交付：版本化语义源码、编译器、发布包、批量 Resolver、认证查询与依赖索引。

验收：确定性编译、最小变更、旧版本保护、即时撤销、授权投影；至少两个消费任务能复用。

暂缓：未证明规模瓶颈前不造复杂增量编译、图数据库、全量向量索引。

### P4 · 多域与持续治理

目标：从单应用有效走向企业多业务 Agent 共用

实施：域自治、共享核心、数据产品契约、动态 Provider、权限/质量/血缘、治理工单闭环。按需接入标准输出。

交付：多业务域语义视图；变更检测；数据工程反馈；外部目标验证；运行与治理指标。

验收：跨域一致且隔离；局部变化影响可控；实际问题闭环；目标格式通过固定版本及结果等价测试。

暂缓：不把治理问题全部转嫁给语义层，不要求所有领域统一建完才能上线。

### P5 · 模型能力演进

目标：模型越强，辅助组件越简单

实施：相同用例比较模型直接调用、Data Skill 辅助及可选代理；仅保留能证明收益的机制。知识和数据工具独立于模型。

交付：消融测试、组件退役决策、直接调用契约、长期维护边界。

验收：移除辅助组件后正确性、安全和延迟不退化；必要时恢复；模型升级不迫使语义仓库改造。

暂缓：不因模型升级自动新增中间 Agent；不放松程序授权与事实校验。

## 业界机制参考

- [Building effective agents](https://www.anthropic.com/research/building-effective-agents)
- [Effective context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Writing effective tools](https://www.anthropic.com/research/writing-tools-for-agents)
- [Databricks Genie quality](https://docs.databricks.com/gcp/en/genie-agents/tune-quality)
- [Snowflake Verified Query Repository](https://docs.snowflake.com/en/user-guide/views-semantic/verified-query-repository)
- [Snowflake refinement loop](https://docs.snowflake.com/en/developer-guide/cortex-ai-cookbook/refinement-loop-from-agent-logs)
- [dbt Semantic Manifest](https://docs.getdbt.com/reference/artifacts/sl-manifest)
- [Apache Ossie](https://github.com/apache/ossie)
- [NVIDIA Auto Ontology](https://github.com/NVIDIA/auto-ontology)
- [Kimball additive facts](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/additive-semi-additive-non-additive-fact/)
- [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/)
- [OpenLineage](https://openlineage.io/docs/)

文献用于设计取舍，不是已经完成生产对标或外部规范兼容性测试的证明。真实 Trace、实际接口、权威数据对账、权限模型、现有本体论部署版本均须进一步核实。完整交互设计见 [V3.0 首页](../prototype/index.html)。
