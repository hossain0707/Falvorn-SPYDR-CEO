/* SPYDR PUBLIC SANDBOX — browser-only adapter; no authentication, model calls, or shared storage. */
(()=>{
'use strict';
const KEY='falvorn-spydr-public-demo-v1';
const roles=['CEO','Engineering','Research','Marketing','Design','Quality','Operations'];
const names={CEO:'CEO',Engineering:'Engineering Agent',Research:'Research Agent',Marketing:'Marketing Agent',Design:'Design Agent',Quality:'Quality Agent',Operations:'Operations Agent'};
const uid=(p)=>p+'_'+(crypto.randomUUID?crypto.randomUUID():Math.random().toString(36).slice(2));
const stamp=()=>new Date().toISOString();
const initial=()=>{
 const now=stamp(),company_id=uid('company'),goal_id=uid('goal');
 const sample={overview:'Sample strategy for a new product launch. Review the work before delegating.',tasks:[
 {title:'Develop landing page requirements',description:'Write a clear scope, page structure, key features, and accessibility checklist.',role:'Engineering',risk:'low',estimated_usd:0},
 {title:'Draft launch messaging',description:'Write a headline, value proposition, and three launch messages for the audience.',role:'Marketing',risk:'low',estimated_usd:0},
 {title:'Define quality checklist',description:'Specify acceptance criteria, testing scenarios, and a launch readiness review.',role:'Quality',risk:'low',estimated_usd:0}]};
 return {company:{id:company_id,name:'SPYDR Demo Workspace',monthly_budget_usd:10,spent_usd:0},
 agents:roles.map(role=>({id:uid('agent'),role,name:names[role],enabled:1})),
 goals:[{id:goal_id,company_id,title:'Sample: Launch a new product',description:'Sample goal demonstrating delegation, approvals, and deliverable tracking. Create your own goal to start fresh.',status:'approval',created_at:now,updated_at:now}],
 approvals:[{id:uid('approval'),company_id,goal_id,type:'strategy',summary:sample.overview,payload:JSON.stringify(sample),status:'pending',decided_at:null,created_at:now}],
 tasks:[],runs:[],audit:[]};
};
const SHOWCASE_VERSION = "falvorn-showcase-2026-v1";
const SHOWCASE_CATALOG = [
 {
  "key": "launch",
  "title": "Showcase · Launch SPYDR and prepare an investor pitch",
  "status": "completed",
  "summary": "Demonstration strategy for launching SPYDR by Falvorn AI and presenting a credible AI CEO value proposition.",
  "description": "Prepare the SPYDR product launch, investor presentation, target customer hypotheses, technical risks and 90-day milestones. Require human review before any launch or outreach.",
  "tasks": [
   {
    "role": "CEO",
    "title": "Develop SPYDR product launch strategy",
    "description": "Define audiences, company priorities, key milestones, costs and decisions requiring approval.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nMISSION BRIEF — SPYDR BY FALVORN AI\nAudience: innovation leaders, startup operators, enterprise teams exploring controlled AI agents.\nPositioning: human-supervised AI CEO coordinating specialist work and transparent approvals.\nPhase 1 (days 1–30): validate top three use cases with five pilot interviews; document actual vs simulated features.\nPhase 2 (days 31–60): build secure account model, persistent task records and audited approvals; test workflows end to end.\nPhase 3 (days 61–90): recruit design partners and conduct supervised pilots before commercialization.\nProposed KPIs: task completion quality, human review time, cost per workflow and pilot satisfaction. These are goals, not achieved results.\nOwner sign-off required before publication, spending, or outreach.",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "Research",
    "title": "Assess customer segments and market assumptions",
    "description": "Propose interview questions and compare types of agent solutions without inventing findings.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nCUSTOMER DISCOVERY PACK\nSegment A: founders handling repetitive operations; hypothesis: time-to-completion matters.\nSegment B: product teams coordinating research, QA and releases; hypothesis: task traceability matters.\nSegment C: enterprise innovation units; hypothesis: audit and approval controls matter.\nQuestions: What workflows are painful? Who currently approves actions? What evidence would establish trust? What is the acceptable cost per completed workflow?\nCompetitor evaluation rubric: delegation, approval controls, integrations, auditability, tenancy, pricing and data handling.\nAll segments and needs are hypotheses; no customer interviews or live competitor research occurred in this showcase.",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "Engineering",
    "title": "Map SPYDR architecture and readiness gaps",
    "description": "Summarize the actual demo scope and a proposed secure cloud implementation path.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nARCHITECTURE AND READINESS BRIEF\nCurrent public product: browser-local simulated workflow and approvals, not live cloud AI execution.\nProposed platform: authenticated web client → orchestration API → per-tenant task database → human approval service → allowlisted agent tools → observation and cost ledger.\nProduction prerequisites: identity, authorization by workspace, durable queues, state recovery, audit integrity, secrets management, provider limits, consent tracking, and monitoring.\nRelease gate: prove isolated tenant tests, external action denial, real approval controls and rollback before any live customer usage.\nNo security certification or deployed integration is asserted.",
    "risk": "low",
    "estimated_usd": 0
   }
  ]
 },
 {
  "key": "market",
  "title": "Showcase · Enterprise agent market opportunity",
  "status": "completed",
  "summary": "Research-to-marketing handoff with a verification checklist and proposed go-to-market positioning.",
  "description": "Create a transparent market discovery plan for multi-agent business operations without claiming unverified competitor capabilities.",
  "tasks": [
   {
    "role": "Research",
    "title": "Create competitive research framework",
    "description": "Define comparison categories, evidence sources and interview plan.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nRESEARCH PLAN\nScope: agent workflow vendors, general-purpose AI assistants and custom automation platforms.\nComparison dimensions: multi-step delegation, approval gates, deployment model, data residency, observability, pricing basis and integration scope.\nResearch method: use official vendor docs and pricing pages, record access dates, verify product demos, and ask customers which features they actually require.\nDeliverables for real study: cited scorecard and 5–10 customer interviews.\nThis demo does not contain verified current competitor rankings.",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "Marketing",
    "title": "Position SPYDR for responsible automation",
    "description": "Draft distinct messaging for founder and IT buyers.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nPOSITIONING DRAFT\nPrimary message: “Your AI workforce, under your control.”\nFounder message: “Coordinate research, drafting and operational work from one command center.”\nIT message: “Review permissions, action scope and task history before anything consequential happens.”\nCall to action: “Watch a supervised workflow” rather than “Fully automate your company.”\nProof required before public claims: real model runs, integrations, accuracy measurements and case studies.",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "Quality",
    "title": "Validate market claims and evidence status",
    "description": "Create a checklist distinguishing demonstrated, planned and unverified features.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nEVIDENCE CHECKLIST\n[DEMONSTRATED] local workflow navigation and approval simulation.\n[DEMONSTRATED] browser-only sample task presentation.\n[NOT VERIFIED] live LLM execution in the public sandbox.\n[NOT IMPLEMENTED HERE] sending real messages or calling external business systems.\n[TO VALIDATE] multi-tenant security, customer ROI, compliance readiness and uptime.\nPublication rule: label mock examples and do not turn hypothetical benefits into performance claims.",
    "risk": "low",
    "estimated_usd": 0
   }
  ]
 },
 {
  "key": "architecture",
  "title": "Showcase · Engineering and security readiness",
  "status": "completed",
  "summary": "A technical assessment with architecture, quality gates and operational rollout plan.",
  "description": "Plan backend persistence, provider integrations, security testing, approval enforcement and a controlled pilot.",
  "tasks": [
   {
    "role": "Engineering",
    "title": "Design production backend milestones",
    "description": "Specify architecture modules and engineering tasks for a safe public AI platform.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nTECHNICAL MILESTONES\n1. Authentication and isolated tenant/workspace data, with server-side authorization.\n2. Durable tasks, queues, retries, idempotency and recovery.\n3. LLM gateway with server-side keys, metering, redaction and provider fallbacks.\n4. Human approval gate bound to exact action and approved scope.\n5. Tool permission registry, egress controls, and traceable results.\n6. Environment-separated deployment and rollback.\nThese are planned requirements, not claims about the current demo.",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "Quality",
    "title": "Prepare security and QA release gates",
    "description": "Draft functional, negative, and failure-recovery tests.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nRELEASE QUALITY CHECKLIST\nBlock direct task execution without approval; reject tampered approval IDs; test user/workspace isolation.\nSimulate provider timeout, partial completion and duplicate requests.\nRequire manual review for payment, publication, outbound messaging and access changes.\nCheck keyboard accessibility, mobile navigation, CSP, and error messaging.\nGate launch on reproducible end-to-end tests and documented evidence, not green UI indicators alone.",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "Operations",
    "title": "Plan controlled pilot and incident response",
    "description": "Coordinate staged launch, reporting and communication responsibilities.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nOPERATIONS PLAN\nWeek 1: nominate pilot owner, permission matrix and escalation contacts.\nWeek 2: collect consent and run supervised sandbox tests.\nWeek 3: run limited-value pilot tasks; compare outputs with human-reviewed acceptance criteria.\nWeek 4: summarize incident count, quality, costs and improvement backlog.\nOn failure: pause external actions, notify the owner, retain records and revert changes. No real scheduling or notifications occurred.",
    "risk": "low",
    "estimated_usd": 0
   }
  ]
 },
 {
  "key": "conference",
  "title": "Showcase · Conference and investor presentation",
  "status": "completed",
  "summary": "Prepared stage narrative, marketing copy and an on-site demo plan.",
  "description": "Create a concise investor showcase, demonstration sequence and quality-controlled conference presentation checklist.",
  "tasks": [
   {
    "role": "Design",
    "title": "Build conference walkthrough narrative",
    "description": "Design a visual story explaining how a human-supervised AI CEO delegates work.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nPRESENTATION STORYBOARD\nScene 1: a founder gives SPYDR a clear business objective.\nScene 2: the CEO decomposes it into research, engineering, marketing and QA assignments.\nScene 3: the 3D command view shows activity and role ownership.\nScene 4: consequential actions stop at human approval.\nScene 5: reviewable deliverables and transparent audit history are displayed.\nAlways display “interactive simulation” where results are preloaded.",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "Marketing",
    "title": "Draft investor pitch and demo messaging",
    "description": "Prepare a two-minute product explanation and responsible product claims.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nINVESTOR ELEVATOR PITCH\n“SPYDR by Falvorn AI is a command center for coordinating specialist AI work with a clear human approval layer. This demo shows how objectives become assignments, reviewable outputs and auditable decisions. Today we are showcasing the interface and interaction model; production execution and customer evidence are future validation milestones.”\nSuggested question: “Which workflow would you want to supervise from one dashboard?”",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "Operations",
    "title": "Prepare demo day run-of-show",
    "description": "Write operator checklist and fallback for offline/unstable networking.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nDEMO DAY RUNBOOK\n15 minutes before: open Demo 2, verify responsive layout and presentation full screen, ensure a safe browser state.\n2-minute flow: choose mission, inspect agent assignment, open sample deliverable, pause for approval, review output.\nIf networking fails: use a local packaged demo copy and static visuals.\nAfter event: record interest and follow-up requests only with consent.\nNever demonstrate a fake outbound call or sent message as a real delivery.",
    "risk": "low",
    "estimated_usd": 0
   }
  ]
 },
 {
  "key": "support",
  "title": "Showcase · Customer support escalation approval",
  "status": "approval",
  "summary": "Awaiting your approval before revealing sample customer-service responses and escalation deliverables. No customer will be contacted.",
  "description": "Handle a fictional refund question, define checks and draft a response; stop before any customer-facing action.",
  "tasks": [
   {
    "role": "Operations",
    "title": "Triage a fictional refund request",
    "description": "Propose an intake flow and service-level checkpoints for a sample support case.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nCASE TRIAGE (FICTIONAL)\nRequest: a hypothetical customer asks about a duplicate charge.\nCheck order ID, payment evidence and policy eligibility in an authorized system before any real decision.\nSuggested routing: Support → Finance reviewer → Human approval → Customer reply.\nNo order, payment, customer identity or account has been accessed.",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "Quality",
    "title": "Evaluate response for accuracy and privacy",
    "description": "Check the draft reply for overpromises, personal-data exposure and escalation.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nDRAFT REVIEW\nKeep language respectful; acknowledge the inquiry without confirming a refund prematurely.\nDo not include account numbers or personal identifiers in email previews.\nEscalate disputed charges and exceptional refunds to an authorized human.\nCompliance outcome in this example is illustrative, not a professional legal assessment.",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "CEO",
    "title": "Review sample support decision and next actions",
    "description": "Summarize the support plan and require explicit approval before any external communication.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nAPPROVAL SUMMARY\nRecommended action: request proof of the disputed charge through a secure channel, then refer to the refund policy.\nApprover must authorize the exact proposed response and recipient before sending.\nResult in this sandbox: sample plan is displayed only; no email/SMS/call is sent.",
    "risk": "low",
    "estimated_usd": 0
   }
  ]
 },
 {
  "key": "outreach",
  "title": "Showcase · Partnership outreach and follow-up",
  "status": "approval",
  "summary": "Awaiting human sign-off on sample investor and partner communications. This environment never sends messages.",
  "description": "Draft fictional outreach, stakeholder qualification and follow-up scheduling plans, with mandatory explicit approval before communication.",
  "tasks": [
   {
    "role": "Marketing",
    "title": "Write opt-in partnership outreach draft",
    "description": "Compose a concise partner introduction with a clear opt-in and no fabricated traction.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nSAMPLE EMAIL — NOT SENT\nSubject: Exploring a supervised AI-workflow collaboration\nHello,\nWe are building SPYDR by Falvorn AI, a human-supervised platform for coordinating specialist agent workflows. We are exploring pilot use cases with teams interested in transparent planning and approval controls. Would you be open to a short discovery conversation about your workflow challenges?\nBest regards,\nFalvorn AI team\nThis message is only an illustrative draft and has not been sent.",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "Research",
    "title": "Define appropriate partner qualification criteria",
    "description": "Outline relevance, consent, and risk checks before outreach.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nPARTNER QUALIFICATION FRAMEWORK\nRelevance: business operations complexity and a plausible supervised workflow.\nReadiness: named sponsor, consent to discuss and capacity for pilot evaluation.\nEvidence: verified organization information and a legitimate contact route.\nExclusions: no scraping private contact details, no mass unsolicited messaging, no unsupported promises.",
    "risk": "low",
    "estimated_usd": 0
   },
   {
    "role": "CEO",
    "title": "Review communications and approval gate",
    "description": "List the exact information a human must inspect before outreach.",
    "exampleOutput": "SHOWCASE SAMPLE — authored for demonstration only. No AI model, third-party API, customer account, email, SMS, call, or external evidence was used. Verify independently before use.\n\nHUMAN REVIEW CHECKLIST\nApprove recipient and communication channel, confirm lawful basis and consent, check the message text, and verify no sensitive data or unsupported claims.\nThis is a simulation. No sender account is connected and no external messages or calendar invitations are created.",
    "risk": "low",
    "estimated_usd": 0
   }
  ]
 }
];

/** Add non-destructive sample missions to existing or new browsers exactly once. */
function seedShowcase(d) {
 if(d.showcase_version === SHOWCASE_VERSION) return false;
 if(!Array.isArray(d.goals)||!Array.isArray(d.approvals)||!Array.isArray(d.tasks)||!Array.isArray(d.agents))return false;
 const now=stamp();
 for (const entry of SHOWCASE_CATALOG) {
  const gid='showcase_goal_'+entry.key;
  if(d.goals.some(g=>g.id===gid))continue;
  const approved=entry.status==='completed';
  const plan={overview:'SHOWCASE EXAMPLE — '+entry.summary,tasks:entry.tasks.map(t=>({...t,estimated_usd:0}))};
  d.goals.push({id:gid,company_id:d.company.id,title:entry.title,description:entry.description,status:approved?'completed':'approval',created_at:now,updated_at:now,source:'showcase'});
  const approvalId='showcase_approval_'+entry.key;
  d.approvals.push({id:approvalId,company_id:d.company.id,goal_id:gid,type:'strategy',summary:plan.overview,payload:JSON.stringify(plan),status:approved?'approved':'pending',decided_at:null,created_at:now,source:'showcase'});
  if(approved) for(let i=0;i<entry.tasks.length;i++) {
   const item=entry.tasks[i], agent=d.agents.find(a=>a.role===item.role);
   if(!agent)continue;
   d.tasks.push({id:'showcase_task_'+entry.key+'_'+i,company_id:d.company.id,goal_id:gid,agent_id:agent.id,agent_name:agent.name,agent_role:agent.role,title:item.title,description:item.description,risk:'low',status:'completed',estimated_cost_usd:0,output:item.exampleOutput,error:null,created_at:now,updated_at:now,source:'showcase'});
  }
 }
 d.showcase_version=SHOWCASE_VERSION;
 return true;
}
function read(){try{const data=JSON.parse(localStorage.getItem(KEY)||'null');if(data&&Array.isArray(data.agents)&&data.company&&Array.isArray(data.goals)){if(seedShowcase(data))try{save(data);}catch{}return data;}}catch{}const first=initial();seedShowcase(first);try{localStorage.setItem(KEY,JSON.stringify(first));}catch{}return first;}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d));}catch{throw error(507,'Browser storage is full or unavailable. Export your work before continuing.');}}
const error=(status,message)=>Object.assign(new Error(message),{status});
const required=(value,label,min,max)=>{if(typeof value!=='string'||value.trim().length<min||value.trim().length>max)throw error(400,`${label} must be ${min}–${max} characters`);return value.trim();};
function audit(d,event,id){d.audit.unshift({id:uid('event'),at:stamp(),actor:'Local visitor',event,entity_id:id,entry_hash:'local_'+Math.random().toString(36).slice(2)});d.audit=d.audit.slice(0,100);}
function withWrite(fn){const d=read();const result=fn(d);save(d);return result;}
const getMatch=(path,re)=>re.exec(path);
function router(path,method,body){
 if(path==='/api/session'&&method==='GET')return {setup_required:false,user:{id:'local',email:'Browser-local visitor',csrf:'demo'},model_ready:false};
 if(path==='/api/state'&&method==='GET')return {...read(),model:{ready:false,name:'Not connected — browser-only demo'},features:{external_actions:false,text_deliverables:true,manual_plan:true}};
 if(path==='/api/goals'&&method==='POST')return withWrite(d=>{const title=required(body.title,'Title',4,140),description=required(body.description,'Description',10,2500),now=stamp(),id=uid('goal');d.goals.unshift({id,company_id:d.company.id,title,description,status:'draft',created_at:now,updated_at:now});audit(d,'goal.created',id);return {id};});
 let m;
 if((m=getMatch(path,/^\/api\/goals\/([^/]+)\/prepared-plan$/))&&method==='POST')return withWrite(d=>{
  const goal=d.goals.find(x=>x.id===m[1]);
  if(!goal)throw error(404,'Goal not found');
  if(!['draft','rejected'].includes(goal.status))throw error(409,'Goal already submitted');
  const entry=SHOWCASE_CATALOG.find(x=>x.key===body.template);
  if(!entry)throw error(400,'Choose a supported showcase template');
  const now=stamp(),id=uid('approval');
  const plan={overview:'SHOWCASE TEMPLATE — '+entry.summary+' The suggested deliverables are example text, not AI-generated output.',tasks:entry.tasks.map(t=>({...t,estimated_usd:0}))};
  d.approvals.unshift({id,company_id:d.company.id,goal_id:goal.id,type:'strategy',summary:plan.overview,payload:JSON.stringify(plan),status:'pending',decided_at:null,created_at:now,source:'showcase'});
  goal.status='approval';goal.updated_at=now;
  audit(d,'showcase.prepared_plan',id);
  return {approval_id:id,plan};
 });
 if((m=getMatch(path,/^\/api\/goals\/([^/]+)\/manual-plan$/))&&method==='POST')return withWrite(d=>{const goal=d.goals.find(x=>x.id===m[1]);if(!goal)throw error(404,'Goal not found');if(!['draft','rejected'].includes(goal.status))throw error(409,'Goal already submitted');const tasks=body.tasks;if(!Array.isArray(tasks)||tasks.length<1||tasks.length>3)throw error(400,'Provide 1–3 tasks');for(const t of tasks){required(t.title,'Task title',3,100);required(t.description,'Task instructions',10,1500);if(!roles.includes(t.role))throw error(400,'Invalid agent role');}const plan={overview:required(body.overview||'Human-authored strategy','Overview',8,500),tasks:tasks.map(t=>({title:t.title.trim(),description:t.description.trim(),role:t.role,risk:'low',estimated_usd:0}))};const id=uid('approval'),now=stamp();d.approvals.unshift({id,company_id:d.company.id,goal_id:goal.id,type:'strategy',summary:plan.overview,payload:JSON.stringify(plan),status:'pending',decided_at:null,created_at:now});goal.status='approval';goal.updated_at=now;audit(d,'plan.submitted',id);return {approval_id:id,plan};});
 if((m=getMatch(path,/^\/api\/approvals\/([^/]+)\/decision$/))&&method==='POST')return withWrite(d=>{const approval=d.approvals.find(x=>x.id===m[1]);if(!approval)throw error(404,'Approval not found');if(approval.status!=='pending')throw error(409,'Decision already recorded');if(!['approved','rejected'].includes(body.decision))throw error(400,'Choose approve or reject');const goal=d.goals.find(x=>x.id===approval.goal_id);if(!goal||goal.status!=='approval')throw error(409,'Goal is not awaiting approval');const now=stamp();approval.status=body.decision;approval.decided_at=now;goal.status=body.decision==='approved'?'active':'rejected';goal.updated_at=now;if(body.decision==='approved'){
  const showcased=approval.source==='showcase';
  for(const item of JSON.parse(approval.payload).tasks){const agent=d.agents.find(x=>x.role===item.role);
   if(!agent)continue;
   d.tasks.unshift({id:uid('task'),company_id:d.company.id,goal_id:goal.id,agent_id:agent.id,agent_name:agent.name,agent_role:agent.role,title:item.title,description:item.description,risk:item.risk,status:showcased?'completed':'queued',estimated_cost_usd:0,output:showcased?(item.exampleOutput||'SHOWCASE EXAMPLE — no external actions occurred.'):null,error:null,created_at:now,updated_at:now,...(showcased?{source:'showcase'}:{})});
  }
  if(showcased)goal.status='completed';
 }audit(d,approval.source==='showcase'?'showcase.decision_'+body.decision:'approval.'+body.decision,approval.id);return {ok:true};});
 if((m=getMatch(path,/^\/api\/tasks\/([^/]+)\/complete-manual$/))&&method==='POST')return withWrite(d=>{const t=d.tasks.find(x=>x.id===m[1]);if(!t)throw error(404,'Task not found');if(t.status!=='queued')throw error(409,'Task is not ready');const output=required(body.output,'Deliverable',20,20000);t.output=output;t.status='completed';t.updated_at=stamp();d.runs.unshift({id:uid('run'),task_id:t.id,agent_id:t.agent_id,agent_name:t.agent_name,task_title:t.title,model:'manual entry',input_tokens:0,output_tokens:0,cost_usd:0,status:'completed',created_at:stamp()});audit(d,'task.manual_completed',t.id);if(d.tasks.filter(x=>x.goal_id===t.goal_id).every(x=>x.status==='completed')){const g=d.goals.find(x=>x.id===t.goal_id);if(g){g.status='completed';g.updated_at=stamp();}}return {ok:true};});
 if(path==='/api/company'&&method==='PATCH')return withWrite(d=>{const value=Number(body.monthly_budget_usd);if(!Number.isFinite(value)||value<.01||value>100000)throw error(400,'Enter a valid budget between $0.01 and $100,000');d.company.monthly_budget_usd=value;audit(d,'company.budget_changed',d.company.id);return {ok:true};});
 if(path==='/api/logout'&&method==='POST')return {ok:true};
 if(path==='/api/audit/verify'&&method==='GET')throw error(422,'A browser-only activity log is not an immutable audit chain.');
 if(path==='/api/goals'&&method==='GET')return {goals:read().goals};
 throw error(404,'This operation is not available in the public browser demo.');
}
window.SPYDR_PUBLIC_DEMO=true;
window.spydrDemoExport=()=>{const blob=new Blob([JSON.stringify({exported_at:stamp(),demo:true,data:read()},null,2)],{type:'application/json'});const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='spydr-demo-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);};
window.spydrDemoReset=()=>{localStorage.removeItem(KEY);location.reload();};
const nativeFetch=window.fetch.bind(window);
window.fetch=async(input,options={})=>{
 const url=typeof input==='string'?input:(input instanceof Request?input.url:String(input));
 const parsed=new URL(url,location.href);
 if(parsed.origin!==location.origin||!parsed.pathname.startsWith('/api/'))return nativeFetch(input,options);
 try {let body={};if(options.body){try{body=JSON.parse(options.body);}catch{throw error(400,'Expected JSON request body');}}
  const result=router(parsed.pathname,(options.method||'GET').toUpperCase(),body);
  return new Response(JSON.stringify(result),{status:200,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
 }catch(e){return new Response(JSON.stringify({error:e.message||'Request failed'}),{status:e.status||500,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});}
};
})();
