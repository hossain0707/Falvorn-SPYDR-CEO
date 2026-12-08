/* SPYDR investor showcase: interactive perspective-projected 3D architecture.
   All workflow events are illustrative. No model requests or company actions occur. */
(() => {
  'use strict';
  const roles = [
    { id: 'engineering', label: 'Engineering', subtitle: 'Product implementation', color: '#7caaff', x: 2.68, y: 0.10, z: 0.20, symbol: '{ }' },
    { id: 'research', label: 'Research', subtitle: 'Evidence and insight', color: '#b4a3ff', x: 1.22, y: -0.48, z: 2.35, symbol: '◇' },
    { id: 'marketing', label: 'Marketing', subtitle: 'Go-to-market', color: '#f7bd86', x: -1.27, y: 0.14, z: 2.35, symbol: '✧' },
    { id: 'design', label: 'Design', subtitle: 'Experience design', color: '#e6a4ed', x: -2.69, y: -0.34, z: 0.10, symbol: '◈' },
    { id: 'quality', label: 'Quality', subtitle: 'Testing and validation', color: '#8adac0', x: -1.26, y: 0.15, z: -2.30, symbol: '✓' },
    { id: 'operations', label: 'Operations', subtitle: 'Release and delivery', color: '#a4d8ef', x: 1.28, y: -0.16, z: -2.35, symbol: '▤' }
  ];
  const steps = [
    {
      eyebrow: '01 / INTENT', title: 'You set a goal', icon: '◎', focus: 'owner', lead: 'The founder defines an outcome, not a hundred disconnected prompts.',
      narration: 'Example: Launch an AI product concept in 14 days with a clear audience, realistic deliverables and a review before anything is published.',
      signal: 'Owner → SPYDR Core', note: 'Human starts the workflow', output: 'Goal brief · target users · constraints · success criteria', events: ['Goal received', 'Scope recorded']
    },
    {
      eyebrow: '02 / REASONING', title: 'The AI CEO prepares a plan', icon: '◆', focus: 'core', lead: 'SPYDR Core breaks the objective into accountable workstreams.',
      narration: 'The CEO proposes roles, dependencies, checkpoints, and reviewable artifacts. The owner can change or reject the plan before work proceeds.',
      signal: 'SPYDR Core → Strategy proposal', note: 'Illustrative planning stage', output: 'Proposed tasks · dependencies · cost estimate · risk review', events: ['Mission analyzed', 'Strategy proposed']
    },
    {
      eyebrow: '03 / GOVERNANCE', title: 'You approve the strategy', icon: '☑', focus: 'owner', lead: 'The human remains the decision-maker.',
      narration: 'The owner examines the strategy and can approve or reject it. In SPYDR’s current sandbox this approval flow is interactive; the scene shown here is simulated.',
      signal: 'SPYDR Core → Human approval → Agents', note: 'Approval-first control', output: 'Approved scope · permitted deliverables · review checkpoint', events: ['Approval requested', 'Human approved (illustrative)']
    },
    {
      eyebrow: '04 / ORCHESTRATION', title: 'Specialists receive work', icon: '⌘', focus: 'engineering', lead: 'One objective becomes parallel specialist responsibilities.',
      narration: 'Engineering defines the build, Research checks the evidence, Design maps the experience, Marketing prepares positioning, Quality evaluates, and Operations plans delivery.',
      signal: 'CEO → Six specialist roles', note: 'Delegation is illustrated, not executed', output: 'Engineering · Research · Design · Marketing · Quality · Operations', events: ['Workstreams assigned', 'Agent paths visualized']
    },
    {
      eyebrow: '05 / REVIEW', title: 'Deliverables return for review', icon: '◈', focus: 'quality', lead: 'Every workstream produces something you can inspect.',
      narration: 'The command center groups written deliverables, progress and decisions. A human can review and revise outputs before making external commitments.',
      signal: 'Specialists → SPYDR Core → Owner', note: 'Example output, not model-generated', output: 'Requirements brief · launch copy · QA checklist · delivery plan', events: ['Deliverables collected (sample)', 'Human review checkpoint']
    },
    {
      eyebrow: '06 / OUTCOME', title: 'A coordinated company workflow', icon: '✦', focus: 'all', lead: 'One workspace. Clear responsibilities. Human control.',
      narration: 'SPYDR brings goals, approvals, specialist roles, and deliverables into a single operating view. The current public release demonstrates this workflow without hosted inference.',
      signal: 'One visible command center', note: 'Future: hosted model-backed execution', output: 'Traceable task history · controlled decisions · organized results', events: ['Showcase sequence complete', 'Ready for questions']
    }
  ];
  const els = () => document.getElementById('spydr-demo');
  let index = 0, playing = false, loopId = null, autoplayId = null, started = false;
  // Presentation-only state: this illustrates an execution protocol. No messaging,
  // model inference, remote task execution, phone calls, or external actions occur.
  const missionSteps = [
    {id:'goal',role:'owner',title:'Founder submits a launch goal',kind:'work',stage:0,detail:'Goal, audience, constraints and success criteria recorded.',duration:1400},
    {id:'strategy',role:'core',title:'SPYDR CEO drafts a strategy',kind:'work',stage:1,detail:'Plan decomposed into specialist assignments and checkpoints.',duration:1900},
    {id:'approve_strategy',role:'owner',title:'Approve the CEO strategy',kind:'approval',stage:2,detail:'Human authorization required before delegating any work.'},
    {id:'research',role:'research',title:'Research validates the market',kind:'work',stage:3,detail:'Research summary and target segments prepared.',duration:1700},
    {id:'design',role:'design',title:'Design maps the product experience',kind:'work',stage:3,detail:'Experience flows and interface concepts prepared.',duration:1800},
    {id:'engineering',role:'engineering',title:'Engineering scopes the implementation',kind:'work',stage:3,detail:'Architecture and implementation milestones prepared.',duration:1900},
    {id:'marketing',role:'marketing',title:'Marketing creates launch messaging',kind:'work',stage:3,detail:'Value proposition and campaign outline prepared.',duration:1700},
    {id:'quality',role:'quality',title:'Quality checks all deliverables',kind:'work',stage:4,detail:'Risks and acceptance checks documented.',duration:1800},
    {id:'operations',role:'operations',title:'Operations compiles launch readiness',kind:'work',stage:4,detail:'Release checklist and handoff package prepared.',duration:1700},
    {id:'approve_release',role:'owner',title:'Approve the launch handoff',kind:'approval',stage:4,detail:'Human decision required before any external delivery.'},
    {id:'closeout',role:'core',title:'CEO completes the workflow',kind:'work',stage:5,detail:'Approved deliverables assembled for the owner. No content is published.',duration:1300}
  ];
  let mission = {cursor:0,status:'ready',phase:'idle',channel:'email',log:[],notifications:[],decisions:{},completed:new Set(),active:null,sequence:0};
  let missionTimer = null, selectedMissionRole = null;
  const flowTime = () => new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', second:'2-digit'});
  function pushLog(message, tone='info') {
    mission.log.unshift({id:++mission.sequence,at:flowTime(),message,tone});
    if(mission.log.length>36)mission.log.length=36;
  }
  function resetMission(quiet=false) {
    clearTimeout(missionTimer);missionTimer=null;
    mission={cursor:0,status:'ready',phase:'idle',channel:mission.channel,log:[],notifications:[],decisions:{},completed:new Set(),active:null,sequence:0};
    selectedMissionRole=null;
    if(!quiet)pushLog('Scenario reset — ready for a new presentation.');
    paintMission();
  }
  function missionFocus(){return mission.active?.role || selectedMissionRole || null;}
  function pauseMission(){if(mission.status!=='running')return;clearTimeout(missionTimer);missionTimer=null;mission.status='paused';pushLog('Presentation paused. The active task is on hold.');paintMission();}
  function resumeMission(){if(mission.status!=='paused')return;mission.status='running';pushLog('Presentation resumed.');paintMission();if(mission.phase==='working')scheduleComplete();else missionTick();}
  function startMission(){
    stopPlayback();
    if(mission.status==='paused'){resumeMission();return;}
    if(mission.status==='running'||mission.status==='awaiting')return;
    if(mission.status==='finished'||mission.status==='rejected')resetMission(true);
    mission.status='running';mission.phase='idle';
    pushLog('SPYDR CEO received the presentation mission.','success');
    paintMission();missionTick();
  }
  function scheduleComplete(){
    clearTimeout(missionTimer);
    missionTimer=setTimeout(()=>{
      if(mission.status!=='running'||mission.phase!=='working')return;
      const task=mission.active;mission.completed.add(task.id);
      pushLog(task.role.toUpperCase()+' completed: '+task.detail,'success');
      if(task.role!=='owner')pushLog('SPYDR Core collected '+task.role+' deliverable.','info');
      mission.cursor++;mission.active=null;mission.phase='idle';paintMission();
      missionTimer=setTimeout(missionTick,600);
    },mission.active?.duration || 1700);
  }
  function missionTick(){
    if(mission.status!=='running'||mission.phase!=='idle')return;
    if(mission.cursor>=missionSteps.length){mission.status='finished';mission.phase='done';pushLog('Workflow completed. All external actions remain disabled.','success');paintMission();return;}
    const task=missionSteps[mission.cursor];mission.active=task;changeStep(task.stage);selectedMissionRole=null;
    if(task.kind==='approval'){
      mission.status='awaiting';mission.phase='approval';
      const channelName={email:'Email',sms:'SMS',call:'Phone call'}[mission.channel];
      const message='Simulated '+channelName+' approval request queued for human owner.';
      mission.notifications.unshift({id:++mission.sequence,channel:mission.channel,title:task.title,at:flowTime(),status:'simulated'});
      pushLog('⏸ '+task.title+' — workflow paused for human permission.','warning');
      pushLog(message,'warning');
      toast('Human approval requested · '+channelName+' simulation');paintMission();return;
    }
    mission.phase='working';pushLog('SPYDR Core assigned task to '+(task.role==='owner'?'Human owner':task.role.toUpperCase())+': '+task.title);
    paintMission();scheduleComplete();
  }
  function decideMission(approved){
    if(mission.status!=='awaiting')return;
    const task=mission.active;mission.decisions[task.id]=approved?'approved':'rejected';
    mission.notifications[0].status=approved?'approved':'rejected';
    if(!approved){mission.status='rejected';mission.phase='blocked';pushLog('Human rejected '+task.title+'. All remaining work is blocked.','error');toast('Permission denied · workflow stopped');paintMission();return;}
    mission.completed.add(task.id);pushLog('✓ Human approved: '+task.title+'. SPYDR may continue.','success');
    mission.cursor++;mission.active=null;mission.status='running';mission.phase='idle';paintMission();
    missionTimer=setTimeout(missionTick,750);
  }
  function missionNodeStatus(task){
    if(mission.completed.has(task.id))return 'complete';
    if(mission.active?.id===task.id)return task.kind==='approval'?'approval':mission.status==='paused'?'paused':'running';
    if(mission.status==='rejected'&&mission.cursor<=missionSteps.indexOf(task))return 'blocked';
    return 'queued';
  }
  function missionMarkup(){
    const statusLabel={ready:'READY',running:'RUNNING',paused:'PAUSED',awaiting:'HUMAN APPROVAL',rejected:'BLOCKED',finished:'COMPLETED'}[mission.status];
    return `<section class="demo-operation" aria-label="Simulated live orchestration timeline">
      <div class="demo-operation-head"><div><div class="demo-kicker">SPYDR CORE / EXECUTION STREAM <span class="demo-muted">· SIMULATED</span></div><h2>Watch every task move from assignment to delivery.</h2><p>A guided example: tasks advance one by one, and SPYDR stops when human permission is required.</p></div>
      <div class="demo-operation-tools"><span id="demo-run-status" class="demo-run-state">${statusLabel}</span><button class="demo-button demo-primary" data-demo="run" id="demo-run">▶ Start mission</button><button class="demo-button demo-outline" data-demo="mission-reset">↺ Reset</button></div></div>
      <div class="demo-operation-grid"><div class="demo-task-queue"><div class="demo-pane-caption"><span>DELEGATION QUEUE</span><span id="demo-finished-count">0 / ${missionSteps.length} delivered</span></div>
        <div id="demo-task-list" class="demo-task-list" aria-live="off"></div></div>
      <div class="demo-communications"><div class="demo-pane-caption"><span>HUMAN-IN-THE-LOOP</span><span>ALERT CHANNEL · EXAMPLE</span></div>
        <div class="demo-comm-options" role="group" aria-label="Choose simulated approval notification channel">
          <button type="button" data-demo="channel" data-channel="email" aria-pressed="true">✉ Email</button>
          <button type="button" data-demo="channel" data-channel="sms" aria-pressed="false">▤ SMS</button>
          <button type="button" data-demo="channel" data-channel="call" aria-pressed="false">☎ Phone call</button>
        </div><div id="demo-permission" class="demo-permission" aria-live="polite"></div>
        <div class="demo-pane-caption demo-notification-title"><span>NOTIFICATIONS & ACTIVITY</span><button class="demo-text-button" data-demo="clear-log">Clear feed</button></div>
        <div id="demo-live-log" class="demo-live-log" aria-label="Workflow event messages" role="log" aria-live="polite"></div>
      </div></div><p class="demo-console-note">DEMO SAFEGUARD · This is a deterministic presentation simulation. Email, SMS and phone alerts are previews only; nothing is sent, charged, published or executed by an AI model.</p>
      </section>`;
  }
  function paintMission(){
    const e=els();if(!e)return;
    const list=e.querySelector('#demo-task-list');if(!list)return;
    const completed=mission.completed.size;
    const state=e.querySelector('#demo-run-status');state.textContent={ready:'READY',running:'RUNNING',paused:'PAUSED',awaiting:'APPROVAL REQUIRED',rejected:'BLOCKED',finished:'COMPLETED'}[mission.status];state.dataset.status=mission.status;
    const button=e.querySelector('#demo-run');button.textContent=mission.status==='running'?'Ⅱ Pause':mission.status==='paused'?'▶ Resume':mission.status==='finished'||mission.status==='rejected'?'↺ Replay mission':'▶ Start mission';button.disabled=mission.status==='awaiting';
    e.querySelector('#demo-finished-count').textContent=`${completed} / ${missionSteps.length} completed`;
    list.innerHTML=missionSteps.map((t,i)=>{
      const s=missionNodeStatus(t);const symbol=s==='complete'?'✓':s==='approval'?'!':s==='running'?'◌':s==='blocked'?'—':String(i+1).padStart(2,'0');
      return `<div class="demo-task-line ${s}" data-mission-role="${t.role}"><span class="demo-task-index">${symbol}</span><div class="demo-task-body"><strong>${escapeHTML(t.title)}</strong><small>${escapeHTML(t.role==='core'?'SPYDR CEO':t.role==='owner'?'Human owner':t.role.toUpperCase())}${t.kind==='approval'?' · permission gate':''}</small>${s==='running'?`<span class="demo-task-motion"><i></i></span>`:''}</div><span class="demo-task-state">${{queued:'Queued',running:'In progress',complete:'Done',approval:'Needs approval',paused:'Paused',blocked:'Blocked'}[s]}</span></div>`;
    }).join('');
    e.querySelectorAll('[data-demo="channel"]').forEach(b=>{const selected=b.dataset.channel===mission.channel;b.setAttribute('aria-pressed',String(selected));b.classList.toggle('active',selected);});
    const permission=e.querySelector('#demo-permission');
    if(mission.status==='awaiting'){
      const t=mission.active,channel={email:'Email preview',sms:'SMS preview',call:'Phone call preview'}[mission.channel];
      permission.innerHTML=`<div class="demo-approval-pending"><div class="demo-approval-eyebrow"><span class="demo-approval-pulse"></span> APPROVAL REQUEST · ${channel}</div><strong>${escapeHTML(t.title)}</strong><p>${escapeHTML(t.detail)} No agent may proceed until you decide.</p><div class="demo-approval-actions"><button class="demo-button demo-outline" data-demo="deny">Reject</button><button class="demo-button demo-primary" data-demo="approve">✓ Approve & resume</button></div></div>`;
    } else if(mission.status==='rejected') permission.innerHTML='<div class="demo-permission-idle"><strong>Permission rejected — workflow blocked</strong><p>No new agent tasks will run. Restart the scenario to revise the decision.</p></div>';
    else if(mission.status==='finished') permission.innerHTML='<div class="demo-permission-idle"><strong>All human checkpoints approved ✓</strong><p>Work is complete in this simulation. No external delivery was performed.</p></div>';
    else permission.innerHTML='<div class="demo-permission-idle"><strong>Approval center is standing by</strong><p>When a high-impact decision appears, SPYDR pauses and prepares a simulated '+({email:'email',sms:'text message',call:'phone call'}[mission.channel])+' notification. You approve or reject directly here.</p></div>';
    const log=e.querySelector('#demo-live-log');log.innerHTML=mission.log.length?mission.log.map(entry=>`<div class="demo-log-row ${entry.tone}"><span>${entry.at}</span><p>${escapeHTML(entry.message)}</p></div>`).join(''):'<div class="demo-log-empty">Start the mission to see real-time assignment, progress, completion and permission events.</div>';
    updateHighlights();
  }

  let camera = { yaw: -0.47, pitch: -0.55, zoom: 1 };
  let hover = null, focused = null, pointer = null, canvas = null, ctx = null, box = {w:1,h:1}, clock = 0;
  let mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : {matches:false};
  const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icons = {owner:'◌',core:'✳'};
  const nodeMap = [
    {id:'owner', label:'Human owner', subtitle:'Decision authority', color:'#ffffff',x:0,y:2.35,z:-0.32,symbol:'◉'},
    {id:'core',label:'SPYDR Core',subtitle:'AI CEO • orchestration',color:'#70efe3',x:0,y:0,z:0,symbol:'✳'},
    ...roles
  ];
  const agent = id => nodeMap.find(n=>n.id===id);
  const currentFocus = () => focused || missionFocus() || steps[index].focus;
  function render() {
    return `<div id="spydr-demo" class="showcase" aria-label="SPYDR interactive demo">
    <div class="demo-hero"><div class="demo-overline">FALVORN AI / PRODUCT SHOWCASE <span>INTERACTIVE PRESENTATION</span></div>
    <div class="demo-hero-row"><div><h1>See your AI company <em>come alive.</em></h1><p>Explore the architecture, follow a mission from goal to review, and show investors how SPYDR coordinates a virtual workforce.</p></div>
    <div class="demo-hero-actions"><button class="demo-button demo-outline" data-demo="share" aria-label="Copy a link to the demo">↗ Share demo</button><button class="demo-button demo-primary" data-demo="present">▣ Present full screen</button></div></div></div>
    <div class="demo-disclosure" role="note"><span class="demo-orbit-indicator"></span><strong>CONCEPT WALKTHROUGH</strong><span>Animated workflows are simulated. This public release does not run live AI agents or connect to an AI provider.</span></div>
    <div class="demo-layout"><section class="demo-viewport" aria-label="Interactive three dimensional agent architecture">
       <div class="demo-viewport-top"><div><strong>SPYDR WEB <span class="demo-dim">/ ARCHITECTURE</span></strong><small>Perspective 3D · drag to orbit · scroll to zoom</small></div><div class="demo-viewport-controls"><button data-demo="rotate" aria-label="Toggle model rotation" title="Toggle model rotation">↻ <span id="demo-rotate-label">Auto orbit</span></button><button data-demo="reset-camera" title="Reset camera" aria-label="Reset 3D camera">⌖</button></div></div>
       <div class="demo-canvas-wrap"><canvas id="demo-canvas" role="img" aria-label="Interactive 3D diagram. One central SPYDR CEO node connects to Engineering, Research, Marketing, Design, Quality, and Operations. A human owner sits above the CEO as the approval authority."></canvas><div class="demo-graph-label"><span>●</span> SYSTEM ARCHITECTURE <span class="demo-graph-live">CONCEPT</span></div><div class="demo-graph-axis">X · Y · Z</div></div>
       <div class="demo-agent-legend" role="group" aria-label="Select a role to highlight">${nodeMap.map(n=>`<button type="button" data-demo="focus" data-id="${n.id}" class="demo-agent-chip" title="${escapeHTML(n.subtitle)}"><i></i>${escapeHTML(n.label)}</button>`).join('')}</div>
    </section>
    <section class="demo-walkthrough" aria-label="Guided product walkthrough"><div class="demo-walk-head"><div class="demo-kicker">LIVE EXPLAINER <span class="demo-muted">/ SIMULATED</span></div><span class="demo-step-counter" id="demo-counter">01 / 06</span></div>
      <div id="demo-step" aria-live="polite"></div>
      <div class="demo-walk-footer"><div class="demo-progress" id="demo-progress" role="progressbar" aria-valuemin="1" aria-valuemax="6" aria-valuenow="1" aria-label="Walkthrough step"><span></span></div><div class="demo-step-controls"><button class="demo-button demo-outline" data-demo="previous" id="demo-prev">← Back</button><button class="demo-button demo-outline" data-demo="play" id="demo-play">▶ Autoplay</button><button class="demo-button demo-primary" data-demo="next" id="demo-next">Next step →</button></div><p class="demo-shortcut">Tip: use ← → arrow keys to navigate during presentations.</p></div>
    </section></div>
    ${missionMarkup()}
    <section class="demo-storyline" aria-label="Six steps of the SPYDR workflow"><div class="demo-storyline-head"><span>THE MISSION JOURNEY</span><span>CLICK ANY STEP TO EXPLORE</span></div><div class="demo-storyline-track">${steps.map((s,i)=>`<button class="demo-timeline-step" data-demo="step" data-index="${i}" aria-label="Step ${i+1}: ${escapeHTML(s.title)}"><span class="demo-timeline-num">${String(i+1).padStart(2,'0')}</span><span class="demo-timeline-title">${escapeHTML(s.title)}</span></button>`).join('')}</div></section>
    <section class="demo-bottom"><div class="demo-bottom-head"><div><div class="demo-kicker">FROM VISION TO WORKFLOW</div><h2>Built to explain. Designed to earn trust.</h2></div><p>Show the architecture and a realistic decision flow without pretending simulated actions are production integrations.</p></div><div class="demo-benefits"><article><span>01</span><h3>Central coordination</h3><p>One AI CEO organizes goals and assignments across a specialist network.</p></article><article><span>02</span><h3>Human-first governance</h3><p>Approval checkpoints keep consequential decisions with people.</p></article><article><span>03</span><h3>Visible accountability</h3><p>Scoped tasks, reviewable outputs, and a clear workflow for every role.</p></article></div><div class="demo-capability"><div><strong>Available in public sandbox</strong><p>Goals · manually authored plans · approvals · manual deliverables · browser-local history</p></div><div><strong>Planned for hosted release</strong><p>Real model-backed orchestration · secure user accounts · cloud persistence · managed integrations</p></div></div></section>
    </div>`;
  }
  function stepContent(){const s=steps[index];return `<div class="demo-scenario"><span>EXAMPLE MISSION</span><strong>Launch an AI product concept in 14 days</strong></div><div class="demo-step-mark"><span class="demo-step-orb">${s.icon}</span><span>${s.eyebrow}</span></div><h2>${s.title}</h2><p class="demo-step-lead">${s.lead}</p><p class="demo-step-desc">${s.narration}</p><div class="demo-signal"><span>WORKFLOW SIGNAL</span><strong>${s.signal}</strong><small>${s.note}</small></div><div class="demo-deliverable"><span>EXAMPLE ARTIFACT</span><p>${s.output}</p></div><div class="demo-events"><span>STORYBOARD EVENTS</span>${s.events.map(e=>`<div><i></i>${e}</div>`).join('')}</div>`;}
  function updateStep(){const el=els();if(!el)return;el.querySelector('#demo-step').innerHTML=stepContent();el.querySelector('#demo-counter').textContent=`${String(index+1).padStart(2,'0')} / 06`;const progress=el.querySelector('#demo-progress');progress.setAttribute('aria-valuenow',String(index+1));progress.firstElementChild.style.width=((index+1)/steps.length*100)+'%';el.querySelector('#demo-prev').disabled=index===0;el.querySelector('#demo-next').textContent=index===steps.length-1?'↺ Replay':'Next step →';el.querySelector('#demo-play').textContent=playing?'Ⅱ Pause':'▶ Autoplay';el.querySelectorAll('[data-demo="step"]').forEach((n,i)=>{n.classList.toggle('selected',i===index);n.setAttribute('aria-current',i===index?'step':'false');});updateHighlights();}
  function updateHighlights(){const f=currentFocus();const el=els();if(!el)return;el.querySelectorAll('[data-demo="focus"]').forEach(e=>{e.classList.toggle('focused',e.dataset.id===f);e.setAttribute('aria-pressed',e.dataset.id===f?'true':'false');});}
  function changeStep(next){index=Math.max(0,Math.min(steps.length-1,next));focused=null;updateStep();}
  function stopPlayback(){playing=false;clearInterval(autoplayId);autoplayId=null;updateStep();}
  function startPlayback(){playing=true;clearInterval(autoplayId);if(index===steps.length-1)index=0;updateStep();autoplayId=setInterval(()=>{if(!els() || !document.visibilityState || document.visibilityState==='hidden') return; if(index===steps.length-1){stopPlayback();return;}changeStep(index+1);},5600);}
  function project(node){let x=node.x, y=node.y, z=node.z;
    const cy=Math.cos(camera.yaw),sy=Math.sin(camera.yaw),cp=Math.cos(camera.pitch),sp=Math.sin(camera.pitch);
    const x2=x*cy-z*sy,z2=x*sy+z*cy,y2=y*cp-z2*sp,depth=y*sp+z2*cp;
    const scale=Math.min(590,Math.max(410,box.w)) *camera.zoom/(8.7+depth);
    return {x:box.w/2+x2*scale,y:box.h/2-y2*scale+6,scale,depth};
  }
  function line(a,b,width,color,opacity=1){ctx.lineWidth=width;ctx.strokeStyle=color;ctx.globalAlpha=opacity;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.globalAlpha=1;}
  function ring(x,y,r,color,opacity){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.strokeStyle=color;ctx.lineWidth=1;ctx.globalAlpha=opacity;ctx.stroke();ctx.globalAlpha=1;}
  function draw(){if(!ctx||!canvas)return;const w=box.w,h=box.h;ctx.clearRect(0,0,w,h);
    const halo=ctx.createRadialGradient(w/2,h/2,10,w/2,h/2,Math.max(w,h)*.57);halo.addColorStop(0,'rgba(12,116,136,.15)');halo.addColorStop(.6,'rgba(8,38,59,.06)');halo.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=halo;ctx.fillRect(0,0,w,h);
    const core=project(agent('core'));const focus=currentFocus();
    for(let i=0;i<6;i++){const r=(90+i*40)*camera.zoom;ring(core.x,core.y,r,'#376f8e',i===0?.25:.075);}
    const nodes=nodeMap.map(n=>({...n,...project(n)}));const coreN=nodes.find(n=>n.id==='core');
    const connections=nodes.filter(n=>n.id!=='core').map(n=>({start:coreN,end:n}));
    connections.sort((a,b)=>b.end.depth-a.end.depth);
    for (const c of connections){const important=focus==='all'||focus==='core'||focus===c.end.id||focus==='owner'&&c.end.id==='owner';const alpha=important?.68:.19;
      const actionPath=mission.active&&c.end.id===mission.active.role;
      line(c.start,c.end,actionPath?3.7:important?2:1,actionPath?'#77eee1':c.end.id==='owner'?'#eceaff':'#5ca9ba',actionPath?.94:alpha);
      const t=((clock/2200+(Math.abs(c.end.x*7+c.end.y*2)/500))%1);const x=c.start.x+(c.end.x-c.start.x)*t,y=c.start.y+(c.end.y-c.start.y)*t;
      ctx.beginPath();ctx.arc(x,y,actionPath?6:important?3.7:2.2,0,2*Math.PI);ctx.fillStyle=actionPath?'#a9fff7':c.end.color;ctx.globalAlpha=actionPath?1:important?.87:.28;ctx.fill();ctx.globalAlpha=1;
    }
    nodes.sort((a,b)=>b.depth-a.depth);
    for(const n of nodes){const selected=focus==='all'||focus===n.id||focus==='core'&&n.id==='core';const isCore=n.id==='core',isOwner=n.id==='owner';const radius=(isCore?41:isOwner?26:26)*(n.scale/47)*.86;
      ctx.save();const glow=ctx.createRadialGradient(n.x,n.y,3,n.x,n.y,radius*2.5);glow.addColorStop(0,n.color+'33');glow.addColorStop(1,n.color+'00');ctx.fillStyle=glow;ctx.beginPath();ctx.arc(n.x,n.y,radius*2.5,0,Math.PI*2);ctx.fill();
      ctx.shadowColor=n.color;ctx.shadowBlur=selected?23:7;ctx.beginPath();ctx.arc(n.x,n.y,radius,0,Math.PI*2);ctx.fillStyle=isCore?'#0c3440':'#112639';ctx.strokeStyle=n.color;ctx.lineWidth=selected?2.8:1.5;ctx.fill();ctx.stroke();ctx.shadowBlur=0;
      ctx.fillStyle='#f2fbff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=(isCore?'700 ':'600 ')+Math.max(11,Math.min(22,radius*.85))+'px system-ui';ctx.fillText(n.symbol,n.x,n.y+1);
      let fontSize=Math.min(13,Math.max(10,box.w/60));ctx.font='600 '+fontSize+'px system-ui';ctx.fillStyle=selected?'#f2fcff':'#a4bacd';ctx.fillText(n.label,n.x,n.y+radius+14);
      if(isCore){ctx.font='500 10px system-ui';ctx.fillStyle='#7de4dd';ctx.fillText('AI CEO',n.x,n.y+radius+28);}
      ctx.restore();
    }
  }
  function frame(time){if(!els()||!document.contains(canvas)){unmount();return;}clock=time;if(!mq.matches&&started&&!pointer&&window.document.visibilityState!=='hidden'){camera.yaw+=.00032;}draw();loopId=requestAnimationFrame(frame);}
  function resize(){if(!canvas)return;const rect=canvas.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);box={w:Math.max(1,rect.width),h:Math.max(1,rect.height)};canvas.width=Math.round(box.w*dpr);canvas.height=Math.round(box.h*dpr);ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);draw();}
  function onPointerDown(e){if(e.button!==0)return;pointer={x:e.clientX,y:e.clientY,yaw:camera.yaw,pitch:camera.pitch};canvas.setPointerCapture?.(e.pointerId);canvas.style.cursor='grabbing';}
  function onPointerMove(e){if(!pointer){return;}camera.yaw=pointer.yaw+(e.clientX-pointer.x)*.008;camera.pitch=Math.max(-1,Math.min(1,pointer.pitch+(e.clientY-pointer.y)*.006));}
  function onPointerUp(){pointer=null;if(canvas)canvas.style.cursor='grab';}
  function onWheel(e){e.preventDefault();camera.zoom=Math.max(.65,Math.min(1.75,camera.zoom*(e.deltaY>0?.93:1.07)));}
  let observer=null;
  function onKeyDown(e){if(!els()||e.target.closest('input,textarea,select,[contenteditable="true"]'))return;if(e.key==='ArrowRight'){e.preventDefault();changeStep(Math.min(index+1,steps.length-1));}if(e.key==='ArrowLeft'){e.preventDefault();changeStep(index-1);}if(e.key==='Escape'&&document.fullscreenElement){document.exitFullscreen().catch(()=>{});}}
  function share(){const u=new URL(location.href);u.searchParams.set('view','demo');u.hash='';navigator.clipboard?.writeText(u.toString()).then(()=>toast('Demo link copied'),()=>toast('Copy this URL: '+u.toString()));}
  function toast(msg){const t=els()?.querySelector('.demo-feedback');if(!t){const x=document.createElement('div');x.className='demo-feedback';x.setAttribute('role','status');els()?.appendChild(x);}const el=els()?.querySelector('.demo-feedback');if(el){el.textContent=msg;clearTimeout(el._timer);el._timer=setTimeout(()=>el.remove(),4000);}}
  function onClick(e){const b=e.target.closest('[data-demo]');if(!b||!els()?.contains(b))return;const a=b.dataset.demo;
    if(a==='run'){mission.status==='running'?pauseMission():startMission();}
    if(a==='mission-reset'){resetMission();}
    if(a==='approve'){decideMission(true);}
    if(a==='deny'){decideMission(false);}
    if(a==='channel'){mission.channel=b.dataset.channel;pushLog('Selected '+{email:'email',sms:'SMS',call:'phone call'}[mission.channel]+' for future simulated approval notifications.');paintMission();}
    if(a==='clear-log'){mission.log=[];paintMission();}
    if(a==='step'){stopPlayback();changeStep(Number(b.dataset.index));}
    if(a==='previous'){stopPlayback();changeStep(index-1);}
    if(a==='next'){stopPlayback();changeStep(index===steps.length-1?0:index+1);}
    if(a==='play'){playing?stopPlayback():startPlayback();}
    if(a==='rotate'){started=!started;els().querySelector('#demo-rotate-label').textContent=started?'Pause orbit':'Auto orbit';}
    if(a==='reset-camera'){camera={yaw:-.47,pitch:-.55,zoom:1};focused=null;updateHighlights();}
    if(a==='focus'){focused=focused===b.dataset.id?null:b.dataset.id;updateHighlights();}
    if(a==='share')share();
    if(a==='present'){const target=els();if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>toast('Could not exit fullscreen'));}else if(target.requestFullscreen){target.requestFullscreen().catch(()=>toast('Use your browser fullscreen shortcut (F11)'));}else toast('Use your browser fullscreen shortcut (F11)');}
  }
  function mount(){const e=els();if(!e)return;unmount();canvas=e.querySelector('#demo-canvas');ctx=canvas.getContext('2d');index=0;focused=null;playing=false;started=!mq.matches;const orbitLabel=e.querySelector('#demo-rotate-label');orbitLabel.textContent=started?'Pause orbit':'Auto orbit';
    e.addEventListener('click',onClick);canvas.addEventListener('pointerdown',onPointerDown);canvas.addEventListener('pointermove',onPointerMove);canvas.addEventListener('pointerup',onPointerUp);canvas.addEventListener('pointercancel',onPointerUp);canvas.addEventListener('wheel',onWheel,{passive:false});document.addEventListener('keydown',onKeyDown);
    if(window.ResizeObserver){observer=new ResizeObserver(resize);observer.observe(canvas);}window.addEventListener('resize',resize);resize();updateStep();paintMission();loopId=requestAnimationFrame(frame);}
  function unmount(){clearTimeout(missionTimer);missionTimer=null;if(mission.status==='running')mission.status='paused';clearInterval(autoplayId);autoplayId=null;playing=false;if(loopId!==null)cancelAnimationFrame(loopId);loopId=null;if(observer)observer.disconnect();observer=null;window.removeEventListener('resize',resize);document.removeEventListener('keydown',onKeyDown);if(canvas){canvas.removeEventListener('pointerdown',onPointerDown);canvas.removeEventListener('pointermove',onPointerMove);canvas.removeEventListener('pointerup',onPointerUp);canvas.removeEventListener('pointercancel',onPointerUp);canvas.removeEventListener('wheel',onWheel);canvas=null;ctx=null;}}
  window.SPYDRDemo={render,mount,unmount,stepsCount:steps.length,
    missionStepsCount:missionSteps.length,
    getMissionSnapshot:()=>({cursor:mission.cursor,status:mission.status,completed:[...mission.completed],log:mission.log.map(x=>x.message),channel:mission.channel,approvals:{...mission.decisions}})
  };
})();