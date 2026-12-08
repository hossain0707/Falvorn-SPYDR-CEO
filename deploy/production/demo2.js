/* SPYDR Demo 2 — interactive, browser-only product simulation.
   Does not send email/SMS, initiate phone calls, access files or run AI models. */
(() => {
  'use strict';
  const e = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const systems = [
    {id:'chats',icon:'◉',label:'Chats',detail:'Team, customers & agents',color:'#a991ff'},
    {id:'mail',icon:'✉',label:'Mail',detail:'Draft and route messages',color:'#66b9ff'},
    {id:'files',icon:'☁',label:'Files',detail:'Documents and context',color:'#66d1fc'},
    {id:'sites',icon:'▣',label:'Sites',detail:'Content and knowledge',color:'#42deca'},
    {id:'calendar',icon:'▦',label:'Calendar',detail:'Schedule & coordinate',color:'#79afff'},
    {id:'tasks',icon:'✓',label:'Tasks',detail:'Create, assign and track',color:'#b18bff'}
  ];
  const scenarios = {
    contract: {
      name:'Contract renewal automation', summary:'Analyze a renewal request, prepare the draft, verify policies, obtain approval, and notify stakeholders.', next:'Update systems & notify stakeholders', nextDetail:'Record the approved renewal and prepare notices for Mail and Calendar.', 
      sequence:[
        {name:'Request received',desc:'A new contract renewal request enters the work queue.', system:'chats',phase:'Trigger',person:'Owner'},
        {name:'Task delegated to contract agent',desc:'SPYDR Core assigns the request and records the scope.',system:'tasks',phase:'Plan',person:'SPYDR Core'},
        {name:'Contract context gathered',desc:'Illustrative terms, dates and previous agreements are retrieved.',system:'files',phase:'Plan',person:'Research agent'},
        {name:'Renewal draft prepared',desc:'Draft text and a change summary are generated in the simulation.',system:'files',phase:'Execute',person:'Document agent'},
        {name:'Policy and compliance reviewed',desc:'A simulated pre-release policy check flags the approval requirement.',system:'sites',phase:'Validate',person:'Governance agent'},
        {name:'Human approval requested',desc:'Execution pauses. Choose Approve or Decline to decide whether work may continue.',system:'mail',phase:'Validate',person:'Human approver',approval:true},
        {name:'Approval decision recorded',desc:'The simulated human approval is now recorded in the activity history.',system:'tasks',phase:'Validate',person:'Human approver'},
        {name:'Renewal record updated',desc:'The record update is demonstrated locally; no external system is modified.',system:'sites',phase:'Execute',person:'Operations agent'},
        {name:'Stakeholder notices prepared',desc:'Draft notification previews appear; no messages are transmitted.',system:'mail',phase:'Execute',person:'Communication agent'},
        {name:'Follow-up event prepared',desc:'A sample calendar follow-up is placed in the demo timeline only.',system:'calendar',phase:'Execute',person:'Scheduling agent'},
        {name:'Mission completed',desc:'SPYDR Core presents the final simulated outcome for human review.',system:'tasks',phase:'Complete',person:'SPYDR Core'}
      ]
    },
    launch: {
      name:'Product launch coordination',summary:'Coordinate a product launch across research, content, design, approvals and stakeholder updates.',next:'Prepare the release briefing',nextDetail:'Combine quality evidence, campaign notes and the review decision.',
      sequence:[
        {name:'Launch goal received',desc:'The product owner defines a launch objective and acceptance criteria.',system:'chats',phase:'Trigger',person:'Owner'},
        {name:'Launch workstream delegated',desc:'SPYDR Core creates a simulated work plan and role assignments.',system:'tasks',phase:'Plan',person:'SPYDR Core'},
        {name:'Audience insights summarized',desc:'Research agent prepares representative audience and positioning notes.',system:'files',phase:'Plan',person:'Research agent'},
        {name:'Campaign drafts prepared',desc:'Marketing agent drafts launch messages, all in the browser demo.',system:'sites',phase:'Execute',person:'Marketing agent'},
        {name:'Release readiness validated',desc:'Quality agent checks example release criteria and raises approval.',system:'tasks',phase:'Validate',person:'Quality agent'},
        {name:'Human approval requested',desc:'SPYDR pauses for your approval of the proposed public launch.',system:'mail',phase:'Validate',person:'Human approver',approval:true},
        {name:'Launch decision recorded',desc:'Approval is documented locally before the demo proceeds.',system:'tasks',phase:'Validate',person:'Human approver'},
        {name:'Launch materials organized',desc:'Illustrative assets are grouped into the launch package.',system:'files',phase:'Execute',person:'Design agent'},
        {name:'Announcement drafts prepared',desc:'Email and chat notifications are previewed, not sent.',system:'mail',phase:'Execute',person:'Marketing agent'},
        {name:'Launch review scheduled',desc:'A sample follow-up event is shown in the simulation.',system:'calendar',phase:'Execute',person:'Operations agent'},
        {name:'Mission completed',desc:'SPYDR summarizes the launch package and approval trail.',system:'tasks',phase:'Complete',person:'SPYDR Core'}
      ]
    }
  };
  // Local-only task scenario builder. It never calls a language model or external application.
  const taskKinds = {
    proposal:{label:'Business proposal',agents:['Strategy agent','Research agent','Finance agent','Document agent','Quality agent','Operations agent'],output:'Decision brief with objectives, commercial assumptions, risks, and sign-off points'},
    support:{label:'Customer support',agents:['Support agent','Research agent','Support agent','Communications agent','Quality agent','Operations agent'],output:'Customer response draft, escalation path, and service follow-up checklist'},
    release:{label:'Product release',agents:['Product agent','Engineering agent','Design agent','Quality agent','Governance agent','Operations agent'],output:'Release plan, quality checklist, communications draft, and handoff summary'},
    research:{label:'Market research',agents:['Strategy agent','Research agent','Research agent','Marketing agent','Quality agent','Operations agent'],output:'Research plan, unanswered questions, evidence requirements, and summary outline'},
    general:{label:'Business workflow',agents:['SPYDR Core','Research agent','Operations agent','Document agent','Quality agent','Operations agent'],output:'Work breakdown, reviewable draft, verification checklist, and next actions'}
  };
  const shortText=(str,max=170)=>String(str||'').trim().replace(/\s+/g,' ').slice(0,max);
  let customTask=null, artifacts=[];
  function makeCustomTask({title,objective,kind}){
    const name=shortText(title,88),request=shortText(objective,1500),k=taskKinds[kind]||taskKinds.general;
    if(name.length<5||request.length<20)throw new Error('Add a title (5+ characters) and a specific task (20+ characters).');
    const jobs=[
      ['Business request received',`SPYDR records the requested outcome and its scope: ${shortText(request,125)}`,'chats','Trigger','Human owner'],
      ['CEO creates execution brief',`A ${k.label.toLowerCase()} workflow is composed from your instructions; no AI analysis is performed.`,'tasks','Plan','SPYDR Core'],
      ['Specialist work assigned',`Scope and acceptance criteria are delegated to ${k.agents[0]}.`,'tasks','Delegate',k.agents[0]],
      ['Requirements and evidence outlined',`The demo lists information needed to complete the request. No external sources are accessed.`,'files','Plan',k.agents[1]],
      ['Sample deliverable drafted',`An illustrative ${k.output.toLowerCase()} is prepared for review.`,'files','Execute',k.agents[3]],
      ['Quality and privacy check simulated','A sample review checklist identifies missing evidence and sensitive-action boundaries.','sites','Validate',k.agents[4]],
      ['Human approval requested','The sample deliverable and action scope are presented. No further execution without approval.','mail','Validate','Human approver'],
      ['Approval decision recorded','The user-approved scope is recorded in this local demo history.','tasks','Validate','Human approver'],
      ['Reviewed output finalized','The demonstrative artifact is marked approved in this browser session.','files','Execute',k.agents[3]],
      ['Follow-up prepared',`A proposed next-action note and stakeholder notification preview are prepared, not sent.`,'calendar','Execute',k.agents[5]],
      ['Mission completed','SPYDR assembles an example deliverable pack and review history for export.','tasks','Complete','SPYDR Core']
    ];
    const sequence=jobs.map(([n,d,system,phase,person],i)=>({name:n,desc:d,system,phase,person,approval:i===6}));
    return {name,summary:request,next:'Review simulated work',nextDetail:k.output,sequence,kind:k.label,output:k.output};
  }
  function artifactFor(step,index){
    const isCustom=scenario==='custom'&&Boolean(customTask);
    const kind=isCustom?(taskKinds[customTask.kind]||taskKinds.general):null;
    const scenarioName=current().name;
    const requested=isCustom?customTask.objective:current().summary;
    const detail=kind?.output||'Process review and follow-up brief';
    const role=step.person;
    const blocks={
      0:['INTAKE RECORD','Objective: '+requested,'Operator: human demo visitor','Status: request recorded in this browser session.'],
      1:['CEO WORK PLAN','Requested outcome: '+scenarioName,'Proposed stages: scope → delegate → prepare draft → quality gate → human decision → handoff.','Expected output: '+detail],
      2:['ROLE ASSIGNMENT','Assigned specialist: '+role,'Scope: '+step.desc,'Acceptance: draft is reviewable and no real-world action occurs without human approval.'],
      3:['RESEARCH & CONTEXT REGISTER','Known input: '+requested,'Information that may be needed: supporting documents, target audience, operational constraints and relevant policy references.','External evidence status: NOT FETCHED. No facts have been independently verified.'],
      4:['SAMPLE DELIVERABLE STRUCTURE','Proposed deliverable: '+detail,'1. Objective and intended audience','2. Requirements and inputs from user','3. Recommended steps and responsible owner','4. Risks, open questions and evidence to obtain','5. Approval criteria and handoff instructions'],
      5:['SIMULATED QUALITY REVIEW','Checklist: meets stated request, contains no unauthorized facts, separates draft from verified evidence, identifies sensitive actions.','Result: PREVIEW ONLY. Formal compliance, legal or security checks have NOT been performed.'],
      6:['HUMAN AUTHORIZATION','Scope presented for approval: '+scenarioName,'Decision: approved in local simulation','External side effects: NONE. Email, SMS, phone and system updates remain mock previews.'],
      7:['APPROVAL RECORD','Decision: owner approved a demo continuation.','Limit: approval grants progression in this simulation only.','External services remain disconnected.'],
      8:['ILLUSTRATIVE REVIEWED PACKAGE','Deliverable type: '+detail,'Status: representative outline suitable for discussion, not final verified material.','Next real step: attach appropriate evidence and request a human review.'],
      9:['DRAFT COMMUNICATION PREVIEW','Subject: Review requested — '+scenarioName,'Hello, a draft task package has been prepared for your review. Please inspect its evidence, assumptions, and proposed next steps before authorizing any action.','Delivery: NOT SENT. No recipient has been contacted.'],
      10:['DEMO MISSION SUMMARY','Objective: '+requested,'Completed: task simulation and local human decision checkpoint.','Not performed: real model inference, external research, database changes, email/SMS/calls or compliance validation.','Next step: connect authenticated services to execute this workflow in production.']
    };
    return {index,title:step.name,role,at:tickStamp(),text:['SPYDR — SIMULATED DELIVERABLE','Mission: '+scenarioName,'Step '+(index+1)+' of '+steps().length, '',...(blocks[index]||[step.desc]),'','SIMULATION ONLY — NOT PRODUCTION OUTPUT'].join('\n')};
  }
  let scenario='contract', cursor=0, status='idle', decision=null, timer=null, cubeTick=0, orbit=true;
  let selected='tasks', logs=[], toggles={email:true,sms:true,call:true}, modal=null, activeRoot=null, tilt={x:-20,y:28};
  let orbitFrame=null, orbitTime=0; const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root=()=>document.querySelector('.d2-root');
  const tickStamp=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  const current=()=>scenarios[scenario];
  const steps=()=>current().sequence;
  const complete=()=>Math.min(cursor+(status==='complete'?1:0),steps().length);
  function emit(msg,kind='info') { logs.unshift({at:tickStamp(),text:msg,kind}); logs=logs.slice(0,55); }
  function boot() { cursor=0; status='idle';decision=null;logs=[];artifacts=[];selected='chats';emit('Demo ready — human-controlled simulated workflow.'); }
  const icon=(key)=>({run:'▶',pause:'Ⅱ',reset:'↻',shield:'⬡'}[key]||'◌');
  function activity() {return `<div class="d2-activity-items">${logs.map((l,i)=>`<div class="d2-event d2-${e(l.kind)}"><span class="d2-event-line"></span><span class="d2-event-text">${e(l.text)}</span><time>${e(l.at)}</time></div>`).join('')}</div>`;}
  function rightCell(label,value,good=true){return `<div class="d2-info-line"><span>${e(label)}</span><strong>${e(value)}</strong><i class="d2-mini-dot ${good?'good':'violet'}"></i></div>`;}
  function render(){return `
   <section class="d2-root" aria-label="Demo 2 — SPYDR simulated AI operations center" data-d2-status="idle">
    <div class="d2-topline"><div class="d2-identity"><span class="d2-spider" aria-hidden="true">✳</span><div><div class="d2-title-row"><h1>SPYDR <em>Demo 2</em></h1><span class="d2-live"><i></i> SIMULATION</span></div><p>AI CEO · Multi-Agent Command Center</p></div></div><div class="d2-head-controls"><label class="d2-scenarios"><span>Scenario</span><select id="d2-scenario" aria-label="Demo scenario"><option value="contract">Contract renewal</option><option value="launch">Product launch</option><option value="custom" disabled>Custom task (add one first)</option></select></label><button type="button" data-d2="new-task" class="d2-task-btn">✦ New task</button><button type="button" data-d2="present">⛶ Present</button></div></div>
    <div class="d2-disclosure"><span>DEMO ENVIRONMENT</span> Enter a task using “New task” or play a scenario. Workflow steps, outputs, approvals, compliance checks, emails, SMS and calls are simulated; no real systems are contacted.</div>
    <div class="d2-columns">
      <aside class="d2-left">
        <section class="d2-glass d2-operation"><div class="d2-panel-title"><span>◉ Current operation</span><span class="d2-pill" id="d2-run-pill">Ready</span></div><h2 id="d2-operation-name">Contract renewal automation</h2><p id="d2-operation-desc"></p><div class="d2-meter"><span id="d2-progress-fill"></span></div><div class="d2-count"><span id="d2-count-text">0 of 11 actions completed</span><strong id="d2-progress-text">0%</strong></div><div class="d2-transport"><button type="button" id="d2-run" data-d2="run" class="d2-action-main">▶ Start simulation</button><button type="button" data-d2="step" title="Advance one stage" aria-label="Next stage">⏭</button><button type="button" data-d2="reset" title="Replay mission" aria-label="Replay mission">↻</button></div><div class="d2-more-actions"><button type="button" data-d2="plan">▤ View task plan</button><button type="button" data-d2="results">◈ Review results <span id="d2-result-count">0</span></button></div></section>
        <section class="d2-glass d2-history"><div class="d2-panel-title"><span>ϟ Latest actions</span><button data-d2="audit" type="button" class="d2-small-link">View all</button></div><div id="d2-activity" class="d2-log" role="log" aria-live="polite"></div></section>
        <section class="d2-glass d2-next"><div class="d2-panel-title"><span>◎ Next up</span><span class="d2-subtle" id="d2-queue">Queue: 11</span></div><h3 id="d2-next-title"></h3><p id="d2-next-desc"></p><div class="d2-next-meta"><span>◷ Auto walkthrough</span><span id="d2-next-approval">◈ Human approval required</span></div></section>
      </aside>
      <main class="d2-center">
        <div class="d2-scene" id="d2-scene" aria-label="Animated 3D operations hub connecting chats, mail, files, sites, calendar and tasks">
          <div class="d2-scene-star"></div><div class="d2-network-note d2-note-left">⌁ <strong>Task routing</strong><small>Plan · Delegate · Execute</small></div><div class="d2-network-note d2-note-right">⬡ <strong>Human-in-the-loop</strong><small>Approval before action</small></div>
          <div class="d2-cloud" aria-hidden="true"><div class="d2-cloud-a"></div><div class="d2-cloud-b"></div><div class="d2-cloud-c"></div><div class="d2-cloud-shine"></div></div>
          <svg class="d2-link-wires" viewBox="0 0 750 480" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="d2-wire"><stop stop-color="#637fff"/><stop offset=".5" stop-color="#46cfff"/><stop offset="1" stop-color="#5ee9cc"/></linearGradient></defs>${[65,185,310,440,565,690].map(x=>`<path d="M375 84 C375 144, ${x} 116, ${x} 186 S375 278,375 333"/>`).join('')}<path d="M375 333 V435"/></svg>
          <div class="d2-system-row">${systems.map((s,i)=>`<button data-d2="system" data-id="${s.id}" type="button" class="d2-system" style="--sys:${s.color}" aria-label="Inspect ${s.label} module"><b>${s.icon}</b><strong>${s.label}</strong><small>${s.detail}</small><span class="d2-sys-meter"><i></i></span></button>`).join('')}</div>
          <div class="d2-hub-stage"><div class="d2-platform"></div><div class="d2-cube-wrap" id="d2-cube-wrap"><div class="d2-cube" id="d2-cube"><div class="d2-face d2-front"><span class="d2-cube-mark">✳</span><strong>SPYDR</strong><small>Intelligence Hub</small></div><div class="d2-face d2-back">✳</div><div class="d2-face d2-face-right">⌁</div><div class="d2-face d2-face-left">◈</div><div class="d2-face d2-top">SPYDR</div><div class="d2-face d2-bottom">✓</div></div></div></div>
          <div class="d2-hub-controls"><button type="button" data-d2="orbit">◌ <span id="d2-orbit-label">Pause orbit</span></button><button type="button" data-d2="reset-camera">↺ Reset view</button><span>Drag to rotate 3D core</span></div>
          <div class="d2-scene-module" id="d2-module-detail">Connected work systems · select a module to inspect</div>
        </div>
        <section class="d2-glass d2-workflow"><div class="d2-panel-title"><span>⌁ Task execution flow</span><span class="d2-subtle">Human-supervised orchestration</span></div><div class="d2-workflow-steps">${[['Trigger','▷'],['Plan','⌘'],['Delegate','♧'],['Execute','⌨'],['Validate','⬡'],['Complete','✓']].map(([label,glyph])=>`<div data-phase="${label}" class="d2-workflow-step"><span>${glyph}</span><small>${label}</small></div>`).join('')}</div></section>
        <section class="d2-glass d2-comms"><div class="d2-panel-title"><span>♧ Notifications & permission behavior</span><span class="d2-subtle">Channel previews</span></div><div class="d2-channel-grid">${[['email','✉','Email'],['sms','▤','SMS'],['call','☎','Phone call']].map(([id,ic,label])=>`<button type="button" class="d2-channel" data-d2="preview" data-id="${id}"><b>${ic}</b><div><strong>${label}</strong><small id="d2-${id}-notice">Not triggered</small><em id="d2-${id}-status">Preview ready</em></div><span>↗</span></button>`).join('')}</div></section>
      </main>
      <aside class="d2-right">
        <section class="d2-glass"><div class="d2-panel-title">♧ Identity</div>${rightCell('User','Demo owner')}${rightCell('Role','Human approver')}${rightCell('Access','Simulation')}</section>
        <section class="d2-glass"><div class="d2-panel-title">▣ Device management</div>${rightCell('Compliance','Demo check')}${rightCell('Configuration','Example setup')}${rightCell('Health','Demo healthy')}</section>
        <section class="d2-glass"><div class="d2-panel-title">◇ Sensitivity</div>${rightCell('Classification','Sample data',false)}${rightCell('Handling','Restricted demo',false)}${rightCell('Encryption','Not connected',false)}</section>
        <section class="d2-glass d2-auditbox"><div class="d2-panel-title"><span>☷ Audit log</span><button data-d2="audit" type="button" class="d2-small-link">View</button></div><p id="d2-audit-count">1 local event recorded</p><div id="d2-last-audit" class="d2-last-audit">Demo initialized</div></section>
        <section class="d2-glass d2-notifybox"><div class="d2-panel-title">♧ Notifications</div>${[['email','Email'],['sms','SMS'],['call','Phone call']].map(([id,label])=>`<label class="d2-switch-line"><span>${label}</span><input type="checkbox" data-d2-toggle="${id}" checked/><i aria-hidden="true"></i><small>Preview</small></label>`).join('')}</section>
        <section class="d2-glass d2-approval-side"><div class="d2-panel-title">⬡ Approval status</div><div class="d2-approval-track"><span>Request</span><strong id="d2-approval-request">Not requested</strong><span>Decision</span><strong id="d2-approval-status">Awaiting workflow</strong><span>Approved by</span><strong id="d2-approval-by">—</strong></div></section>
      </aside>
    </div>
    <div class="d2-governance d2-glass" id="d2-governance"><div class="d2-govern-icon">♙</div><div class="d2-govern-text"><div><strong id="d2-gov-heading">Human approval checkpoint</strong><span>Human-in-the-loop governance</span></div><p id="d2-gov-note">SPYDR will request your authorization before proceeding with a consequential action.</p></div><div class="d2-gov-actions"><button type="button" data-d2="approve" id="d2-approve">✓ Approve</button><button type="button" data-d2="decline" id="d2-decline">✕ Decline</button></div></div>
    <div class="d2-lower-caption">SPYDR by Falvorn AI · Interactive showcase · No real external actions or communications</div>
    <dialog class="d2-modal" id="d2-modal"><div class="d2-modal-head"><h2 id="d2-modal-title">Simulation detail</h2><button aria-label="Close details" data-d2="close">✕</button></div><div id="d2-modal-body"></div><footer><button type="button" data-d2="close">Close</button></footer></dialog>
    <div class="d2-flash" role="status" aria-live="polite" hidden></div>
   </section>`;}
  function get(k){return root()?.querySelector(k);}
  function paint(){const r=root();if(!r)return;const s=steps(),active=s[Math.min(cursor,s.length-1)];const done= status==='complete'?s.length:cursor;
    const percentage=Math.round(done/s.length*100);r.dataset.d2Status=status;
    get('#d2-operation-name').textContent=current().name;get('#d2-operation-desc').textContent=current().summary;
    get('#d2-result-count').textContent=artifacts.length;
    const customOption=get('#d2-scenario option[value=custom]');if(customOption)customOption.disabled=!customTask;get('#d2-scenario').value=scenario;
    get('#d2-progress-fill').style.width=percentage+'%';get('#d2-progress-text').textContent=percentage+'%';get('#d2-count-text').textContent=`${done} of ${s.length} actions completed`;
    get('#d2-run-pill').textContent=({idle:'Ready',running:'Executing',paused:'Paused',awaiting:'Approval required',complete:'Complete',declined:'Declined'})[status];
    get('#d2-run').textContent=status==='running'?'Ⅱ Pause simulation':status==='complete'||status==='declined'?'↻ Replay':'▶ '+(status==='paused'?'Resume':'Start')+' simulation';
    get('#d2-run').disabled=status==='awaiting';
    get('#d2-next-title').textContent=status==='complete'?'All tasks completed':status==='declined'?'Workflow stopped':active.name;
    get('#d2-next-desc').textContent=status==='complete'?'The simulated work and decisions are complete.':status==='declined'?'Replaying restarts this illustrative workflow.':active.desc;
    get('#d2-queue').textContent=`Queue: ${Math.max(0,s.length-done)}`;
    get('#d2-next-approval').textContent=status==='awaiting'?'⬡ Permission required':decision==='approved'?'✓ Approval recorded':'⬡ Human oversight';
    get('#d2-activity').innerHTML=activity();get('#d2-audit-count').textContent=`${logs.length} local events recorded`;
    get('#d2-last-audit').textContent=logs[0]?.text||'No events';
    get('#d2-approval-request').textContent=decision===null&&cursor<5?'Not requested':current().name;
    get('#d2-approval-status').textContent=decision==='approved'?'Approved':decision==='declined'?'Declined':status==='awaiting'?'Needs decision':'Awaiting workflow';
    get('#d2-approval-by').textContent=decision==='approved'?'Human demo participant':'—';
    get('#d2-gov-heading').textContent=status==='awaiting'?'Action awaiting your approval':decision==='approved'?'Human approval recorded':decision==='declined'?'Request declined':'Human approval checkpoint';
    get('#d2-gov-note').textContent=status==='awaiting'?'Review the proposed action. The workflow is paused until you approve or decline.':decision==='approved'?'The remaining simulated tasks can continue. No real external action was taken.':decision==='declined'?'The simulated workflow has stopped; no further tasks will run.':'SPYDR pauses before sensitive actions and requests explicit human authorization.';
    get('#d2-approve').disabled=status!=='awaiting';get('#d2-decline').disabled=status!=='awaiting';
    const phase=status==='complete'?'Complete':active.phase;
    const phaseNames=['Trigger','Plan','Delegate','Execute','Validate','Complete'];let activeRank=phaseNames.indexOf(phase);
    r.querySelectorAll('.d2-workflow-step').forEach((node,i)=>{node.classList.toggle('is-active',i===activeRank&&status!=='complete');node.classList.toggle('is-done',status==='complete'||i<activeRank);});
    r.querySelectorAll('.d2-system').forEach(node=>{const activeSys=active.system;node.classList.toggle('is-active',node.dataset.id===activeSys);node.classList.toggle('is-selected',node.dataset.id===selected);});
    for(const id of ['email','sms','call']){const n=get(`#d2-${id}-notice`),p=get(`#d2-${id}-status`);if(n&&p){n.textContent=status==='awaiting'?'Approval notice ready':decision==='approved'?'Approval recorded locally':decision==='declined'?'Request declined':'Not triggered';p.textContent=toggles[id]?(status==='awaiting'?'Simulated delivery':'Preview enabled'):'Preview disabled';}}
  }
  function clearTimer(){if(timer!==null){clearTimeout(timer);timer=null;}}
  function schedule(){clearTimer();if(status!=='running')return;timer=setTimeout(()=>{advance();schedule();},1550);}
  function advance(){if(status==='awaiting'||status==='declined'||status==='complete')return;const seq=steps();if(cursor>=seq.length){status='complete';clearTimer();paint();return;}
    const st=seq[cursor];selected=st.system;
    if(st.approval&&decision!=='approved'){
      status='awaiting';emit('Execution paused: explicit human approval required.','approval');
      for(const [k,on] of Object.entries(toggles)){if(on)emit(`Simulated ${k==='call'?'phone call':k.toUpperCase()} approval notice prepared (not sent).`,'notice');}
      paint();return;
    }
    artifacts.push(artifactFor(st,cursor));emit(`${st.person}: ${st.name}. Simulated output available for review.`,'done');cursor++;
    if(cursor>=seq.length){status='complete';emit('Mission complete — all example stages demonstrated.','done');clearTimer();}
    paint();
  }
  function play(){if(status==='awaiting')return;if(status==='complete'||status==='declined')boot();if(status==='running'){status='paused';clearTimer();emit('Simulation paused.');paint();return;}status='running';emit('Demo execution started.');paint();schedule();}
  function manualStep(){if(status==='awaiting'){flash('An approval decision is required before proceeding.');return;}if(status==='complete'||status==='declined'){boot();}clearTimer();status='paused';advance();paint();}
  function approval(accepted){if(status!=='awaiting')return;decision=accepted?'approved':'declined';if(!accepted){status='declined';clearTimer();emit('Human declined the request; remaining tasks were blocked.','declined');paint();return;}
    emit('Human approved the requested simulated action. Demo workflow may continue.','approval');artifacts.push(artifactFor(steps()[cursor],cursor));status='running';cursor++;// mark approval request stage as resolved
    emit('Approval checkpoint cleared.','done');paint();schedule();
  }
  function changeScenario(name){if(!scenarios[name])return;clearTimer();scenario=name;boot();emit(`Scenario loaded: ${current().name}.`);paint();}
  function flash(txt){const node=get('.d2-flash');if(!node)return;node.textContent=txt;node.hidden=false;clearTimeout(node._timeout);node._timeout=setTimeout(()=>{if(node)node.hidden=true;},3500);}
  function openModal(title,body){const dialog=get('#d2-modal');get('#d2-modal-title').textContent=title;get('#d2-modal-body').innerHTML=body;dialog.showModal();}
  function newTaskDialog(){
    const examples=[
      {id:'proposal',name:'Prepare investor proposal',prompt:'Prepare a structured business proposal for an AI company, including problem statement, target customers, milestones, risks, and an investor review checklist.'},
      {id:'support',name:'Respond to customer request',prompt:'Draft a professional response to a customer asking for a refund. Outline validation steps, escalation criteria, and follow-up actions before any reply is sent.'},
      {id:'release',name:'Coordinate product release',prompt:'Plan a software release with engineering, QA, marketing and support tasks, acceptance checks, an approval gate, and stakeholder notices.'},
      {id:'research',name:'Plan market research',prompt:'Create a research plan to evaluate enterprise demand for multi-agent AI tools. Specify research questions, evidence needed, assumptions, and an executive summary outline.'}
    ];
    const body=`<p class="d2-modal-note">Enter a real business objective to demonstrate how SPYDR would route work. This is a <b>deterministic simulation</b>; it does not generate factual research, call an AI model, or contact external services.</p>
      <div class="d2-samples">${examples.map(x=>`<button type="button" data-d2="sample" data-sample="${e(x.id)}">${e(x.name)}</button>`).join('')}</div>
      <form id="d2-task-form"><label>Task title<input name="title" required minlength="5" maxlength="88" value="${e(customTask?.title||'')}" placeholder="e.g., Prepare an investor proposal"></label>
      <label>What should SPYDR do?<textarea name="objective" minlength="20" maxlength="1500" required rows="5" placeholder="Describe the outcome, audience, constraints, deliverables, and success criteria...">${e(customTask?.objective||'')}</textarea></label>
      <label>Workflow type<select name="kind">${Object.entries(taskKinds).map(([id,v])=>`<option value="${id}" ${customTask?.kind===id?'selected':''}>${e(v.label)}</option>`).join('')}</select></label>
      <div class="d2-task-foot"><button type="submit" class="d2-task-submit">Start this task simulation</button></div></form>
      <small class="d2-task-hint">Avoid confidential data. Text stays in this browser tab and will appear in local demo exports.</small>`;
    openModal('Give SPYDR a specific task',body);
  }
  function plan(){const lines=steps().map((x,i)=>`<div class="d2-plan-row"><b>${i+1}. ${e(x.name)}</b><span>${e(x.person)} · ${e(x.phase)}${x.approval?' · Approval gate':''}</span><p>${e(x.desc)}</p></div>`).join('');
    openModal('SPYDR task plan',`<p class="d2-modal-note"><b>Objective:</b> ${e(current().summary)}<br/><b>Simulation:</b> Each stage represents a sample task handoff, not an actual model execution.</p><div class="d2-plan-list">${lines}</div>`);}
  function results(){let body=`<p class="d2-modal-note">${artifacts.length} simulated deliverable records for “${e(current().name)}”. These are structured examples, not verified documents or AI-generated answers.</p>`;
    body+=artifacts.length?`<div class="d2-plan-list">${artifacts.map((x,i)=>`<details class="d2-result" ${i===artifacts.length-1?'open':''}><summary>${e(x.title)} <small>${e(x.role)}</small></summary><pre>${e(x.text)}</pre></details>`).join('')}</div><button type="button" data-d2="export-results" class="d2-export">↓ Export deliverables (JSON)</button>`:'<p>No outputs yet. Start a task or advance the simulation to produce example deliverables.</p>';
    openModal('Review simulated task results',body);
  }
  function exportResults(){const payload={product:'SPYDR Demo 2',mode:'browser simulation',objective:current().summary,scenario:current().name,approval:decision,artifacts,activity:logs,createdAt:new Date().toISOString(),disclaimer:'Simulated workflow only. No AI research, messages, calls, or external actions.'};
    const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));a.href=url;a.download='SPYDR-demo2-task-results.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function sample(id){const map={proposal:['Investor proposal','Prepare a structured business proposal for an AI company, including target customers, pricing assumptions, milestones, risks, and a review checklist.'],support:['Customer refund response','Draft a professional response for a customer refund request, including validation steps, escalation criteria, and approval before sending.'],release:['Software release coordination','Coordinate a software release with engineering, QA, marketing, acceptance criteria, sign-off, and stakeholder communication previews.'],research:['Enterprise AI market research','Create a market research plan for multi-agent AI platforms: buyer personas, research questions, potential sources, limitations, and decision criteria.']};
    const data=map[id];if(!data)return;const form=get('#d2-task-form');if(!form)return;form.elements.title.value=data[0];form.elements.objective.value=data[1];form.elements.kind.value=id;}
  function preview(id){const map={email:['Email','To: Example decision maker','Subject: Approval requested — '+current().name],sms:['SMS','To: Sample phone number','SPYDR: Review and approve '+current().name+'.'],call:['Phone call','To: Example approver','Automated voice prompt (simulation): A decision is required for '+current().name+'.']};const m=map[id];if(!m)return;openModal(m[0]+' notification preview',`<p class="d2-modal-note">This is an illustrative ${e(m[0])} preview. No external communication has been initiated.</p><div class="d2-message-preview"><strong>${e(m[1])}</strong><p>${e(m[2])}</p><p>Decision status: <b>${e(status==='awaiting'?'Awaiting human approval':decision||'Not yet requested')}</b></p></div><p>Use the human approval bar in the main dashboard to permit or decline the next task.</p>`);}
  function audit(){openModal('Simulation activity & audit history',`<p class="d2-modal-note">Local in-memory demonstration events only. This is not a tamper-proof audit record.</p><div class="d2-modal-events">${activity()}</div><button class="d2-export" data-d2="export">Export demo activity (.json)</button>`);}
  function exportLog(){const payload={product:'SPYDR Demo 2',mode:'simulated',scenario,decision,events:logs,exportedAt:new Date().toISOString()};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const href=URL.createObjectURL(blob);const a=document.createElement('a');a.href=href;a.download='spydr-demo2-activity.json';a.click();setTimeout(()=>URL.revokeObjectURL(href),500);}
  function onClick(ev){const btn=ev.target.closest('[data-d2]');if(!btn||!root()?.contains(btn))return;const action=btn.dataset.d2;
    if(action==='new-task')newTaskDialog();else if(action==='sample')sample(btn.dataset.sample);else if(action==='plan')plan();else if(action==='results')results();else if(action==='export-results')exportResults();
    else if(action==='run')play();else if(action==='step')manualStep();else if(action==='reset'){clearTimer();boot();paint();}
    else if(action==='approve')approval(true);else if(action==='decline')approval(false);
    else if(action==='system'){selected=btn.dataset.id;const x=systems.find(s=>s.id===selected);get('#d2-module-detail').textContent=`${x.label} · ${x.detail} · demo connector (not connected)`;paint();}
    else if(action==='preview')preview(btn.dataset.id);
    else if(action==='audit')audit();else if(action==='export')exportLog();else if(action==='close')get('#d2-modal').close();
    else if(action==='orbit'){orbit=!orbit;get('#d2-orbit-label').textContent=orbit?'Pause orbit':'Resume orbit';root().classList.toggle('d2-orbit-paused',!orbit);}
    else if(action==='reset-camera'){tilt={x:-20,y:28};setTilt();}
    else if(action==='present'){const r=root();if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>{});}else r.requestFullscreen?.().catch(()=>flash('Use F11 for presentation mode.'));}
  }
  function onSubmit(ev){if(ev.target.id!=='d2-task-form')return;ev.preventDefault();const f=new FormData(ev.target),title=String(f.get('title')||'').trim(),objective=String(f.get('objective')||'').trim(),kind=String(f.get('kind')||'general');try{const next=makeCustomTask({title,objective,kind});clearTimer();customTask={title,objective,kind};scenarios.custom=next;scenario='custom';boot();emit(`User task created: ${title}. Workflow type: ${next.kind}.`);get('#d2-modal').close();paint();play();flash('Custom task started — approval required at the governance checkpoint.');}catch(err){flash(err.message);}}
  function onChange(ev){const k=ev.target.dataset.d2Toggle;if(k){toggles[k]=ev.target.checked;emit(`${k==='call'?'Phone call':k.toUpperCase()} preview ${toggles[k]?'enabled':'disabled'}.`);paint();}else if(ev.target.id==='d2-scenario')changeScenario(ev.target.value);}
  let lastPointer=null;const setTilt=()=>{const c=get('#d2-cube');if(c)c.style.transform=`rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`;};
  function down(ev){if(ev.button!==0)return;lastPointer={id:ev.pointerId,x:ev.clientX,y:ev.clientY,yaw:tilt.y,pitch:tilt.x};const scene=get('#d2-cube-wrap');scene?.setPointerCapture(ev.pointerId);}
  function move(ev){if(!lastPointer)return;tilt.y=lastPointer.yaw+(ev.clientX-lastPointer.x)*.54;tilt.x=Math.max(-70,Math.min(65,lastPointer.pitch-(ev.clientY-lastPointer.y)*.40));setTilt();}
  function up(){lastPointer=null;}
  function onKey(ev){if(!root()||ev.target.closest('input,textarea,select'))return;if(ev.key==='Escape'&&get('#d2-modal')?.open){get('#d2-modal').close();}else if(ev.code==='Space'&&!get('#d2-modal')?.open){ev.preventDefault();play();}}
  function orbitLoop(time){if(!activeRoot)return;const elapsed=Math.min(90,time-(orbitTime||time));orbitTime=time;if(orbit&&!lastPointer&&!reducedMotion&&document.visibilityState==='visible'){tilt.y+=elapsed*.006;setTilt();}orbitFrame=requestAnimationFrame(orbitLoop);}
  function mount(){unmount();const r=root();if(!r)return;activeRoot=r;boot();r.addEventListener('click',onClick);r.addEventListener('change',onChange);r.addEventListener('submit',onSubmit);document.addEventListener('keydown',onKey);const c=get('#d2-cube-wrap');c.addEventListener('pointerdown',down);c.addEventListener('pointermove',move);c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);r.querySelector('#d2-modal').addEventListener('click',(ev)=>{if(ev.target===ev.currentTarget)ev.currentTarget.close();});setTilt();paint();orbitTime=0;orbitFrame=requestAnimationFrame(orbitLoop);}
  function unmount(){if(orbitFrame!==null)cancelAnimationFrame(orbitFrame);orbitFrame=null;clearTimer();if(activeRoot){activeRoot.removeEventListener('click',onClick);activeRoot.removeEventListener('change',onChange);activeRoot.removeEventListener('submit',onSubmit);const c=activeRoot.querySelector('#d2-cube-wrap');c?.removeEventListener('pointerdown',down);c?.removeEventListener('pointermove',move);c?.removeEventListener('pointerup',up);c?.removeEventListener('pointercancel',up);activeRoot=null;}document.removeEventListener('keydown',onKey);}
  window.SPYDRDemo2={render,mount,unmount,snapshot:()=>({scenario,cursor,status,decision,taskTitle:customTask?.title||null,artifacts:artifacts.map(x=>({title:x.title,role:x.role})),log:logs.map(x=>x.text),toggles:{...toggles}})};
})();
