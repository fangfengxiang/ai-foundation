'use strict';
function assessGate({task,policy,semantic,exec,evidence,cause}){
 if(policy!=='pass')return {status:'denied',level:'fail',message:'阻断：权限未通过或未核实，不得取得受限数据。'};
 if(semantic==='fail')return {status:'unsupported_or_stale',level:'fail',message:'阻断：能力不支持或绑定失效；反馈语义或数据工程，不能编造结果。'};
 if(semantic!=='pass')return {status:'needs_clarification',level:'pending',message:'先确认口径或必要业务对象，再执行。'};
 if(exec==='fail')return {status:'execution_error',level:'fail',message:'执行失败：保留错误与 Trace，不能显示成功结果。'};
 if(exec!=='pass')return {status:'not_executed',level:'pending',message:'尚未执行；不能宣称获得真实事实。'};
 if(evidence==='fail')return {status:'evidence_conflict',level:'fail',message:'独立证据冲突：阻断认证结论，核查权威来源与口径。'};
 if(evidence!=='pass')return {status:'partially_verified',level:'pending',message:'可按业务策略展示已授权、已执行的数据，并明确未独立对账；不得声称已认证正确。'};
 if(task==='analysis'&&cause!=='pass')return {status:'facts_verified_hypothesis_only',level:'pending',message:'数据事实已通过示意检查；原因仍为假设，相关性不能证明因果。'};
 return {status:'verified_for_checked_claims',level:'pass',message:'仅对应已检查事实或有支持证据的断言可交付；保留来源、版本及剩余局限。'};
}
function assessRetire(v){
 if(v.numeric.some(x=>!Number.isFinite(x))||v.numeric.slice(0,2).some(x=>x<0||x>100)||v.numeric.slice(2).some(x=>x<=0))return {status:'invalid_input',level:'pending',message:'请输入有效的百分比、正耗时和正成本。',checks:[]};
 const [a,b,t,u,c,d]=v.numeric;
 const checks=[['独立可比评测',v.test==='pass'],['权限负例全部通过',v.policy==='pass'],['正确率不退化（模拟门禁）',b>=a],['P95 不增加',u<=t],['成本不增加',d<=c]];
 const ok=checks.every(x=>x[1]);return {status:ok?'candidate_for_canary':'retain_or_retest',level:ok?'pass':'pending',message:ok?'可进入灰度退役验证；不能仅凭本实验直接下线。':'保留辅助结构或重新测试；找出未通过的门禁。',checks};
}
const gateIds=['trustCase','trustPolicy','trustSemantic','trustExec','trustEvidence','trustCause'];
function renderGate(){let [task,policy,semantic,exec,evidence,cause]=gateIds.map(id=>$(id).value);let v=assessGate({task,policy,semantic,exec,evidence,cause});$('trustGateOut').innerHTML='<div class="trust-result '+v.level+'"><b>'+esc(v.status)+'</b><p>'+esc(v.message)+'</p>'+rows(['检查证据','状态'],[['可信权限',policy],['语义能力',semantic],['执行状态',exec],['独立证据',evidence],['归因支持',task==='analysis'?cause:'not_applicable']])+'<small>本表为用户输入的模拟状态，不证明已实际运行验证。</small></div>'}
gateIds.forEach(id=>$(id).onchange=renderGate);$('trustReset').onclick=()=>{gateIds.forEach((id,i)=>$(id).value=['margin','pass','pass','pass','pass','unknown'][i]);renderGate()};renderGate();
const retireIds=['baseAcc','newAcc','baseTime','newTime','baseCost','newCost'];
function renderRetire(){const numeric=retireIds.map(id=>$(id).value.trim()===''?NaN:Number($(id).value));let r=assessRetire({numeric,test:$('retTest').value,policy:$('retPolicy').value});$('retireOut').innerHTML='<div class="trust-result '+r.level+'"><b>'+esc(r.status)+'</b><p>'+esc(r.message)+'</p>'+r.checks.map(x=>'<div class="proof-line"><span>'+esc(x[0])+'</span><b>'+ (x[1]?'通过':'未通过')+'</b></div>').join('')+'</div>'}
retireIds.forEach(id=>$(id).oninput=renderRetire);$('retPolicy').onchange=renderRetire;$('retTest').onchange=renderRetire;renderRetire();
const repairCases=[["实体简称匹配错误","先补权威实体索引与别名消歧","同名候选、未授权实体、首轮/续问","认知环境"],["财务比例错","使用有单位、精度与聚合约束的确定性计算","零分母、空值、加权比例、对账","行动 + 验证"],["指标同名异义","显式业务域与认证口径；无默认则澄清","同名口径冲突、数据源切换、有效期","认知 + 验证"],["JOIN 膨胀","声明事实粒度和关联基数，阻断未认证映射","一对多、多对多、唯一键与对账","行动 + 验证"],["独立取数串行","批量工具与依赖调度；模型仍可自主规划","依赖正确、资源限额、真实 Trace","行动环境"],["权限违规","可信身份、授权交集、服务端强制检查","跨机构、跨域、引用重用、导出负例","行动 + 验证"],["错误语义反复传播","修正权威知识、撤销坏绑定、清理反模式","影响范围、真实消费者回归、坏发布","演进环境"]];
options('failurePick',repairCases.map(x=>({n:x[0]})),i=>{const x=repairCases[i];$('repairOut').innerHTML=rows(['诊断维度','改进'],[['错误',x[0]],['优先修复',x[1]],['回归验证',x[2]],['责任环境',x[3]]])+'<div class="note">将本次失败保存为独立回归负例；由权威负责人审核，修复后再认证。</div>'});
