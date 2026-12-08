const providers=[{n:'业务文档 / PRD',m:'Static',s:'domain-modeling',a:'业务概念、事件、规则、术语、逻辑指标',e:'文档版本、章节、业务负责人',x:'AI 提取 → 候选结构化契约 → 审核'},{n:'代码 / API 契约',m:'Snapshot',s:'data-modeling + domain-modeling',a:'实现逻辑、状态机、写入事件、加工来源',e:'仓库 Commit、文件/符号、服务版本',x:'代码理解 + 程序抽取；实现不自动等同制度'},{n:'数据库 Schema / ETL',m:'Snapshot',s:'data-modeling',a:'数据表、字段、键、关系、实际粒度、能力与血缘',e:'Schema 指纹、SQL 版本、剖析和质量验证',x:'确定性扫描 → 候选关系与计算能力 → 测试'},{n:'metric_registry_demo 指标定义',m:'Snapshot',s:'data-modeling / 指标专项',a:'指标身份、公式引用、依赖地图、单位、版本',e:'指标 ID、记录 hash、权威系统',x:'程序解析配置；Skill 仅补足业务语义，不重复维护公式'},{n:'机构 / 枚举业务 API',m:'Dynamic Index / Live',s:'data-modeling',a:'实体实例、别名、编码、有效时间、身份映射',e:'API 版本、同步时间、来源标识',x:'独立同步索引；强实时才按需访问；敏感实体不全量复制'},{n:'已有 NVIDIA 语义模型',m:'Snapshot',s:'semantic-mapping',a:'已有数据集、术语、关系与映射候选',e:'部署版本、导出快照、验证结果',x:'适配已有结构，不默认全量转换等价'},{n:'Trace / 对账 / 质量',m:'Runtime evidence',s:'semantic-governance / diagnostics',a:'问题、数据缺口、性能优化建议、回归测试',e:'trace_id、数据快照、执行证据、责任人',x:'定位根因 → 分类反馈 → 最小修订；不保存敏感明细到 Git'}];options('providerSelect',providers,i=>{let p=providers[i];$('providerOut').innerHTML=rows(['属性','内容'],[['模式',p.m],['Skill',p.s],['输出',p.a],['证据',p.e],['工作方式',p.x]])});
const s14Contracts=[
{n:'集团月度去重客户数 · 只有日计数',want:'集团范围按统一客户身份去重',have:'机构日去重计数，无客户身份或可合并状态',state:'unsupported',action:'禁止 SUM；向数据工程反馈客户身份及明细/合并状态供给缺口。'},
{n:'集团月度去重客户数 · 有认证明细',want:'统一客户身份、有效交易、集团月度',have:'明细含统一客户身份、有效交易条件且覆盖全集团（示意）',state:'candidate',action:'验证身份一致性、覆盖与权限后才认证 COUNT DISTINCT。'},
{n:'集团商品毛利率',want:'集团会计期间的商品收入和成本',have:'合法范围内不重叠的收入/成本分量；机构×月',state:'candidate',action:'验证权威公式和会计口径后先聚合分子分母，再求比率；不能平均机构百分比。'},
{n:'月末余额',want:'指定月末的资金余额',have:'日末余额快照',state:'candidate',action:'按业务规则选有效月末时点；不能跨日 SUM；不同账户可加性还需证明。'},
{n:'收入 JOIN 明细',want:'机构级收入',have:'收费主记录与一对多项目明细',state:'risk',action:'验证实际关联基数、先聚合/去重或换事实粒度；未通过对账不得发布。'}
];
options('s14Contract',s14Contracts,i=>{let x=s14Contracts[i];$('s14ContractOut').innerHTML=rows(['契约','当前示例'],[['业务需求',x.want],['数据能力',x.have],['匹配状态',x.state]])+'<div class="note">'+esc(x.action)+'</div>'});
const s14TargetsData=[
{n:'Native JSON',d:'内部运行模型，完整保留契约。',v:{release:'demo-v1',assets:[{id:'finance.metric.product_gross_margin',kind:'metric',authority_ref:'metric:1001',aggregation:'derive_after_aggregate'}],mapping_refs:['mapping.finance.demo'],policy_refs:['finance-policy-demo']}},
{n:'Apache Ossie',d:'仅为目标清单，非规范原生结构。',v:{target:'apache-ossie',version:'pin_at_implementation',outputs:['ontology','semantic-model','mapping'],compatibility:{calculation:'verify',policy:'verify'}}},
{n:'NVIDIA',d:'复用已有平台，生成实际部署版本可导入格式；需导入与查询等价验证。',v:{target:'nvidia-auto-ontology',outputs:['model.yaml'],status:'not_tested',unmapped_constraints:'report_and_block_if_critical'}},
{n:'Agent Context',d:'按任务组装最小上下文，不返回完整企业本体。',v:{release:'demo-v1',entity:'unit.demo.unit_a',metric_id:1001,period:'2026-11',binding_ref:'demo_binding',status:'resolved_demo'}}
];
buttons('s14Targets',s14TargetsData,i=>{let x=s14TargetsData[i];$('s14TargetOut').innerHTML='<p>'+esc(x.d)+'</p>'+code(x.v)});