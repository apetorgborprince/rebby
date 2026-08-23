const APP = {
  name: 'Rebecca Science LMS',
  code: 'DEMO-2026',
  courses: [
    {id:'SCI101',title:'Integrated Science Active-Mastery Cycle',subject:'Integrated Science',level:'Form Two',duration:'6-week programme',status:'Published',description:'Application-focused science learning through diagnosis, modelling, practical inquiry, formative assessment and independent transfer.',progress:62,students:96},
    {id:'SCI102',title:'Scientific Measurement & Reasoning',subject:'Integrated Science',level:'Form Two',duration:'2 weeks',status:'Published',description:'Build measurement, evidence interpretation and scientific explanation skills.',progress:35,students:74},
    {id:'SCI103',title:'Practical Investigation Skills',subject:'Integrated Science',level:'Form Two',duration:'3 weeks',status:'Draft',description:'Observe, predict, measure, record, analyse and conclude using low-cost practical activities.',progress:0,students:0}
  ],
  screens: [
    {id:'SC01',type:'Orientation',title:'Welcome to the Active-Mastery Cycle',body:`<p class="muted">Microlearning Unit • 8–10 minutes • Interactive scenario</p><p>This activity focuses on a key challenge identified in the instructional analysis: knowing a definition is not always enough. You will practise moving from <b>recall</b> to <b>application, evidence and explanation</b>.</p><div class="card soft"><b>Course focus:</b> Use scientific knowledge in unfamiliar situations, interpret evidence and justify conclusions.</div>`},
    {id:'SC02',type:'Orientation',title:'What you will be able to do',body:`<p>By the end of this activity, you will be able to <b>apply scientific knowledge to an unfamiliar task, interpret evidence and justify your answer</b> rather than relying on recall alone.</p><div class="step-list"><div class="step"><b>1</b><span>Identify the relevant scientific concept.</span></div><div class="step"><b>2</b><span>Interpret the evidence, graph, diagram or experiment.</span></div><div class="step"><b>3</b><span>Explain why your conclusion is supported.</span></div></div>`},
    {id:'SC03',type:'Activation',title:'Quick Check',body:`<p><b>True or False:</b> If I can remember a science definition, I can always answer an unfamiliar question on that concept.</p><div class="option-grid"><button class="option" data-poll="true">TRUE</button><button class="option" data-poll="false">FALSE</button></div><div id="pollFeedback"></div>`},
    {id:'SC04',type:'Content',title:'Why science application matters',body:`<div class="scenario"><b>Think beyond recall.</b><br>The instructional analysis found stronger performance on recall than on unfamiliar problems. Desired performance includes application, evidence interpretation, analysis and justification.</div><div class="step-list"><div class="step"><b>1</b><span><strong>Remember:</strong> retrieve what you know.</span></div><div class="step"><b>2</b><span><strong>Apply:</strong> use the concept in a new situation.</span></div><div class="step"><b>3</b><span><strong>Analyse:</strong> examine evidence and relationships.</span></div><div class="step"><b>4</b><span><strong>Justify:</strong> explain why your conclusion is supported.</span></div></div><p class="muted">Offline-first resource: this lesson does not require continuous internet access.</p>`},
    {id:'SC05',type:'Diagnostic',title:'Build the Foundation',body:`<p>Before tackling an unfamiliar application task, check the foundation.</p><div class="card"><p><b>1.</b> Which unit is appropriate for measuring the length of a classroom?</p><div class="option-grid"><button class="option diag" data-q="1" data-a="A">A. kilogram</button><button class="option diag" data-q="1" data-a="B">B. metre</button><button class="option diag" data-q="1" data-a="C">C. second</button></div></div><div id="diag2" class="hidden card"><p><b>2.</b> Which statement is best supported by evidence?</p><div class="option-grid"><button class="option diag" data-q="2" data-a="A">A. The result is true because I remember it.</button><button class="option diag" data-q="2" data-a="B">B. The data show the measured value increased.</button><button class="option diag" data-q="2" data-a="C">C. Everyone knows the result.</button></div></div><div id="diag3" class="hidden card"><p><b>3.</b> Which is an explanation rather than a definition?</p><div class="option-grid"><button class="option diag" data-q="3" data-a="A">A. Evaporation is the change from liquid to gas.</button><button class="option diag" data-q="3" data-a="B">B. Evaporation occurs because particles gain enough energy to escape the liquid.</button><button class="option diag" data-q="3" data-a="C">C. Evaporation is a process.</button></div></div><div id="diagResult"></div>`},
    {id:'SC06',type:'Interactive',title:'The Active-Mastery Cycle',body:`<p>The recommended six-week intervention uses a repeatable learning architecture.</p><div class="step-list"><div class="step"><b>1</b><span><strong>Diagnose:</strong> identify prerequisite misconceptions.</span></div><div class="step"><b>2</b><span><strong>Model:</strong> watch scientific reasoning and procedures.</span></div><div class="step"><b>3</b><span><strong>Practise:</strong> solve problems with guidance and questioning.</span></div><div class="step"><b>4</b><span><strong>Investigate:</strong> observe, measure, predict, test, record and conclude.</span></div><div class="step"><b>5</b><span><strong>Check:</strong> complete a formative checkpoint and receive feedback.</span></div><div class="step"><b>6</b><span><strong>Transfer:</strong> complete an individual application task.</span></div></div><p><b>Key routine:</b> Explanation → Guided Application → Independent Transfer.</p>`},
    {id:'SC07',type:'Scenario',title:'The Unfamiliar Science Task',body:`<div class="scenario"><b>Scenario:</b> Your teacher shows a graph from an investigation. The graph is different from the examples in your notes. You notice that one variable rises while another changes unevenly. You must give an answer and explain the evidence supporting it.</div><p><b>What is the strongest response?</b></p><div class="option-grid"><button class="option branch" data-choice="A"><b>A.</b> Recall the definition from my notes and choose the answer that sounds familiar.</button><button class="option branch" data-choice="B"><b>B.</b> Discuss the graph with my group and use the group's answer without making my own evidence-based response.</button><button class="option branch" data-choice="C"><b>C.</b> Identify the relevant concept, examine the graph, explain the evidence and make my own justified conclusion.</button></div>`},
    {id:'SC08A',type:'Consequence',title:'Not Yet — Recall Only',body:`<div class="feedback bad"><b>A definition can be useful, but recall alone is not enough.</b><br><br>You have not yet demonstrated that you can apply the concept to unfamiliar evidence or explain why your answer is correct.</div><p>Try again and focus on what the evidence is showing you.</p>`},
    {id:'SC08B',type:'Consequence',title:'Good Start — But Incomplete',body:`<div class="feedback info"><b>Discussion can support learning, but the final performance is individual.</b><br><br>Group activity should not hide individual weaknesses. You still need to demonstrate your own reasoning and answer.</div><p>Try again and choose the response that includes individual evidence-based reasoning.</p>`},
    {id:'SC08C',type:'Consequence',title:'Strong Response',body:`<div class="feedback good"><b>Exactly.</b><br><br>You identified the task, used relevant scientific knowledge, considered evidence and prepared an independent explanation.</div><div class="step-list"><div class="step"><b>1</b><span>Concept</span></div><div class="step"><b>2</b><span>Evidence</span></div><div class="step"><b>3</b><span>Explanation</span></div></div>`},
    {id:'SC09',type:'Debrief',title:'Debrief — Why the response works',body:`<div class="step-list"><div class="step"><b>1</b><span><strong>Use relevant scientific knowledge.</strong> Start with what you know, but do not stop there.</span></div><div class="step"><b>2</b><span><strong>Interpret the evidence.</strong> Read the graph, diagram, table or experimental information carefully.</span></div><div class="step"><b>3</b><span><strong>Explain and justify.</strong> State why the evidence supports your conclusion.</span></div><div class="step"><b>4</b><span><strong>Check and improve.</strong> Use feedback, correct errors and retry.</span></div></div>`},
    {id:'SC10',type:'Assessment',title:'Knowledge Check',body:`<p>Answer all three questions. Mastery target: <b>70% or higher</b>.</p><div id="quiz"></div><div id="quizFeedback"></div>`},
    {id:'SC11',type:'Reflection',title:'Make It Yours',body:`<p>Think of one Integrated Science question that you found difficult because it was unfamiliar.</p><label class="small"><b>What did you do first?</b></label><textarea id="reflection1" placeholder="Write a short reflection..."></textarea><label class="small"><b>What will you do differently next time?</b></label><textarea id="reflection2" placeholder="Write a short action you will take..."></textarea>`},
    {id:'SC12',type:'Summary',title:'Three Key Takeaways',body:`<div class="step-list"><div class="step"><b>1</b><span><strong>Recall is a starting point, not the finish.</strong></span></div><div class="step"><b>2</b><span><strong>Apply concepts to evidence, unfamiliar situations and practical information.</strong></span></div><div class="step"><b>3</b><span><strong>Explain, receive feedback, correct errors and retry before independent transfer.</strong></span></div></div>`},
    {id:'SC13',type:'Completion',title:'Ready to Transfer',body:`<div class="card soft"><h3>Before your next science task, ask:</h3><ul><li>What is the question asking?</li><li>Which concept is relevant?</li><li>What evidence is provided?</li><li>Can I explain why my answer is correct?</li><li>What will I change after feedback?</li></ul></div><p>Use this routine in your next Integrated Science lesson.</p><div class="feedback good"><b>Module complete.</b> Your progress has been saved on this device.</div>`}
  ]
};

const SUPABASE_CONFIG = window.REBECCA_SUPABASE_CONFIG || {};
const SUPABASE_READY =
  !!window.supabase &&
  !!SUPABASE_CONFIG.url &&
  !!SUPABASE_CONFIG.publishableKey &&
  !SUPABASE_CONFIG.publishableKey.includes("PASTE_YOUR");
const SB = SUPABASE_READY
  ? window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.publishableKey)
  : null;
let SUPABASE_USER = null;
let SB_ADMINLESS_AUTH = null;
if (SUPABASE_READY) {
  SB_ADMINLESS_AUTH = window.supabase.createClient(
    SUPABASE_CONFIG.url,
    SUPABASE_CONFIG.publishableKey,
    { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }
  );
}



async function dbCourses(){
  if(!SUPABASE_READY||!SB)return [];
  const {data,error}=await SB.from('courses').select('*').order('created_at',{ascending:true});
  if(error){console.error(error);return []}
  return data||[];
}
async function dbEnrollmentsForLearner(){
  if(!SUPABASE_READY||!SB||!SUPABASE_USER)return [];
  const {data,error}=await SB.from('enrollments').select('*').eq('learner_id',SUPABASE_USER.id);
  if(error){console.error(error);return []}
  return data||[];
}
async function dbAttemptHistory(){
  if(!SUPABASE_READY||!SB)return [];
  const {data,error}=await SB.from('assessment_attempts').select('*').order('attempted_at',{ascending:false});
  if(error){console.error(error);return []}
  return data||[];
}
async function dbModules(courseId){
  if(!SUPABASE_READY||!SB)return [];
  const {data,error}=await SB.from('modules').select('*').eq('course_id',courseId).order('position',{ascending:true});
  if(error){console.error(error);return []}
  return data||[];
}

const quizQuestions=[
 {q:'Which response best demonstrates application rather than recall?',opts:['Repeat the definition exactly.','Use the relevant concept to interpret the new evidence and justify the conclusion.','Choose the answer that looks like a previous exercise.'],a:1},
 {q:'When interpreting an experimental result, what should support your conclusion?',opts:['The evidence in the data or observation.','What another learner said.','Only the definition from the textbook.'],a:0},
 {q:'What should happen after formative feedback?',opts:['Ignore the feedback and move on.','Correct the error and retry a similar task.','Wait until the final examination.'],a:1}
];

let db=JSON.parse(localStorage.getItem('rebeccaLMS_v2'))||{
 users:[
  {id:'u1',name:'Rebecca Ayitey',email:'rebecca@school.edu',role:'teacher',class:'Form Two',status:'Active'},
  {id:'u2',name:'Kwame Mensah',email:'kwame@school.edu',role:'learner',class:'Form Two A',status:'Active'},
  {id:'u3',name:'Ama Doe',email:'ama@school.edu',role:'learner',class:'Form Two B',status:'Active'},
  {id:'u4',name:'System Administrator',email:'admin@school.edu',role:'admin',class:'All',status:'Active'}
 ],
 enrollments:[{userId:'u2',courseId:'SCI101',progress:78,score:83,status:'In Progress'},{userId:'u3',courseId:'SCI101',progress:46,score:67,status:'In Progress'}],
 currentUser:null,
 screen:0,completed:[],score:null,reflection1:'',reflection2:'',activity:[],lastUpdated:null
};
function save(){db.lastUpdated=new Date().toISOString();localStorage.setItem('rebeccaLMS_v2',JSON.stringify(db));}
function current(){return db.users.find(u=>u.id===db.currentUser)}
function esc(s){return String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));}
function initials(n){return (n||'Learner').split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase()}
function roleLabel(r){return r[0].toUpperCase()+r.slice(1)}
function activeEnrollments(){return db.enrollments.filter(e=>e.userId===db.currentUser)}
function appShell(){return `<header class="topbar"><div class="brand"><div class="logo">R</div><div>${APP.name}</div></div><div class="top-actions"><span class="small">${esc(current()?.name)} · ${roleLabel(current()?.role||'learner')}</span><div class="avatar">${initials(current()?.name)}</div></div></header><div class="layout"><aside class="sidebar"><div class="side-title">Workspace</div>${nav('▦ Dashboard','dashboard',true)}${current()?.role==='admin'?nav('⚙ Administration','admin'):''}${current()?.role==='teacher'||current()?.role==='admin'?nav('👩‍🏫 Teacher Center','teacher'):''}${nav('▶ My Courses','courses')}${nav('✓ My Progress','progress')}<div class="side-title">Resources</div>${nav('↓ Job Aid','jobaid')}${nav('ⓘ Course Info','about')}<div class="side-title">Account</div>${nav('↪ Sign out','logout')}</aside><main class="main" id="main"></main></div>`}
function nav(label,fn,active=false){return `<button class="navbtn ${active?'active':''}" onclick="${fn}()">${label}</button>`}
function render(){const app=document.getElementById('app'); if(!db.currentUser){app.innerHTML=loginView();return}app.innerHTML=appShell();dashboard()}
function loginView(){
 return `<div class="login"><div class="login-card">
   <div class="brand"><div class="logo">R</div><div>${APP.name}</div></div>
   <h1>Sign in</h1>
   <p class="muted">Integrated Science Active-Mastery Cycle</p>
   <div class="form-row"><label>Email</label><input id="loginEmail" type="email" placeholder="your@email.com"></div>
   <div class="form-row"><label>Password</label><input id="loginPassword" type="password" placeholder="Your password"></div>
   <button class="btn btn-primary" style="width:100%;margin-top:8px" onclick="login()">Sign in</button>
   <p id="loginMessage" class="small muted" style="margin-top:16px">
     ${SUPABASE_READY ? 'Secure Supabase authentication is enabled.' : 'Add your Supabase publishable key to config.js before using database login.'}
   </p>
 </div></div>`;
}
async function login(){
 const email=(document.getElementById("loginEmail").value||"").trim().toLowerCase();
 const password=document.getElementById("loginPassword").value||"";
 const msg=document.getElementById("loginMessage");
 if(!email||!password){msg.textContent="Enter your email and password.";return}
 if(!SUPABASE_READY){msg.textContent="Supabase is not configured yet. Put the publishable key in config.js.";return}
 msg.textContent="Signing in...";
 const {data,error}=await SB.auth.signInWithPassword({email,password});
 if(error){msg.textContent=error.message;return}
 SUPABASE_USER=data.user;
 await hydrateSupabaseUser();
}
async function hydrateSupabaseUser(){
 if(!SUPABASE_USER)return;
 const {data:profile,error:pError}=await SB.from('profiles').select('*').eq('id',SUPABASE_USER.id).single();
 if(pError){alert("Signed in, but the LMS profile could not be loaded: "+pError.message);return}
 const u={
   id:profile.id,
   name:profile.full_name||SUPABASE_USER.email,
   email:profile.email||SUPABASE_USER.email,
   role:profile.role||'learner',
   class:profile.class_name||'',
   status:profile.status||'Active'
 };
 const existing=db.users.findIndex(x=>x.id===u.id);
 if(existing>=0)db.users[existing]=u; else db.users.push(u);
 db.currentUser=u.id;
 db.completed=[];
 db.score=null;
 db.screen=0;
 const {data:enrollments}=await SB.from('enrollments').select('*').eq('learner_id',u.id);
 if(Array.isArray(enrollments)){
   db.enrollments=db.enrollments.filter(e=>e.userId!==u.id);
   enrollments.forEach(e=>db.enrollments.push({
     userId:e.learner_id,courseId:e.course_id,progress:Number(e.progress)||0,
     score:Number(e.score)||0,status:e.status
   }));
 }
 save();
 render();
}
async function logout(){
 if(SUPABASE_READY) await SB.auth.signOut();
 SUPABASE_USER=null;
 db.currentUser=null;
 save();
 render();
}
function dashboard(){const u=current();const isAdmin=u.role==='admin';const isTeacher=u.role==='teacher';const main=document.getElementById('main');const en=activeEnrollments();const progress=en.length?Math.round(en.reduce((a,b)=>a+b.progress,0)/en.length):0;main.innerHTML=`<section class="hero"><span class="pill">${roleLabel(u.role).toUpperCase()} PORTAL</span><h1>Welcome, ${esc(u.name.split(' ')[0])}</h1><p>Manage learning, monitor progress and use the Integrated Science Active-Mastery Cycle to move learners from recall to application.</p><div class="actions"><button class="btn btn-primary" onclick="startCourse()">${en.length?'Continue course':'Open course'}</button>${isAdmin||isTeacher?'<button class="btn btn-secondary" onclick="teacher()">Open analytics</button>':''}</div></section><div class="grid grid-4" style="margin-top:20px"><div class="card"><div class="muted small">My courses</div><div class="stat">${en.length||1}</div></div><div class="card"><div class="muted small">Average progress</div><div class="stat">${isAdmin?avgProgress()+'%':progress+'%'}</div></div><div class="card"><div class="muted small">Assessment</div><div class="stat">${isAdmin?avgScore()+'%':(db.score===null?'—':db.score+'%')}</div></div><div class="card"><div class="muted small">Active learners</div><div class="stat">${db.users.filter(x=>x.role==='learner'&&x.status==='Active').length}</div></div></div><div class="grid grid-2" style="margin-top:20px"><div class="card"><div class="kpi"><h2>Featured course</h2><span class="badge">Published</span></div><div class="course-card"><div class="course-icon">🔬</div><h3>${APP.courses[0].title}</h3><p class="muted">${APP.courses[0].description}</p><div class="progress"><span style="width:${progress}%"></span></div><span class="small muted">${progress}% complete</span><button class="btn btn-dark" onclick="startCourse()">Open learning</button></div></div><div class="card"><h2>Six-week pathway</h2>${[['1','Baseline & prerequisites'],['2','Conceptual understanding'],['3','Practical science'],['4','Application & analysis'],['5','Integration & transfer'],['6','Mastery & consolidation']].map(x=>`<div class="step"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></div>`}
function courses(){document.getElementById('main').innerHTML=`<h1>Course Catalog</h1><p class="muted">Available Integrated Science learning experiences.</p><div class="grid grid-3" style="margin-top:18px">${APP.courses.map(c=>`<div class="card course-card"><div class="course-icon">${c.id==='SCI101'?'🔬':c.id==='SCI102'?'📏':'🧪'}</div><span class="badge">${c.status}</span><h2>${c.title}</h2><p class="muted">${c.description}</p><div class="small"><b>${c.level}</b> · ${c.duration}</div><button class="btn btn-dark" onclick="${c.id==='SCI101'?'startCourse()':'alert(\'This course is in the LMS catalog. Add its storyboard screens next.\')'}">${c.status==='Published'?'Open course':'View course'}</button></div>`).join('')}</div>`}
function countedIndex(i){
  const id=APP.screens[i]?.id;
  const map={SC01:0,SC02:1,SC03:2,SC04:3,SC05:4,SC06:5,SC07:6,SC08A:7,SC08B:7,SC08C:7,SC09:8,SC10:9,SC11:10,SC12:11,SC13:12};
  return map[id] ?? i;
}
function countedTotal(){return 13}
function courseCompletion(){
  const done=new Set(db.completed.map(countedIndex));
  return Math.min(100,Math.round(done.size/countedTotal()*100));
}
function goToId(id){
  const i=APP.screens.findIndex(s=>s.id===id);
  if(i>=0) showScreen(i);
}
function startCourse(){
  if(courseCompletion()>=100){goToId('SC13');return}
  let target=db.screen||0;
  if(["SC08A","SC08B","SC08C"].includes(APP.screens[target]?.id)) target=APP.screens.findIndex(s=>s.id==='SC07');
  showScreen(target);
}
function showScreen(i){
  db.screen=i; save();
  const s=APP.screens[i];
  const n=countedIndex(i)+1;
  document.getElementById('main').innerHTML=`<div class="module-shell"><div class="screen-top"><div><div class="breadcrumb">Integrated Science / ${s.id} / Screen ${n} of ${countedTotal()}</div><div class="progress" style="width:270px;margin-top:8px"><span style="width:${Math.round(n/countedTotal()*100)}%"></span></div></div><button class="btn btn-ghost" onclick="dashboard()">Exit</button></div><article class="module-card"><div class="screen-label">${s.id} • ${s.type}</div><h1>${s.title}</h1>${s.body}<div class="actions" id="screenActions">${screenAction(i)}</div></article></div>`;
  wireScreen(i);
}
function screenAction(i){
  const id=APP.screens[i].id;
  if(id==='SC03')return `<button class="btn btn-primary" id="nextBtn" disabled onclick="completeGoById('SC04')">Continue</button>`;
  if(id==='SC07')return '';
  if(id==='SC08A'||id==='SC08B')return `<button class="btn btn-primary" onclick="goToId('SC07')">Retry Scenario</button>`;
  if(id==='SC08C')return `<button class="btn btn-primary" onclick="completeGoById('SC09')">Continue</button>`;
  if(id==='SC10')return `<button class="btn btn-primary" onclick="submitQuiz()">Submit Assessment</button>`;
  if(id==='SC11')return `<button class="btn btn-primary" onclick="saveReflection()">Save Reflection</button>`;
  if(id==='SC13')return `<button class="btn btn-primary" onclick="completeGo(null)">Finish</button>`;
  const next=APP.screens[i+1]?.id;
  return `<button class="btn btn-primary" onclick="completeGoById('${next}')">Continue</button>`;
}
function completeGoById(id){
  if(!db.completed.includes(db.screen))db.completed.push(db.screen);
  const next=APP.screens.findIndex(s=>s.id===id);
  if(next<0)return;
  db.screen=next;
  syncLearnerProgress(courseCompletion());
  save();
  showScreen(next);
}
function completeGo(next){
  if(!db.completed.includes(db.screen))db.completed.push(db.screen);
  if(next===null){
    syncLearnerProgress(100);
    save();
    progress();
    return;
  }
  db.screen=next;
  syncLearnerProgress(courseCompletion());
  save();
  showScreen(next);
}
function wireScreen(i){
  const id=APP.screens[i].id;
  if(id==='SC03'){
    document.querySelectorAll('[data-poll]').forEach(b=>b.onclick=()=>{
      document.querySelectorAll('[data-poll]').forEach(x=>x.classList.remove('selected'));
      b.classList.add('selected');
      document.getElementById('pollFeedback').innerHTML='<div class="feedback info">Correct thinking is demonstrated through application and evidence, not recall alone.</div>';
      document.getElementById('nextBtn').disabled=false;
    });
  }
  if(id==='SC05')document.querySelectorAll('.diag').forEach(b=>b.onclick=()=>diagClick(b));
  if(id==='SC07')document.querySelectorAll('.branch').forEach(b=>b.onclick=()=>{
    const c=b.dataset.choice;
    if(!db.completed.includes(i))db.completed.push(i);
    save();
    showScreen(c==='A'?i+1:c==='B'?i+2:i+3);
  });
  if(id==='SC10')renderQuiz();
  if(id==='SC11'){
    document.getElementById('reflection1').value=db.reflection1||'';
    document.getElementById('reflection2').value=db.reflection2||'';
  }
}
let diagAnswers={};function diagClick(b){const q=b.dataset.q;diagAnswers[q]=b.dataset.a;b.parentElement.querySelectorAll('.option').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');if(q==='1')document.getElementById('diag2').classList.remove('hidden');if(q==='2')document.getElementById('diag3').classList.remove('hidden');if(q==='3'){const correct=(diagAnswers['1']==='B'?1:0)+(diagAnswers['2']==='B'?1:0)+(diagAnswers['3']==='B'?1:0);document.getElementById('diagResult').innerHTML=`<div class="feedback ${correct>=2?'good':'info'}">Diagnostic result: ${correct}/3. ${correct>=2?'Foundation target reached.':'Review the foundation briefly before continuing.'}</div>`}}
function renderQuiz(){document.getElementById('quiz').innerHTML=quizQuestions.map((x,i)=>`<div class="card" style="margin:12px 0"><b>${i+1}. ${x.q}</b><div class="option-grid">${x.opts.map((o,j)=>`<button class="option qopt" data-q="${i}" data-a="${j}">${String.fromCharCode(65+j)}. ${o}</button>`).join('')}</div></div>`).join('');document.querySelectorAll('.qopt').forEach(b=>b.onclick=()=>{document.querySelectorAll('.qopt[data-q="'+b.dataset.q+'"]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected')})}
async function submitQuiz(){
  let score=0, answers=[];
  quizQuestions.forEach((q,i)=>{
    const el=document.querySelector('.qopt.selected[data-q="'+i+'"]');
    const chosen=el?Number(el.dataset.a):null;
    answers.push({question:i,answer:chosen,correct:q.a});
    if(chosen===q.a)score++;
  });
  db.score=Math.round(score/quizQuestions.length*100);
  const quizIdx=APP.screens.findIndex(s=>s.id==='SC10');
  if(!db.completed.includes(quizIdx))db.completed.push(quizIdx);
  if(SUPABASE_READY&&SB&&SUPABASE_USER){
    const {error}=await SB.from('assessment_attempts').insert({
      learner_id:SUPABASE_USER.id,
      course_id:'SCI101',
      assessment_code:'SCI101-SC10',
      score:db.score,
      answers
    });
    if(error)console.error('Assessment save failed:',error.message);
  }
  await syncLearnerProgress(courseCompletion());
  const feedback=document.getElementById('quizFeedback');
  if(feedback)feedback.innerHTML=`<div class="feedback ${db.score>=70?'good':'bad'}"><b>Score: ${db.score}%</b><br>${db.score>=70?'Mastery target reached. Continue to reflection.':'The mastery target is 70%. Review the debrief and retry.'}</div>`;
  const btn=document.querySelector('#screenActions button');
  if(btn){
    btn.textContent=db.score>=70?'Continue':'Review Debrief';
    btn.onclick=()=>db.score>=70?goToId('SC11'):goToId('SC09');
  }
  save();
}

function saveReflection(){
  db.reflection1=document.getElementById('reflection1').value;
  db.reflection2=document.getElementById('reflection2').value;
  const idx=APP.screens.findIndex(s=>s.id==='SC11');
  if(!db.completed.includes(idx))db.completed.push(idx);
  save();
  syncLearnerProgress(courseCompletion());
  goToId('SC12');
}
async function syncLearnerProgress(p){
 const e=db.enrollments.find(x=>x.userId===db.currentUser&&x.courseId==='SCI101');
 if(e){
   e.progress=p;
   if(db.score!==null)e.score=db.score;
   e.status=p>=100?'Completed':'In Progress';
 }else if(current()?.role==='learner'){
   db.enrollments.push({userId:db.currentUser,courseId:'SCI101',progress:p,score:db.score||0,status:p>=100?'Completed':'In Progress'});
 }
 save();

 if(SUPABASE_READY && SUPABASE_USER && current()?.role==='learner'){
   const {error}=await SB.from('enrollments').upsert({
     learner_id:SUPABASE_USER.id,
     course_id:'SCI101',
     progress:p,
     score:db.score||0,
     status:p>=100?'Completed':'In Progress'
   },{onConflict:'learner_id,course_id'});
   if(error)console.error("Progress sync failed:",error.message);
 }
}
function progress(){
  const en=activeEnrollments();
  const p=en[0]?.progress||0;
  const ids=['SC01','SC02','SC03','SC04','SC05','SC06','SC07','SC08','SC09','SC10','SC11','SC12','SC13'];
  const rows=ids.map((id,n)=>{
    const actual=id==='SC08'?['SC08A','SC08B','SC08C']:id;
    const done=Array.isArray(actual)?actual.some(x=>{const idx=APP.screens.findIndex(s=>s.id===x);return db.completed.includes(idx)}):db.completed.includes(APP.screens.findIndex(s=>s.id===id));
    const s=APP.screens.find(x=>x.id===id)||APP.screens.find(x=>['SC08A','SC08B','SC08C'].includes(x.id));
    return `<tr><td>SC${String(n+1).padStart(2,'0')}</td><td>${esc(s?.title)}</td><td>${done?'✓ Completed':'Not completed'}</td></tr>`;
  }).join('');
  document.getElementById('main').innerHTML=`<h1>My Progress</h1><div class="grid grid-3" style="margin-top:18px"><div class="card"><div class="muted small">Completion</div><div class="stat">${p}%</div><div class="progress"><span style="width:${p}%"></span></div></div><div class="card"><div class="muted small">Assessment score</div><div class="stat">${db.score===null?'—':db.score+'%'}</div></div><div class="card"><div class="muted small">Status</div><div class="stat">${en[0]?.status||'Not started'}</div></div></div><div class="card" style="margin-top:18px"><h2>Learning screens</h2><table class="table"><thead><tr><th>Screen</th><th>Topic</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
async function teacher(){
  const main=document.getElementById('main');
  if(current()?.role!=='teacher'&&current()?.role!=='admin'){dashboard();return}
  main.innerHTML=`<h1>Teacher Center</h1><p class="muted">Live learner performance from Supabase.</p><div id="teacherPanel" class="card">Loading analytics…</div>`;
  if(!SUPABASE_READY||!SB){document.getElementById('teacherPanel').innerHTML='<div class="feedback bad">Supabase is not configured.</div>';return}
  const [{data:profiles,error:pError},{data:enrollments,error:eError},{data:attempts,error:aError},{data:courses}]=await Promise.all([
    SB.from('profiles').select('*').eq('role','learner').order('full_name'),
    SB.from('enrollments').select('*'),
    SB.from('assessment_attempts').select('*').order('attempted_at',{ascending:false}),
    SB.from('courses').select('*')
  ]);
  if(pError||eError||aError){document.getElementById('teacherPanel').innerHTML='<div class="feedback bad">Unable to load analytics. Check database permissions.</div>';return}
  const ps=profiles||[], es=enrollments||[], ats=attempts||[], cs=courses||[];
  const avg=es.length?Math.round(es.reduce((a,e)=>a+Number(e.progress||0),0)/es.length):0;
  const rows=ps.map(u=>{
    const en=es.filter(e=>e.learner_id===u.id);
    const best=en.length?Math.max(...en.map(e=>Number(e.score||0))):0;
    const prog=en.length?Math.round(en.reduce((a,e)=>a+Number(e.progress||0),0)/en.length):0;
    const course=en.map(e=>cs.find(c=>c.id===e.course_id)?.title||e.course_id).join(', ')||'—';
    return `<tr><td>${esc(u.full_name)}</td><td>${esc(u.class_name||'')}</td><td>${esc(course)}</td><td>${prog}%</td><td>${best}%</td><td>${ats.filter(a=>a.learner_id===u.id).length}</td></tr>`;
  }).join('');
  document.getElementById('teacherPanel').innerHTML=`<div class="grid grid-3"><div class="card"><div class="muted small">Learners</div><div class="stat">${ps.length}</div></div><div class="card"><div class="muted small">Average progress</div><div class="stat">${avg}%</div></div><div class="card"><div class="muted small">Assessment attempts</div><div class="stat">${ats.length}</div></div></div><div class="card" style="margin-top:18px"><h2>Learner performance</h2><div style="overflow:auto"><table class="table"><thead><tr><th>Learner</th><th>Class</th><th>Courses</th><th>Progress</th><th>Best score</th><th>Attempts</th></tr></thead><tbody>${rows||'<tr><td colspan="6">No learner data yet.</td></tr>'}</tbody></table></div></div>`;
}

async function profileSecurity(){
  if(!SUPABASE_USER){render();return}
  const {data:profile}=await SB.from('profiles').select('*').eq('id',SUPABASE_USER.id).single();
  const main=document.getElementById('main');
  main.innerHTML=`<h1>Profile & Security</h1><p class="muted">Update your Rebecca LMS account details securely through Supabase Authentication.</p>
  <div class="grid grid-2" style="margin-top:18px">
    <div class="card"><h2>Profile</h2>
      <div class="form-row"><label>Full name</label><input id="profileName" value="${esc(profile?.full_name||'')}"></div>
      <div class="form-row"><label>Email address</label><input id="profileEmail" type="email" value="${esc(SUPABASE_USER.email||profile?.email||'')}"></div>
      <div class="actions"><button class="btn btn-primary" onclick="updateProfileAccount()">Save profile</button></div>
      <div id="profileMsg" class="small muted"></div>
    </div>
    <div class="card"><h2>Change password</h2>
      <p class="small muted">Use a strong password with at least 12 characters.</p>
      <div class="form-row"><label>New password</label><input id="newAccountPassword" type="password"></div>
      <div class="form-row"><label>Confirm new password</label><input id="confirmAccountPassword" type="password"></div>
      <div class="actions"><button class="btn btn-primary" onclick="updateAccountPassword()">Change password</button></div>
      <div id="passwordMsg" class="small muted"></div>
    </div>
  </div>
  <div class="card" style="margin-top:18px"><h2>Account</h2><p><b>Role:</b> ${esc(profile?.role||current()?.role||'')}</p><p><b>Status:</b> ${esc(profile?.status||current()?.status||'')}</p><p class="small muted">Changing your email may require confirmation at the new email address depending on your Supabase Authentication settings.</p></div>`;
}
async function updateProfileAccount(){
  const name=document.getElementById('profileName').value.trim();
  const email=document.getElementById('profileEmail').value.trim().toLowerCase();
  const msg=document.getElementById('profileMsg');
  if(!name||!email){msg.textContent='Name and email are required.';return}
  if(!SUPABASE_READY||!SB||!SUPABASE_USER){msg.textContent='Authentication is not available.';return}
  msg.textContent='Saving…';
  const emailChanged=email!==String(SUPABASE_USER.email||'').toLowerCase();
  const authPayload={data:{full_name:name}};
  if(emailChanged)authPayload.email=email;
  const {data,error}=await SB.auth.updateUser(authPayload);
  if(error){msg.textContent=error.message;return}
  const {error:dbError}=await SB.from('profiles').update({full_name:name,email:email}).eq('id',SUPABASE_USER.id);
  if(dbError){msg.textContent='Authentication updated, but profile update failed: '+dbError.message;return}
  SUPABASE_USER=data.user||SUPABASE_USER;
  const u=current();
  if(u){u.name=name;u.email=email}
  save();
  msg.textContent=emailChanged?'Profile saved. Check the new email for confirmation if requested.':'Profile saved successfully.';
}
async function updateAccountPassword(){
  const password=document.getElementById('newAccountPassword').value;
  const confirm=document.getElementById('confirmAccountPassword').value;
  const msg=document.getElementById('passwordMsg');
  if(password.length<12){msg.textContent='Password must be at least 12 characters.';return}
  if(password!==confirm){msg.textContent='Passwords do not match.';return}
  if(!SUPABASE_READY||!SB){msg.textContent='Authentication is not available.';return}
  msg.textContent='Updating password…';
  const {error}=await SB.auth.updateUser({password});
  if(error){msg.textContent=error.message;return}
  msg.textContent='Password changed successfully.';
  document.getElementById('newAccountPassword').value='';
  document.getElementById('confirmAccountPassword').value='';
}
async function admin(){
  if(current()?.role!=='admin'){dashboard();return}
  document.getElementById('main').innerHTML=`<h1>Administration</h1><p class="muted">Manage real LMS users, courses and enrolments from Supabase.</p><div class="tabs"><button class="tab active" onclick="adminUsers()">Users</button><button class="tab" onclick="adminCourses()">Courses</button><button class="tab" onclick="profileSecurity()">Profile & Security</button><button class="tab" onclick="adminSystem()">System</button></div><div id="adminPanel"><div class="card">Loading database records…</div></div>`;
  await adminUsers();
}
async function adminUsers(){
  const panel=document.getElementById('adminPanel');
  if(!panel)return;
  panel.innerHTML=`<div class="card"><div class="kpi"><h2>User Management</h2><button class="btn btn-primary" onclick="showCreateUserForm()">+ Create User</button></div><div id="createUserBox"></div><div id="usersTable">Loading users…</div></div>`;
  if(!SUPABASE_READY||!SB){panel.querySelector('#usersTable').innerHTML='<div class="feedback bad">Supabase is not configured. Check config.js.</div>';return}
  const [{data:profiles,error:pError},{data:courses,error:cError},{data:enrollments,error:eError}]=await Promise.all([
    SB.from('profiles').select('*').order('created_at',{ascending:true}),
    SB.from('courses').select('*').order('created_at',{ascending:true}),
    SB.from('enrollments').select('*')
  ]);
  if(pError){panel.querySelector('#usersTable').innerHTML=`<div class="feedback bad">Profiles: ${esc(pError.message)}</div>`;return}
  if(cError){panel.querySelector('#usersTable').innerHTML=`<div class="feedback bad">Courses: ${esc(cError.message)}</div>`;return}
  if(eError){panel.querySelector('#usersTable').innerHTML=`<div class="feedback bad">Enrollments: ${esc(eError.message)}</div>`;return}
  const safeCourses=courses||[], safeEnrollments=enrollments||[];
  const rows=(profiles||[]).map(u=>{
    const enrolled=safeEnrollments.filter(e=>e.learner_id===u.id);
    const courseNames=enrolled.map(e=>safeCourses.find(c=>c.id===e.course_id)?.title||e.course_id).join(', ')||'None';
    const enrollBtn=u.role==='learner' ? `<button class="btn btn-ghost small" onclick="showEnrollForm('${u.id}','${esc(u.full_name||u.email||'Learner')}')">Assign</button>` : '';
    const action=u.id===db.currentUser ? '<span class="small muted">Current account</span>' : `<button class="btn btn-ghost small" onclick="toggleDbUser('${u.id}','${u.status==='Active'?'Inactive':'Active'}')">${u.status==='Active'?'Deactivate':'Activate'}</button>`;
    return `<tr><td>${esc(u.full_name)}</td><td>${esc(u.email||'')}</td><td><span class="badge">${esc(u.role)}</span></td><td>${esc(u.class_name||'')}</td><td>${esc(courseNames)}</td><td>${esc(u.status)}</td><td>${enrollBtn} ${action}</td></tr>`;
  }).join('');
  panel.querySelector('#usersTable').innerHTML=`<div id="enrollBox"></div><div style="overflow:auto"><table class="table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Class</th><th>Courses</th><th>Status</th><th>Actions</th></tr></thead><tbody>${rows||'<tr><td colspan="7">No users found.</td></tr>'}</tbody></table></div><p class="small muted" style="margin-top:12px">Users and enrollments are loaded from Supabase.</p>`;
}
async function showEnrollForm(learnerId,learnerName){
  const box=document.getElementById('enrollBox');
  const courses=await dbCourses();
  box.innerHTML=`<div class="card soft" style="margin:0 0 16px"><h3>Assign course to ${learnerName}</h3><div class="form-row"><label>Course</label><select id="enrollCourse">${courses.map(c=>`<option value="${esc(c.id)}">${esc(c.title)} (${esc(c.status)})</option>`).join('')}</select></div><div class="actions"><button class="btn btn-primary" onclick="assignCourse('${learnerId}')">Assign Course</button><button class="btn btn-ghost" onclick="document.getElementById('enrollBox').innerHTML=''">Cancel</button></div><div id="enrollMsg" class="small muted"></div></div>`;
}
async function assignCourse(learnerId){
  const courseId=document.getElementById('enrollCourse').value;
  const msg=document.getElementById('enrollMsg');
  const {error}=await SB.from('enrollments').upsert({learner_id:learnerId,course_id:courseId,progress:0,score:0,status:'Not Started'},{onConflict:'learner_id,course_id'});
  if(error){msg.textContent=error.message;return}
  msg.innerHTML='<span class="feedback good">Course assigned successfully.</span>';
  await adminUsers();
}
function showCreateUserForm(){
  const box=document.getElementById('createUserBox');
  box.innerHTML=`<div class="card soft" style="margin:16px 0"><h3>Create Teacher or Learner</h3><div class="grid grid-2">
    <div class="form-row"><label>Full name</label><input id="newUserName" type="text" placeholder="Full name"></div>
    <div class="form-row"><label>Email</label><input id="newUserEmail" type="email" placeholder="user@example.com"></div>
    <div class="form-row"><label>Temporary password</label><input id="newUserPassword" type="password" placeholder="At least 8 characters"></div>
    <div class="form-row"><label>Role</label><select id="newUserRole"><option value="learner">Learner</option><option value="teacher">Teacher</option></select></div>
    <div class="form-row"><label>Class</label><input id="newUserClass" type="text" placeholder="e.g. Form Two"></div>
  </div><div class="actions"><button class="btn btn-primary" onclick="createDbUser()">Create account</button><button class="btn btn-ghost" onclick="document.getElementById('createUserBox').innerHTML=''">Cancel</button></div><div id="createUserMsg" class="small muted" style="margin-top:10px"></div></div>`;
}
async function createDbUser(){
  const name=document.getElementById('newUserName').value.trim();
  const email=document.getElementById('newUserEmail').value.trim().toLowerCase();
  const password=document.getElementById('newUserPassword').value;
  const role=document.getElementById('newUserRole').value;
  const className=document.getElementById('newUserClass').value.trim();
  const msg=document.getElementById('createUserMsg');
  if(!name||!email||!password){msg.textContent='Complete name, email and temporary password.';return}
  if(password.length<8){msg.textContent='Temporary password must be at least 8 characters.';return}
  if(!SUPABASE_READY||!SB_ADMINLESS_AUTH){msg.textContent='Supabase is not configured.';return}
  msg.textContent='Creating account…';
  const {data,error}=await SB_ADMINLESS_AUTH.auth.signUp({email,password,options:{data:{full_name:name}}});
  if(error){msg.textContent=error.message;return}
  if(!data.user){msg.textContent='The account could not be created.';return}
  const {error:profileError}=await SB.from('profiles').update({
    full_name:name, role, class_name:className||null, status:'Active'
  }).eq('id',data.user.id);
  if(profileError){msg.textContent='Account created, but profile update failed: '+profileError.message;return}
  msg.innerHTML=`<span class="feedback good">Account created for ${esc(name)}. If email confirmation is enabled, the user must confirm their email before signing in.</span>`;
  await adminUsers();
}
async function toggleDbUser(userId,status){
  if(!SUPABASE_READY||!SB)return;
  const {error}=await SB.from('profiles').update({status}).eq('id',userId);
  if(error){alert(error.message);return}
  await adminUsers();
}
async function adminCourses(){
  const panel=document.getElementById('adminPanel');
  panel.innerHTML=`<div class="card"><div class="kpi"><h2>Course Management</h2><button class="btn btn-primary" onclick="showCreateCourseForm()">+ Create Course</button></div><div id="courseFormBox"></div><div id="courseTable">Loading courses…</div></div>`;
  if(!SUPABASE_READY||!SB){panel.querySelector('#courseTable').innerHTML='<div class="feedback bad">Supabase is not configured.</div>';return}
  const {data:courses,error}=await SB.from('courses').select('*').order('created_at',{ascending:true});
  if(error){panel.querySelector('#courseTable').innerHTML=`<div class="feedback bad">${esc(error.message)}</div>`;return}
  const rows=(courses||[]).map(c=>`<tr><td>${esc(c.id)}</td><td>${esc(c.title)}</td><td>${esc(c.level||'')}</td><td>${esc(c.status)}</td><td>${esc(c.duration||'')}</td><td><button class="btn btn-ghost small" onclick="showModuleForm('${esc(c.id)}')">Add module</button> <button class="btn btn-ghost small" onclick="viewModules('${esc(c.id)}')">Modules</button></td></tr>`).join('');
  panel.querySelector('#courseTable').innerHTML=`<div id="moduleBox"></div><div style="overflow:auto"><table class="table"><thead><tr><th>ID</th><th>Course</th><th>Level</th><th>Status</th><th>Duration</th><th>Content</th></tr></thead><tbody>${rows||'<tr><td colspan="6">No courses found.</td></tr>'}</tbody></table></div>`;
}
function showModuleForm(courseId){
  document.getElementById('moduleBox').innerHTML=`<div class="card soft" style="margin:0 0 16px"><h3>Add Module to ${courseId}</h3><div class="grid grid-2"><div class="form-row"><label>Module code</label><input id="moduleCode" placeholder="M01"></div><div class="form-row"><label>Title</label><input id="moduleTitle" placeholder="Module title"></div><div class="form-row"><label>Position</label><input id="modulePosition" type="number" value="1"></div></div><div class="form-row"><label>Content JSON (optional)</label><textarea id="moduleContent" rows="4" placeholder='{"description":"..."}'></textarea></div><div class="actions"><button class="btn btn-primary" onclick="createModule('${courseId}')">Create module</button><button class="btn btn-ghost" onclick="document.getElementById('moduleBox').innerHTML=''">Cancel</button></div><div id="moduleMsg" class="small muted"></div></div>`;
}
async function createModule(courseId){
  const code=document.getElementById('moduleCode').value.trim();
  const title=document.getElementById('moduleTitle').value.trim();
  const position=Number(document.getElementById('modulePosition').value)||1;
  const raw=document.getElementById('moduleContent').value.trim();
  let content={};
  if(raw){try{content=JSON.parse(raw)}catch(e){document.getElementById('moduleMsg').textContent='Content must be valid JSON.';return}}
  const {error}=await SB.from('modules').insert({course_id:courseId,module_code:code,title,position,content});
  if(error){document.getElementById('moduleMsg').textContent=error.message;return}
  await adminCourses();
}
async function viewModules(courseId){
  const modules=await dbModules(courseId);
  document.getElementById('moduleBox').innerHTML=`<div class="card soft" style="margin:0 0 16px"><h3>Modules for ${courseId}</h3>${modules.length?'<ol>'+modules.map(m=>`<li style="margin:8px 0"><b>${esc(m.module_code)}</b> — ${esc(m.title)}</li>`).join('')+'</ol>':'<p>No modules yet.</p>'}</div>`;
}
function showCreateCourseForm(){
  document.getElementById('courseFormBox').innerHTML=`<div class="card soft" style="margin:16px 0"><h3>Create Course</h3><div class="grid grid-2">
    <div class="form-row"><label>Course ID</label><input id="newCourseId" placeholder="e.g. SCI104"></div>
    <div class="form-row"><label>Title</label><input id="newCourseTitle" placeholder="Course title"></div>
    <div class="form-row"><label>Subject</label><input id="newCourseSubject" value="Integrated Science"></div>
    <div class="form-row"><label>Level</label><input id="newCourseLevel" placeholder="Form Two"></div>
    <div class="form-row"><label>Duration</label><input id="newCourseDuration" placeholder="4 weeks"></div>
    <div class="form-row"><label>Status</label><select id="newCourseStatus"><option>Draft</option><option>Published</option></select></div>
  </div><div class="form-row"><label>Description</label><textarea id="newCourseDescription" rows="3" placeholder="Course description"></textarea></div><div class="actions"><button class="btn btn-primary" onclick="createDbCourse()">Create course</button><button class="btn btn-ghost" onclick="document.getElementById('courseFormBox').innerHTML=''">Cancel</button></div><div id="courseMsg" class="small muted"></div></div>`;
}
async function createDbCourse(){
  const id=document.getElementById('newCourseId').value.trim().toUpperCase();
  const title=document.getElementById('newCourseTitle').value.trim();
  const subject=document.getElementById('newCourseSubject').value.trim()||'Integrated Science';
  const level=document.getElementById('newCourseLevel').value.trim();
  const duration=document.getElementById('newCourseDuration').value.trim();
  const status=document.getElementById('newCourseStatus').value;
  const description=document.getElementById('newCourseDescription').value.trim();
  const msg=document.getElementById('courseMsg');
  if(!id||!title){msg.textContent='Course ID and title are required.';return}
  const {error}=await SB.from('courses').insert({id,title,subject,level,duration,status,description});
  if(error){msg.textContent=error.message;return}
  await adminCourses();
}
function adminSystem(){
  document.getElementById('adminPanel').innerHTML=`<div class="grid grid-2">
    <div class="card"><h2>Deployment</h2><p>Frontend can be deployed from GitHub to Vercel, Netlify or GitHub Pages.</p><p><span class="badge">${SUPABASE_READY?"Supabase connected":"Supabase configuration required"}</span></p></div>
    <div class="card"><h2>Security</h2><p>Authentication uses Supabase Auth. Database access is protected with Row Level Security.</p><p class="small muted">For institutional deployment, complete role-specific RLS review and account recovery policies.</p></div>
  </div>`;
}
function avgProgress(){if(!db.enrollments.length)return 0;return Math.round(db.enrollments.reduce((a,e)=>a+e.progress,0)/db.enrollments.length)}
function avgScore(){if(!db.enrollments.length)return 0;return Math.round(db.enrollments.reduce((a,e)=>a+e.score,0)/db.enrollments.length)}
function jobaid(){document.getElementById('main').innerHTML=`<h1>Science Active-Mastery Job Aid</h1><div class="card"><h2>Before your next science task, ask:</h2><ol><li>What is the question asking?</li><li>Which scientific concept is relevant?</li><li>What evidence is provided?</li><li>Can I explain why my answer is correct?</li><li>What will I change after feedback?</li></ol><h3>Routine</h3><p><b>Recall → Apply → Interpret Evidence → Explain → Check → Retry → Transfer</b></p><button class="btn btn-primary" onclick="downloadJobAid()">Download printable text</button></div>`}
function downloadJobAid(){const text=`INTEGRATED SCIENCE — ACTIVE-MASTERY JOB AID\n\nRecall → Apply → Interpret Evidence → Explain → Check → Retry → Transfer\n\nBefore your next science task, ask:\n1. What is the question asking?\n2. Which scientific concept is relevant?\n3. What evidence is provided?\n4. Can I explain why my answer is correct?\n5. What will I change after feedback?`;const blob=new Blob([text],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Integrated_Science_Active_Mastery_Job_Aid.txt';a.click();URL.revokeObjectURL(a.href)}
function about(){document.getElementById('main').innerHTML=`<h1>About Rebecca Science LMS</h1><div class="card"><h2>Instructional foundation</h2><p>This LMS implements the supplied Integrated Science Active-Mastery storyboard as a reusable digital learning experience. It supports diagnostic checks, modelling, guided practice, practical/inquiry orientation, formative feedback, individual transfer and reflection.</p><h2>Production architecture</h2><p>The prototype uses local browser storage so it works immediately. A production deployment should use the included Supabase database schema and secure authentication.</p></div>`}
function exportResults(){const rows=[['Learner','Class','Course','Progress','Score','Status']];db.enrollments.forEach(e=>{const u=db.users.find(x=>x.id===e.userId),c=APP.courses.find(x=>x.id===e.courseId);rows.push([u?.name,u?.class,c?.title,e.progress,e.score,e.status])});const csv=rows.map(r=>r.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='rebecca_lms_results.csv';a.click();URL.revokeObjectURL(a.href)}

async function bootSupabaseSession(){
  if(!SUPABASE_READY){render();return}
  const {data}=await SB.auth.getSession();
  if(data?.session?.user){
    SUPABASE_USER=data.session.user;
    await hydrateSupabaseUser();
  }else{
    render();
  }
}
bootSupabaseSession();
