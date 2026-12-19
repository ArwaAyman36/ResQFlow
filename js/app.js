(function(){'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};

/* ---------- i18n ---------- */
const T={ar:{
nav_dashboard:'لوحة التحكم',nav_add:'إضافة بلاغ',nav_reports:'البلاغات',nav_simulation:'المحاكاة',nav_comparison:'المقارنة',
lang_btn:'English',to_light:'الوضع الفاتح',to_dark:'الوضع الداكن',lang_aria:'تغيير اللغة',menu_open:'فتح القائمة',menu_close:'إغلاق القائمة',
type_accident:'حادث',type_fire:'حريق',type_medical:'حالة طبية',
size_small:'صغير',size_medium:'متوسط',size_large:'كبير',
sev1:'حرج',sev2:'عالي',sev3:'متوسط',sev4:'منخفض',prio:'أولوية',
unit_ambulance:'إسعاف',unit_firetruck:'مطافي',unit_police:'شرطة',
st_waiting:'منتظر',st_processing:'قيد المعالجة',st_done:'تم',
stat_open:'بلاغات مفتوحة',stat_of:'من أصل',stat_crit:'حالات حرجة مفتوحة',stat_bestall:'الأفضل عمومًا',all_equal:'كلهم متساويين مع البلاغات الحالية',stat_bestcrit:'الأفضل للحالات الحرجة',sub_avgW:'متوسط الانتظار {n} دقيقة',sub_critW:'انتظار الحرجة {n} دقيقة',stat_nocrit:'لا توجد حالات حرجة',

min:'دقيقة',recent:'البلاغات وحالتها',breakdown:'توزيع الخطورة',mini_g:'مخطط جانت للمحاكاة الحالية',gantt_title:'مخطط جانت',open_sim:'افتح المحاكاة',
empty_title:'لا توجد بلاغات بعد',empty_text:'أضف أول بلاغ لتبدأ الجدولة والمحاكاة.',add_first:'أضف أول بلاغ',
add_title:'إضافة بلاغ جديد',add_new:'إضافة بلاغ جديد',edit_title:'تعديل البلاغ',
sec_basic:'بيانات البلاغ',sec_place:'المكان والمُبلّغ',sec_resp:'الاستجابة',sec_time:'التوقيت والمعالجة',
f_type:'نوع البلاغ',f_size:'حجم الحادث',f_desc:'الوصف',f_desc_ph:'اكتب وصفًا مختصرًا للبلاغ',f_sev:'درجة الخطورة',
f_loc:'المكان',f_loc_ph:'المنطقة والعنوان',f_caller:'اسم المُبلّغ',f_phone:'رقم التليفون',f_opt:'اختياري',
f_units:'الجهات المطلوبة',f_notes:'ملاحظات',f_notes_ph:'أي تفاصيل إضافية',
f_burst:'وقت المعالجة المتوقع بالدقائق',f_arr:'وقت الوصول',
tag_auto:'تلقائي',tag_manual:'يدوي',col_exp:'المتوقع',col_act:'الحقيقي',col_diff:'الفرق',avg_diff:'متوسط الفرق',mark_done:'تم',act_save:'حفظ',act_cancel:'إلغاء',f_act:'الوقت الحقيقي بالدقائق',f_act_hint:'سيبه فاضي لو البلاغ لسه مخلصش.',err_act:'الوقت الحقيقي يجب أن يكون رقمًا صحيحًا 1 أو أكثر، أو فاضي.',ea_from:'التوقع متعلم من {n} بلاغ خلص قبل كده.',ea_base:'التوقع من الجدول الأساسي.',done_ok:'تم تسجيل الوقت الحقيقي.',ut_lbl:'وقت كل جهة',err_ut:'وقت كل جهة يجب أن يكون رقمًا صحيحًا 1 أو أكثر.',back_auto:'رجوع للتلقائي',



in_min:'بالدقائق',
save:'حفظ البلاغ',save_edit:'حفظ التعديل',cancel:'إلغاء',
err_desc:'الوصف مطلوب.',err_loc:'المكان مطلوب.',err_phone:'اكتب رقم تليفون صحيح من 7 إلى 15 رقم.',err_units:'اختر جهة واحدة على الأقل.',
err_time:'اكتب تاريخ ووقت وصول صحيحين.',f_date:'التاريخ',err_burst:'وقت المعالجة يجب أن يكون رقمًا صحيحًا 1 أو أكثر.',err_burst_max:'وقت المعالجة يجب ألا يزيد عن 1440 دقيقة.',err_ut_max:'وقت كل جهة يجب ألا يزيد عن 1440 دقيقة.',
preview:'معاينة البلاغ',no_desc:'بدون وصف بعد',no_loc:'المكان غير محدد',
saved:'تم حفظ البلاغ.',updated:'تم تعديل البلاغ.',deleted:'تم حذف البلاغ.',cleared:'تم مسح كل البلاغات.',

search_ph:'ابحث بالرقم أو الوصف أو المكان أو المُبلّغ',search_lbl:'بحث',f_all:'الكل',
col_id:'الرقم',col_type:'النوع',col_sev:'الخطورة',col_arr:'الوصول',col_burst:'المعالجة',col_time:'الوقت',time_exp:'متوقع',unit_locked:'الجهة الأساسية للنوع ده',col_status:'الحالة',col_actions:'إجراءات',col_details:'التفاصيل',col_loc:'المكان',col_units:'الجهات',
edit:'تعديل',del:'حذف',sure:'متأكد؟',clear_all:'مسح كل البلاغات',clear_sure:'متأكد؟ اضغط للمسح',no_match:'لا توجد نتائج مطابقة.',
algo:'الخوارزمية',mode:'النمط',nonpre:'بدون مقاطعة',pre:'مع مقاطعة',
quantum:'شريحة الوقت',cs:'وقت التبديل بالدقائق',cs_toggle:'وقت التبديل',cs_min:'مدة التبديل',aging:'رفع أولوية المنتظر',aging_every:'رفع درجة كل',off:'مقفول',on:'شغال',
speed:'السرعة',run:'تشغيل',pause:'إيقاف مؤقت',step:'خطوة',full:'النتيجة الكاملة',reset:'إعادة',
cur_time:'الوقت الحالي',now_proc:'قيد المعالجة الآن',queue:'قائمة الانتظار',none:'لا يوجد',idle:'خامل',cs_short:'تبديل',not_started:'لم تبدأ بعد',
legend:'دليل الألوان',results:'جدول النتائج',col_comp:'وقت الانتهاء',col_wait:'وقت الانتظار',col_tat:'وقت الدوران',avg:'المتوسط',









sim_empty:'أضف بلاغات أولًا لتشغيل المحاكاة.',
log:'سجل الأحداث',log_empty:'لا توجد أحداث بعد.',
ev_arr:'وصل البلاغ {id}.',ev_start:'بدأت معالجة {id}.',ev_resume:'استكمال معالجة {id}.',ev_done:'انتهت معالجة {id}.',
ev_preempt:'توقف {id} لأن {by} له الأولوية.',ev_quantum:'انتهت شريحة الوقت الخاصة بـ {id} ورجع لآخر الطابور.',
ev_cs:'تبديل المعالج إلى {id}.',ev_age:'ارتفعت أولوية {id} إلى {lv} بسبب الانتظار.',ag_title:'تأثير رفع الأولوية',ag_avg:'متوسط الانتظار من غيره',ag_avg2:'ومعاه',grp_teams:'الفرق',grp_algo:'إعدادات الخوارزميات',was:'كانت {s}',ev_idle:'لا توجد بلاغات، الفريق فاضي لمدة {d} دقيقة.',ev_end:'انتهت المحاكاة.',ev_ambready:'الإسعاف بقى جاهز لـ {id} بعد ما المطافي بدأت.',ev_late:'{id} حرج ومستني أكتر من 10 دقائق من غير ما تبدأ أي جهة.',
c_algo:'الخوارزمية',c_avgW:'متوسط الانتظار',c_avgT:'متوسط الدوران',c_maxW:'أقصى انتظار',c_critW:'انتظار الحالات الحرجة',
badge_low:'أقل انتظار',badge_crit:'الأسرع للحرجة',chart:'متوسط الانتظار والدوران',summary:'الخلاصة',
best_wait:'الأفضل في متوسط الانتظار',best_crit:'الأفضل للحالات الحرجة',no_crit:'لا توجد حالات حرجة حاليًا.',
cmp_empty:'أضف بلاغات أولًا لعرض المقارنة.',cmp_settings:'إعدادات المقارنة'
},en:{
nav_dashboard:'Dashboard',nav_add:'Add report',nav_reports:'Reports',nav_simulation:'Simulation',nav_comparison:'Comparison',
lang_btn:'عربي',to_light:'Light mode',to_dark:'Dark mode',lang_aria:'Change language',menu_open:'Open menu',menu_close:'Close menu',
type_accident:'Accident',type_fire:'Fire',type_medical:'Medical',
size_small:'Small',size_medium:'Medium',size_large:'Large',
sev1:'Critical',sev2:'High',sev3:'Medium',sev4:'Low',prio:'Priority',
unit_ambulance:'Ambulance',unit_firetruck:'Fire brigade',unit_police:'Police',
st_waiting:'Waiting',st_processing:'Processing',st_done:'Done',
stat_open:'Open reports',stat_of:'out of',stat_crit:'Open critical cases',stat_bestall:'Best overall',all_equal:'All equal with the current reports',stat_bestcrit:'Best for critical cases',sub_avgW:'Avg waiting {n} min',sub_critW:'Critical waiting {n} min',stat_nocrit:'No critical cases',

min:'min',recent:'Reports and status',breakdown:'Severity breakdown',mini_g:'Gantt chart of the current simulation',gantt_title:'Gantt chart',open_sim:'Open simulation',
empty_title:'No reports yet',empty_text:'Add your first report to start scheduling and simulation.',add_first:'Add first report',
add_title:'Add a new report',add_new:'Add new report',edit_title:'Edit report',
sec_basic:'Report details',sec_place:'Location and caller',sec_resp:'Response',sec_time:'Timing and processing',
f_type:'Report type',f_size:'Incident size',f_desc:'Description',f_desc_ph:'Write a short description of the report',f_sev:'Severity',
f_loc:'Location',f_loc_ph:'Area and address',f_caller:'Caller name',f_phone:'Phone number',f_opt:'optional',
f_units:'Units requested',f_notes:'Notes',f_notes_ph:'Any extra details',
f_burst:'Estimated burst time (minutes)',f_arr:'Arrival time',
tag_auto:'Auto',tag_manual:'Manual',col_exp:'Expected',col_act:'Actual',col_diff:'Diff',avg_diff:'Average difference',mark_done:'Done',act_save:'Save',act_cancel:'Cancel',f_act:'Actual time (minutes)',f_act_hint:'Leave empty if the report is not finished yet.',err_act:'Actual time must be a whole number, 1 or more, or empty.',ea_from:'Prediction learned from {n} finished reports.',ea_base:'Prediction from the base table.',done_ok:'Actual time saved.',ut_lbl:'Time per agency',err_ut:'Each agency time must be a whole number, 1 or more.',back_auto:'Back to auto',



in_min:'In minutes',
save:'Save report',save_edit:'Save changes',cancel:'Cancel',
err_desc:'Description is required.',err_loc:'Location is required.',err_phone:'Enter a valid phone number of 7 to 15 digits.',err_units:'Choose at least one unit.',
err_time:'Enter a valid arrival date and time.',f_date:'Date',err_burst:'Burst time must be a whole number, 1 or more.',err_burst_max:'Burst time must be 1440 minutes or less.',err_ut_max:'Each agency time must be 1440 minutes or less.',
preview:'Report preview',no_desc:'No description yet',no_loc:'Location not set',
saved:'Report saved.',updated:'Report updated.',deleted:'Report deleted.',cleared:'All reports cleared.',

search_ph:'Search by id, description, location or caller',search_lbl:'Search',f_all:'All',
col_id:'ID',col_type:'Type',col_sev:'Severity',col_arr:'Arrival',col_burst:'Burst',col_time:'Time',time_exp:'expected',unit_locked:'Required agency for this type',col_status:'Status',col_actions:'Actions',col_details:'Details',col_loc:'Location',col_units:'Units',
edit:'Edit',del:'Delete',sure:'Sure?',clear_all:'Clear all reports',clear_sure:'Sure? Tap to clear',no_match:'No matching reports.',
algo:'Algorithm',mode:'Mode',nonpre:'Non-preemptive',pre:'Preemptive',
quantum:'Time Quantum',cs:'Context switch (minutes)',cs_toggle:'Context switch',cs_min:'Switch duration',aging:'Aging',aging_every:'Raise one level every',off:'Off',on:'On',
speed:'Speed',run:'Run',pause:'Pause',step:'Step',full:'Show full result',reset:'Reset',
cur_time:'Current time',now_proc:'Processing now',queue:'Waiting queue',none:'None',idle:'Idle',cs_short:'Switch',not_started:'Not started',
legend:'Legend',results:'Results table',col_comp:'Completion',col_wait:'Waiting',col_tat:'Turnaround',avg:'Average',









sim_empty:'Add reports first to run the simulation.',
log:'Event log',log_empty:'No events yet.',
ev_arr:'Report {id} arrived.',ev_start:'Started processing {id}.',ev_resume:'Resumed processing {id}.',ev_done:'Finished {id}.',
ev_preempt:'{id} was preempted by {by}.',ev_quantum:'Time slice of {id} ended, back to the end of the queue.',
ev_cs:'Context switch to {id}.',ev_age:'Priority of {id} rose to {lv} after waiting.',ag_title:'Aging effect',ag_avg:'Average waiting without aging',ag_avg2:'with aging',grp_teams:'Teams',grp_algo:'Algorithm settings',was:'was {s}',ev_idle:'No reports available, the team is idle for {d} min.',ev_end:'Simulation finished.',ev_ambready:'Ambulance is ready for {id} after the fire team started.',ev_late:'Critical {id} has waited over 10 minutes with no agency started.',
c_algo:'Algorithm',c_avgW:'Avg waiting',c_avgT:'Avg turnaround',c_maxW:'Max waiting',c_critW:'Critical avg waiting',
badge_low:'Lowest wait',badge_crit:'Fastest for critical',chart:'Average waiting and turnaround',summary:'Summary',
best_wait:'Best for average waiting',best_crit:'Best for critical cases',no_crit:'No critical reports right now.',
cmp_empty:'Add reports first to see the comparison.',cmp_settings:'Comparison settings'
}};

/* ---------- state ---------- */
const TYPES=['accident','fire','medical'],SIZES=['small','medium','large'],UNITS=['ambulance','firetruck','police'];
const S={lang:'en',theme:LS.get('eb_theme','dark'),reports:LS.get('eb_reports',[]),next:LS.get('eb_next',1)};
if(!Array.isArray(S.reports))S.reports=[];
S.reports=S.reports.filter(r=>r&&typeof r.id==='string'&&Number.isFinite(r.ts)&&Number.isFinite(r.burst)&&[1,2,3,4].includes(r.sev)&&TYPES.includes(r.type)&&SIZES.includes(r.size)).map(r=>Object.assign({desc:'',location:'',caller:'',phone:'',units:[],notes:''},r));
/* the type's required agency is always part of a report (older saved reports may lack it) */
{const PR={fire:'firetruck',accident:'police',medical:'ambulance'};let ch=false;
  S.reports.forEach(r=>{const p=PR[r.type];if(p&&Array.isArray(r.units)&&r.units.length&&!r.units.includes(p)){r.units=['ambulance','firetruck','police'].filter(u=>u===p||r.units.includes(u));ch=true;}});
  if(ch)LS.set('eb_reports',S.reports);}
{const mx=S.reports.reduce((m,r)=>Math.max(m,parseInt(String(r.id).slice(1),10)||0),0);S.next=Math.max(parseInt(S.next,10)||1,mx+1);}
if(S.lang!=='ar'&&S.lang!=='en')S.lang='ar';

if(S.theme!=='dark'&&S.theme!=='light')S.theme='dark';
const t=(k,vars)=>{let s=T[S.lang][k]!=null?T[S.lang][k]:k;if(vars)for(const v in vars)s=s.split('{'+v+'}').join(vars[v]);return s;};
function persist(){LS.set('eb_reports',S.reports);LS.set('eb_next',S.next);}

const saved=LS.get('eb_sim',{})||{};
const posInt=(v,d,min)=>{const n=parseInt(v,10);return Number.isFinite(n)&&n>=min?n:d;};
const sv2=saved.v===2||saved.v===3||saved.v===4;
const sim={algo:'fcfs',pre:false,q:sv2?posInt(saved.q,10,1):10,cs:sv2?posInt(saved.cs,5,1)||5:5,csOn:saved.v===4?!!saved.csOn:false,agingOn:saved.v===4?!!saved.agingOn:false,agingN:sv2?posInt(saved.agingN,15,1):15,teams:{ambulance:posInt((saved.teams||{}).ambulance,1,1),firetruck:posInt((saved.teams||{}).firetruck,1,1),police:posInt((saved.teams||{}).police,1,1)},t:0,started:false,running:false,speed:400};
const csVal=()=>sim.csOn?sim.cs:0;
function persistSim(){LS.set('eb_sim',{v:4,csOn:sim.csOn,q:sim.q,cs:sim.cs,agingOn:sim.agingOn,agingN:sim.agingN,teams:sim.teams});}
let timer=null,cache=null,allCache=null,form=null,editId=null,goingEdit=false;
const ui={search:'',filter:'all',confirmDel:null,confirmClear:false,doneId:null};
let delTimer=null,clearTimer=null;

const TBL={medical:{small:30,medium:45,large:60},accident:{small:45,medium:70,large:90},fire:{small:60,medium:90,large:120}},ALPHA=0.5,MAX_MIN=1440;
const ratio=(ty,sz)=>TBL[ty][sz]/TBL[ty].small;
const round5=x=>Math.max(5,Math.round(x/5)*5);
const DEF_UNITS={accident:['ambulance','police'],fire:['firetruck','ambulance'],medical:['ambulance']};
/* exponential averaging: tau(n+1) = a*t(n) + (1-a)*tau(n), worked out in "small size" minutes */
const actOf=r=>okMin(r.act);
const expOf=r=>{const e=okMin(r.exp);return e!=null?e:r.burst;};
const realSt=r=>actOf(r)!=null?'done':'waiting';
/* learns only from real (actual) times of reports that arrived before ts */
function predict(type,size,ts){
  if(ts==null)ts=Date.now();
  const hist=S.reports.map((r,i)=>({r:r,i:i})).filter(x=>x.r.type===type&&x.r.id!==editId&&actOf(x.r)!=null&&x.r.ts<ts).sort((a,b)=>a.r.ts-b.r.ts||a.i-b.i);
  let tau=TBL[type].small;hist.forEach(x=>{tau=ALPHA*Math.max(1,actOf(x.r)/ratio(x.r.type,x.r.size))+(1-ALPHA)*tau;});
  return{val:Math.min(MAX_MIN,round5(tau*ratio(type,size))),n:hist.length,tau:tau};
}
const pad=n=>String(n).padStart(2,'0');
const hhmm=ts=>{const d=new Date(ts);return pad(d.getHours())+':'+pad(d.getMinutes());};
const fmt=x=>x==null?'—':String(Math.round(x*100)/100);

function minTs(){return S.reports.length?Math.min(...S.reports.map(r=>r.ts)):0;}
function arrOf(r){return Math.round((r.ts-minTs())/60000);}
function procs(){return S.reports.map((r,i)=>({id:r.id,sev:r.sev,arr:arrOf(r),burst:r.burst,idx:i}));}
function effAlgo(){if(sim.algo==='sjf'&&sim.pre)return'srtf';if(sim.algo==='prio'&&sim.pre)return'prioP';return sim.algo;}
const agingActive=()=>sim.algo==='prio'&&sim.agingOn;
function algoName(k){return ALGOS.find(a=>a.key===k).name;}
function algoLabel(){const k=effAlgo();return algoName(k)+(agingActive()?' + Aging':'')+(k==='rr'?' · q = '+sim.q:'')+(csVal()?' · CS = '+csVal():'')+' · '+UNITS.map(u=>sim.teams[u]).join('/');}
function unitsOf(r){return r.units&&r.units.length?r.units:DEF_UNITS[r.type];}
/* each agency has its own time: the type's required agency takes the full burst, any other one half of it */
const PRIMARY={fire:'firetruck',accident:'police',medical:'ambulance'};
function leadUnit(type){return PRIMARY[type];}
function autoUt(type,units,burst,u){return u===leadUnit(type,units)?burst:round5(burst/2);}
const okMin=v=>{const n=typeof v==='number'?v:(/^\d+$/.test(String(v==null?'':v).trim())?parseInt(v,10):NaN);return Number.isFinite(n)&&n>=1?n:null;};
function unitTimes(r){const us=unitsOf(r),o={};us.forEach(u=>{const m=r.ut?okMin(r.ut[u]):null;o[u]=m!=null?m:autoUt(r.type,us,r.burst,u);});return o;}
/* every agency is its own set of CPUs with its own ready queue */
function runSched(key,opts){
  const pr=procs(),ut=S.reports.map(unitTimes);
  const lanes=[],groups={},srv={};let total=0;
  /* fire first: when a report needs both, the ambulance joins its queue only at the minute the fire team starts on it */
  ['firetruck','ambulance','police'].forEach(u=>{
    const qarr={};
    const list=pr.filter(p=>ut[p.idx][u]!=null).map(p=>{let a=p.arr;
      if(u==='ambulance'&&groups.firetruck&&ut[p.idx].firetruck!=null){const fs=groups.firetruck.segs.filter(x=>x.id===p.id);if(fs.length){a=Math.min(...fs.map(x=>x.start));qarr[p.id]=a;}}
      return Object.assign({},p,{arr:a,burst:ut[p.idx][u]});});
    if(!list.length)return;
    const k=sim.teams[u],r=scheduleMulti(list,key,sim.q,opts,k);
    total=Math.max(total,r.total);
    groups[u]={segs:[].concat.apply([],r.servers),metrics:r.metrics,total:r.total,qarr:qarr};
    srv[u]={k:k,servers:r.servers};
  });
  UNITS.forEach(u=>{if(srv[u])srv[u].servers.forEach((sg,i)=>lanes.push({ag:u,n:i+1,k:srv[u].k,segments:sg}));});
  const g2={};UNITS.forEach(u=>{if(groups[u])g2[u]=groups[u];});
  const m={};let sw=0,st=0,mx=0,cw=0,cc=0;
  pr.forEach(p=>{let comp=p.arr;Object.keys(groups).forEach(u=>{const x=groups[u].metrics[p.id];if(x)comp=Math.max(comp,x.completion);});
    const tat=comp-p.arr,wt=tat-Math.max(...Object.values(ut[p.idx]));m[p.id]={completion:comp,tat:tat,wt:wt};sw+=wt;st+=tat;mx=Math.max(mx,wt);if(p.sev===1){cw+=wt;cc++;}});
  const n=pr.length;
  return{lanes:lanes,groups:g2,metrics:m,avgW:n?sw/n:0,avgT:n?st/n:0,maxW:mx,critW:cc?cw/cc:null,total:total};
}
function result(){if(!cache)cache=runSched(effAlgo(),{cs:csVal(),aging:agingActive()?sim.agingN:0});return cache;}
function allResults(){
  if(!allCache){const o={cs:csVal()};
    allCache=ALGOS.map(a=>({name:a.name,res:runSched(a.key,o)}));
    if(sim.agingOn){['prio','prioP'].forEach(k=>allCache.push({name:algoName(k)+' + Aging',res:runSched(k,{cs:csVal(),aging:sim.agingN})}));}
  }return allCache;
}
const activeAt=(segs,id,tm)=>segs.some(s=>s.id===id&&s.start<=tm&&tm<s.end);
function status(id){
  if(!sim.started)return'waiting';
  const r=result(),m=r.metrics[id];
  if(m&&m.completion<=sim.t)return'done';
  if(r.lanes.some(l=>activeAt(l.segments,id,sim.t)))return'processing';
  return'waiting';
}
function stopTimer(){if(timer){clearInterval(timer);timer=null;}sim.running=false;}
function resetSim(){stopTimer();sim.t=0;sim.started=false;cache=null;allCache=null;}

/* ---------- icons ---------- */
const IC={
siren:'<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M5 21h14v-3H5z"/><path d="M12 4V2M4.2 6.2 3 5M19.8 6.2 21 5M2 12h1M21 12h1"/>',
dashboard:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
add:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
reports:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
simulation:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
comparison:'<path d="M5 20V10M11 20V4M17 20v-7M3 20h18"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
accident:'<path d="M5 17h14v-5l-2-5H7l-2 5z"/><path d="M3 12h18"/><circle cx="7.5" cy="17" r="1.6"/><circle cx="16.5" cy="17" r="1.6"/>',
fire:'<path d="M12 22c4 0 7-2.7 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.3 3 7 7 7z"/>',
medical:'<path d="M20.8 8.6a5 5 0 0 0-8.8-3.2 5 5 0 0 0-8.8 3.2C3.2 14 12 20 12 20s8.8-6 8.8-11.4z"/><path d="M3.5 12h4l2-3 3 6 2-3h6"/>',
ambulance:'<path d="M3 17V7h11v10M14 10h4l3 3.5V17h-7"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/><path d="M8.5 9.5v4M6.5 11.5h4"/>',
firetruck:'<path d="M2 17v-6h12v6M14 12h4l3 3v2h-7"/><circle cx="6" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/><path d="M3 8l10-4M5 7.2l1 2M9 5.6l1 2"/>',
police:'<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z"/><path d="M12 8.5l1 2.2 2.3.3-1.7 1.6.4 2.4-2-1.2-2 1.2.4-2.4-1.7-1.6 2.3-.3z"/>',
pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',

note:'<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 12h8M8 16h6"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
play:'<path d="M7 4l13 8-13 8z"/>',pause:'<path d="M8 4v16M16 4v16"/>',
step:'<path d="M5 4l10 8-10 8z"/><path d="M19 4v16"/>',full:'<path d="M3 5l8 7-8 7zM13 5l8 7-8 7z"/>',
reset:'<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v5h5"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
alert:'<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',log:'<path d="M4 5h16M4 10h10M4 15h16M4 20h10"/>'
};
IC.lock='<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
IC.target='<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>';
IC.sidebar='<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M9.5 4v16"/>';
const ic=(n,c)=>'<svg class="ic '+(c||'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[n]+'</svg>';

/* ---------- small builders ---------- */
const sevBadge=s=>'<span class="badge sev'+s+'"><i class="dot d'+s+'"></i>'+t('sev'+s)+'</span>';
const stBadge=s=>'<span class="st st-'+s+'">'+t('st_'+s)+'</span>';
const typeCell=ty=>'<span class="tcell">'+ic(ty,'sm')+'<span>'+t('type_'+ty)+'</span></span>';
const ymd=ts=>{const d=new Date(ts);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());};
const dm=ts=>{const d=new Date(ts);return d.getDate()+'/'+(d.getMonth()+1);};
const multiDay=()=>new Set(S.reports.map(r=>ymd(r.ts))).size>1;
const arrCell=r=>'<span class="arr"><b>'+(multiDay()?'<span class="adate">'+dm(r.ts)+'</span> ':'')+hhmm(r.ts)+'</b><small>'+arrOf(r)+' '+t('min')+'</small></span>';
const unitTimesHtml=r=>{const tm=unitTimes(r);return'<span class="uicons ut">'+UNITS.filter(u=>tm[u]!=null).map(u=>'<span class="uic u-'+u+'" aria-label="'+t('unit_'+u)+' '+tm[u]+' '+t('min')+'">'+ic(u,'sm')+'<b dir="ltr">'+tm[u]+'</b></span>').join('')+'</span>';};
const unitIcons=us=>'<span class="uicons">'+(us||[]).map(u=>'<span class="uic u-'+u+'" aria-label="'+t('unit_'+u)+'">'+ic(u,'sm')+'<span class="sr">'+t('unit_'+u)+'</span></span>').join('')+'</span>';
const empty=(title,text,btn)=>'<section class="card emptyst"><div class="logo big">'+ic('siren')+'</div><h2>'+title+'</h2><p class="muted">'+text+'</p>'+(btn?'<a class="btn primary" href="#add">'+ic('add')+'<span>'+btn+'</span></a>':'')+'</section>';

/* ---------- Gantt ---------- */
const laneLabel=l=>t('unit_'+l.ag)+(l.k>1?' '+l.n:'');
function gantt(res,mini){
  const total=res.total;if(!total)return'';
  const cur=sim.started?sim.t:0;
  const ppm=mini?Math.max(4,Math.min(30,600/total)):Math.max(10,Math.min(48,900/total));
  const minW=Math.round(total*ppm);
  const pct=x=>(x/total*100)+'%';
  const sevOf={},pm={},ag=agingActive();S.reports.forEach(r=>sevOf[r.id]=r.sev);procs().forEach(p=>pm[p.id]=p);
  const rows=res.lanes.map(lane=>{
    const grp=res.groups[lane.ag];let blocks='';
    lane.segments.forEach(s=>{
      const end=mini?s.end:Math.min(s.end,cur);
      if(end<=s.start)return;
      const w=(end-s.start)*ppm;
      let cls,lbl;
      if(s.id===null){cls='gb idle';lbl=w>=44?t('idle'):'';}
      else if(s.id===CS_ID){cls='gb csb';lbl=w>=24?'CS':'';}
      else{const lv=ag?effPriAt(grp,pm[s.id],s.start):sevOf[s.id],up=lv<sevOf[s.id];cls='gb g'+lv+(up?' aged':'');lbl=w>=24?s.id+(up&&w>=40?' ↑':''):'';}
      let tip=(s.id===null?t('idle'):s.id===CS_ID?t('cs_short'):s.id)+' '+s.start+'–'+s.end;
      if(ag&&s.id&&s.id!==CS_ID){const lv=effPriAt(grp,pm[s.id],s.start);if(lv<sevOf[s.id])tip+=' · '+t('sev'+sevOf[s.id])+' → '+t('sev'+lv);}
      blocks+='<div class="'+cls+'" style="left:'+pct(s.start)+';width:'+pct(end-s.start)+'" aria-label="'+esc(tip)+'"'+(lbl?'':' title="'+esc(tip)+'"')+'>'+(lbl?'<span>'+esc(lbl)+'</span>':'')+'</div>';
    });
    if(!mini&&cur<total)blocks+='<div class="grest" style="left:'+pct(cur)+';width:'+pct(total-cur)+'"></div>';
    if(sim.started)blocks+='<div class="gcur" style="left:'+pct(cur)+'"></div>';
    return'<div class="glabel u-'+lane.ag+'">'+ic(lane.ag,'xs')+'<span>'+esc(laneLabel(lane))+'</span></div>'+'<div class="gbar'+(mini?' mini':'')+'">'+blocks+'</div>';
  }).join('');
  const steps=[1,2,5,10,15,20,30,60,120,240,480];
  const step=steps.find(s=>s*ppm>=30&&total/s<=2000)||Math.ceil(total/1200000)*600;
  let ticks='';
  for(let x=0;x<=total;x+=step){if(total-x<step*0.6&&x!==0&&x!==total)continue;ticks+='<span class="tk" style="left:'+pct(x)+'">'+x+'</span>';}
  if(total%step!==0)ticks+='<span class="tk" style="left:100%">'+total+'</span>';
  return'<div class="gwrap" dir="ltr"><div class="gin'+(res.lanes.length>1?' multi':'')+'" style="min-width:'+minW+'px">'+rows+'<div class="gaxis">'+ticks+'</div></div></div>';
}
const legend=()=>'<div class="legend" aria-label="'+t('legend')+'">'+[1,2,3,4].map(s=>'<span><i class="sw g'+s+'"></i>'+t('sev'+s)+'</span>').join('')+'<span><i class="sw idle"></i>'+t('idle')+'</span>'+(csVal()?'<span><i class="sw csb"></i>'+t('cs_short')+'</span>':'')+'</div>';

/* ---------- aging helpers (per agency group) ---------- */
function execBefore(grp,id,tau){let e=0;grp.segs.forEach(s=>{if(s.id===id&&s.start<tau)e+=Math.min(s.end,tau)-s.start;});return e;}
const qArr=(grp,p)=>grp.qarr&&grp.qarr[p.id]!=null?grp.qarr[p.id]:p.arr;
function effPriAt(grp,p,tau){const w=Math.max(0,tau-qArr(grp,p)-execBefore(grp,p.id,tau));return Math.max(1,p.sev-Math.floor(w/sim.agingN));}
function groupsOf(res,id){return Object.keys(res.groups).filter(k=>res.groups[k].metrics[id]);}
function agingEvents(res){
  const ev=[];
  procs().forEach(p=>groupsOf(res,p.id).forEach(k=>{const grp=res.groups[k],comp=grp.metrics[p.id].completion;let lv=p.sev;
    for(let tau=qArr(grp,p)+1;tau<comp&&lv>1;tau++){const e=effPriAt(grp,p,tau);if(e<lv){lv=e;ev.push({t:tau,o:1.5,k:'age',id:p.id,lv:lv,lane:t('unit_'+k)});}}}));
  return ev;
}
function agingImpact(res){
  const base=runSched(effAlgo(),{cs:csVal()});
  const ch=S.reports.filter(r=>base.metrics[r.id].completion!==res.metrics[r.id].completion);
  return'<div class="infobox agbox">'+ic('info','sm')+'<div><p><b>'+t('ag_title')+'</b></p>'+
  (ch.length?'<div class="qlist">'+ch.map(r=>'<span class="qid" dir="ltr">'+r.id+': '+base.metrics[r.id].completion+' → '+res.metrics[r.id].completion+'</span>').join('')+'</div>':'')+
  '<p class="muted">'+t('ag_avg')+': <b>'+fmt(base.avgW)+'</b> · '+t('ag_avg2')+': <b>'+fmt(res.avgW)+'</b></p></div></div>';
}
/* ---------- event log ---------- */
function events(res){
  const ev=[],pr=procs(),rr=effAlgo()==='rr';
  pr.forEach(p=>ev.push({t:p.arr,o:1,k:'arr',id:p.id,lane:''}));
  const seen={};
  res.lanes.forEach(lane=>{
    const L=laneLabel(lane),grp=res.groups[lane.ag],sg=lane.segments;
    sg.forEach((s,i)=>{
      if(s.id===null){ev.push({t:s.start,o:3,k:'idle',d:s.end-s.start,lane:L});return;}
      if(s.id===CS_ID){ev.push({t:s.start,o:2,k:'cs',id:s.to,lane:L});return;}
      const sk=lane.ag+'|'+s.id;
      ev.push({t:s.start,o:lane.ag==='firetruck'?3.8:4,k:seen[sk]?'resume':'start',id:s.id,lane:L});seen[sk]=1;
      if(grp.metrics[s.id].completion===s.end)ev.push({t:s.end,o:0,k:'done',id:s.id,lane:L});
      else{const nx=sg[i+1],by=nx?(nx.id===CS_ID?nx.to:nx.id):'';
        ev.push({t:s.end,o:0,k:rr?'quantum':'preempt',id:s.id,by:by||'?',lane:L});}
    });
  });
  {const g=res.groups.ambulance;if(g)Object.keys(g.qarr||{}).forEach(id=>ev.push({t:g.qarr[id],o:3.9,k:'ambready',id:id,lane:''}));}
  if(agingActive())agingEvents(res).forEach(e=>ev.push(e));
  pr.forEach(p=>{if(p.sev!==1)return;let first=Infinity;res.lanes.forEach(l=>l.segments.forEach(s=>{if(s.id===p.id&&s.start<first)first=s.start;}));
    if(first>p.arr+10)ev.push({t:p.arr+11,o:0.5,k:'late',id:p.id,lane:''});});
  ev.sort((a,b)=>a.t-b.t||a.o-b.o);
  ev.push({t:res.total,o:9,k:'end',lane:''});
  return ev;
}
function logHtml(res){
  if(!sim.started)return'<p class="muted">'+t('log_empty')+'</p>';
  const ev=events(res).filter(e=>e.t<=sim.t&&(e.k!=='end'||sim.t>=res.total));
  return'<ol class="log">'+ev.map(e=>'<li class="ev ev-'+e.k+'"><span class="evt" dir="ltr">t = '+e.t+'</span><span>'+(e.lane?'<b class="evl">'+esc(e.lane)+'</b> ':'')+esc(t('ev_'+e.k,{id:e.id,by:e.by,d:e.d,lv:e.lv}))+'</span></li>').join('')+'</ol>';
}

/* ---------- visuals ---------- */
const VT={ar:{
util_title:'نسبة انشغال كل فريق',util_upto:'حتى الدقيقة',busy:'شغال',cs_part:'تبديل',idle_part:'فاضي',
teams_title:'تأثير عدد الفرق على متوسط الانتظار',teams_x:'عدد الفرق',
arr_title:'توقيت وصول البلاغات',fleet_title:'الفرق أثناء المحاكاة',fleet_free:'فاضي',vc_reports:'بلاغات طالباها',vc_teams:'عدد الفرق'
},en:{
util_title:'Utilization of each team',util_upto:'up to minute',busy:'Busy',cs_part:'Switching',idle_part:'Idle',
teams_title:'Effect of the number of teams on average waiting',teams_x:'Number of teams',
arr_title:'Arrival times',fleet_title:'Teams during the simulation',fleet_free:'Free',vc_reports:'Reports needing it',vc_teams:'Teams'
}};
Object.keys(VT).forEach(l=>Object.assign(T[l],VT[l]));

/* SVG line / step chart drawn at real pixel size */
const CH={};let chSeq=0;
function fig(spec,h){const id='c'+(++chSeq);CH[id]=spec;return'<div class="fig" style="height:'+h+'px" data-chart="'+id+'"></div>';}
function niceMax(v){if(v<=0)return 1;const p=Math.pow(10,Math.floor(Math.log10(v))),n=v/p;return(n<=1?1:n<=2?2:n<=5?5:10)*p;}
function drawLine(el,sp){
  const W=el.clientWidth,H=el.clientHeight;if(!W||!H)return;
  const narrow=W<420,pl=narrow?30:40,pr=14,pt=14,pb=30;
  const n=sp.xs.length,raw=Math.max(1,...sp.series.map(s=>Math.max(0,...s.values)));
  const ymax=sp.int?Math.max(1,Math.ceil(raw/4))*4:niceMax(raw);
  const X=i=>pl+(n<=1?0:i*(W-pl-pr)/(n-1)),Y=v=>pt+(H-pt-pb)*(1-v/ymax);
  let g='';
  for(let k=0;k<=4;k++){const v=ymax*k/4,y=Y(v);g+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'" class="gl"/><text x="'+(pl-6)+'" y="'+(y+4)+'" class="ax" text-anchor="end">'+(Math.round(v*10)/10)+'</text>';}
  const every=Math.max(1,Math.ceil(n/(narrow?6:12)));
  sp.xs.forEach((x,i)=>{if(i%every===0||i===n-1)g+='<text x="'+X(i)+'" y="'+(H-10)+'" class="ax" text-anchor="middle">'+x+'</text>';});
  sp.series.forEach(s=>{
    let d='';
    s.values.forEach((v,i)=>{if(sp.step&&i>0)d+='L'+X(i)+','+Y(s.values[i-1]);d+=(i?'L':'M')+X(i)+','+Y(v);});
    if(sp.area)g+='<path d="'+d+'L'+X(n-1)+','+Y(0)+'L'+X(0)+','+Y(0)+'Z" style="fill:'+s.color+';opacity:.18"/>';
    g+='<path d="'+d+'" style="fill:none;stroke:'+s.color+';stroke-width:2.2;stroke-linejoin:round"/>';
    if(sp.dots)s.values.forEach((v,i)=>{g+='<circle cx="'+X(i)+'" cy="'+Y(v)+'" r="3.5" style="fill:'+s.color+'"><title>'+esc(s.name)+': '+fmt(v)+'</title></circle>';});
  });
  if(sp.cursor!=null){const cx=X(sp.cursor);g+='<line x1="'+cx+'" x2="'+cx+'" y1="'+pt+'" y2="'+(H-pb)+'" class="cur"/>';}
  el.innerHTML='<svg style="direction:ltr" width="'+W+'" height="'+H+'" role="img" aria-label="'+esc(sp.label||'')+'">'+g+'</svg>';
}
function drawCharts(){Object.keys(CH).forEach(id=>{const el=document.querySelector('[data-chart="'+id+'"]');if(!el){delete CH[id];return;}drawLine(el,CH[id]);watchBox(el);});layoutStrip();}
const boxRO=typeof ResizeObserver==='function'?new ResizeObserver(es=>es.forEach(e=>{const el=e.target;if(!el.isConnected)return;if(el.classList.contains('astrip'))layoutStrip();else if(CH[el.dataset.chart])drawLine(el,CH[el.dataset.chart]);})):null;
function watchBox(el){if(boxRO&&!el._ro){el._ro=1;boxRO.observe(el);}}
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',()=>layoutStrip());
let rsT=null;window.addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(drawCharts,120);});

function donut(parts,center,size){
  const tot=parts.reduce((a,p)=>a+p.v,0)||1,r=42,c=2*Math.PI*r;let off=0,arcs='';
  parts.forEach(p=>{const len=p.v/tot*c;if(len>0)arcs+='<circle r="'+r+'" cx="60" cy="60" fill="none" stroke-width="16" style="stroke:'+p.color+'" stroke-dasharray="'+len+' '+(c-len)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 60 60)"><title>'+esc(p.name)+': '+p.v+'</title></circle>';off+=len;});
  return'<svg class="donut" viewBox="0 0 120 120" width="'+(size||120)+'" height="'+(size||120)+'" role="img" aria-label="'+esc(parts.map(p=>p.name+' '+p.v).join(', '))+'"><circle r="'+r+'" cx="60" cy="60" fill="none" stroke-width="16" style="stroke:var(--raised)"/>'+arcs+'<text x="60" y="66" text-anchor="middle" class="dc">'+center+'</text></svg>';
}
const legendRow=parts=>'<div class="legend">'+parts.map(p=>'<span><i class="sw" style="background:'+p.color+'"></i>'+p.name+' <b>'+p.v+'</b></span>').join('')+'</div>';

/* ---- run intervals of a report across all lanes (merged) ---- */
function runIntervals(res,id,upto){
  const iv=[];res.lanes.forEach(l=>l.segments.forEach(s=>{if(s.id===id){const e=Math.min(s.end,upto);if(e>s.start)iv.push([s.start,e]);}}));
  iv.sort((a,b)=>a[0]-b[0]);const out=[];iv.forEach(x=>{const l=out[out.length-1];if(l&&x[0]<=l[1])l[1]=Math.max(l[1],x[1]);else out.push(x.slice());});return out;
}
/* comparison visuals */
const LINE_COLORS=['var(--s1)','var(--s2)','var(--s3)','var(--s4)','var(--orange)','var(--muted)'];
function teamsSweep(){
  const pr=procs(),xs=[1,2,3,4,5],o={cs:csVal()};
  const series=ALGOS.map((a,ai)=>({name:a.name,color:LINE_COLORS[ai],values:xs.map(k=>{
    const keep=Object.assign({},sim.teams);UNITS.forEach(u=>sim.teams[u]=k);const v=runSched(a.key,o).avgW;sim.teams=keep;return v;})}));
  return'<section class="card"><h2>'+t('teams_title')+'</h2>'+
  '<div class="legend">'+series.map(s=>'<span dir="ltr"><i class="sw" style="background:'+s.color+'"></i>'+s.name+'</span>').join('')+'</div>'+
  fig({xs:xs,series:series,dots:true,label:t('teams_title')},240)+'<p class="muted small center">'+t('teams_x')+'</p></section>';
}
/* dashboard visuals */
function arrivalStrip(){
  const pr=procs(),mx=Math.max(1,...pr.map(p=>p.arr)),by={};
  const dots=pr.map(p=>{const k=p.arr;by[k]=(by[k]||0)+1;const r=S.reports[p.idx];
    return'<span class="adot g'+r.sev+'" style="left:'+(p.arr/mx*100)+'%;bottom:'+(8+(by[k]-1)*18)+'px" aria-label="'+p.id+' · '+hhmm(r.ts)+' · t = '+p.arr+'">'+p.id+'</span>';}).join('');
  const h=Math.max(...Object.values(by))*18+30,t0=minTs();
  return'<section class="card"><h2>'+t('arr_title')+'</h2><div class="astrip" dir="ltr" style="height:'+h+'px">'+dots+'</div><div class="aaxis" dir="ltr"><span><b>'+hhmm(t0)+'</b>0 '+t('min')+'</span><span><b>'+hhmm(t0+mx*60000)+'</b>'+mx+' '+t('min')+'</span></div></section>';
}

function layoutStrip(){
  const box=document.querySelector('.astrip');if(!box||!box.clientWidth)return;
  const rows=[];
  [...box.children].map((el,i)=>({el:el,i:i,x:el.offsetLeft,w:el.offsetWidth})).sort((a,b)=>a.x-b.x||a.i-b.i).forEach(d=>{
    const l=d.x-d.w/2;let k=0;while(k<rows.length&&l<rows[k]+2)k++;rows[k]=l+d.w;d.el.style.bottom=(8+k*18)+'px';});
  box.style.height=(rows.length*18+30)+'px';watchBox(box);
}

/* isometric 3D vehicle cards that tilt toward the pointer */
/* light theme: the 3D vehicles swap their bright paints for the earthy palette (dark keeps the original paints) */
const IV_LIGHT={'#D45A6C':'#B64F56','#D0566A':'#B64F56','#B84557':'#9B3D44','#F1D27C':'#D4B25E','#F7E3A1':'#F6EED4','#9EC3E8':'#6A97C6','#4356A0':'#517497','#E6E9F3':'#E2ECF5','#5F8FE0':'#517497','#E2566C':'#B64F56','#9CC0FF':'#1F6FFF','#FF9AA8':'#FF1F3D'};
const IV_SH={'':1,'106':1.06,'93':0.93,'78':0.78};
(function(){try{const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];let css='';
  Object.keys(IV_LIGHT).forEach(k=>Object.keys(IV_SH).forEach(sk=>{const b=IV_SH[sk];css+='[data-eb=light] .iv'+k.slice(1)+sk+'{fill:rgb('+hex(IV_LIGHT[k]).map(v=>Math.min(255,Math.round(v*b))).join(',')+')}';}));
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);}catch(e){}})();
function isoVehicle(kind){
  const S=12,c30=0.866;let prims=[];const pts=[];
  const P=(x,y,z)=>{const q=[(x-z)*c30*S,(x+z)*0.5*S-y*S];pts.push(q);return q;};
  const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  const sh=(h,b)=>'rgb('+hex(h).map(v=>Math.min(255,Math.round(v*b))).join(',')+')';
  const ivc=(col,b)=>IV_LIGHT[col]?'iv'+col.slice(1)+(b&&b!==1?String(Math.round(b*100)):''):'';
  const poly=(arr,fill,extra,cls)=>{let ex=extra||'';if(cls){ex=/class="/.test(ex)?ex.replace('class="','class="'+cls+' '):ex+' class="'+cls+'"';}
    prims.push('<polygon points="'+arr.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')+'" fill="'+fill+'" stroke="rgba(20,22,35,.18)" stroke-width=".6" stroke-linejoin="round"'+ex+'/>');};
  /* the white ambulance body gets classes so the light theme can tint it cream */
  const box=(x0,x1,y0,y1,z0,z1,col)=>{const wb=col==='#F2F4F9';
    poly([P(x0,y1,z0),P(x1,y1,z0),P(x1,y1,z1),P(x0,y1,z1)],sh(col,1.06),wb?' class="vwb0"':'',ivc(col,1.06));
    poly([P(x0,y0,z1),P(x1,y0,z1),P(x1,y1,z1),P(x0,y1,z1)],sh(col,0.93),wb?' class="vwb1"':'',ivc(col,0.93));
    poly([P(x1,y0,z0),P(x1,y0,z1),P(x1,y1,z1),P(x1,y1,z0)],sh(col,0.78),wb?' class="vwb2"':'',ivc(col,0.78));};
  const side=(x0,x1,y0,y1,z,col)=>poly([P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)],col,'',ivc(col));
  const front=(x,z0,z1,y0,y1,col)=>poly([P(x,y0,z0),P(x,y0,z1),P(x,y1,z1),P(x,y1,z0)],col,'',ivc(col));
  const wheel=(cx,z,r)=>{const ring=(rr,col)=>{const a=[];for(let k=0;k<20;k++){const t=k/20*Math.PI*2;a.push(P(cx+Math.cos(t)*rr,0.8+Math.sin(t)*rr,z));}poly(a,col);};ring(r,'#171923');ring(r*0.45,'#AEB3CC');};
  const lights=(x0,x1,y,z0,z1)=>{const m=(z0+z1)/2;box(x0,x1,y,y+0.5,z0,m-0.1,'#5F8FE0');box(x0,x1,y,y+0.5,m+0.1,z1,'#E2566C');
    prims.push('<g class="vlight">');poly([P(x0,y+0.5,z0),P(x1,y+0.5,z0),P(x1,y+0.5,m-0.1),P(x0,y+0.5,m-0.1)],'#9CC0FF',' class="lb2"',ivc('#9CC0FF'));poly([P(x0,y+0.5,m+0.1),P(x1,y+0.5,m+0.1),P(x1,y+0.5,z1),P(x0,y+0.5,z1)],'#FF9AA8',' class="lr2"',ivc('#FF9AA8'));prims.push('</g>');};
  const glass='#9EC3E8';
  if(kind==='ambulance'){
    box(0,6,0.8,4.6,0,3.2,'#F2F4F9');box(6,8.4,0.8,3.6,0,3.2,'#F2F4F9');
    side(0,8.4,1.8,2.25,3.2,'#D45A6C');side(2.8,3.2,2.75,3.95,3.2,'#D45A6C');side(2.4,3.6,3.15,3.55,3.2,'#D45A6C');
    side(6.4,7.9,2.4,3.3,3.2,glass);side(0.6,1.7,3.2,4.0,3.2,glass);
    front(8.4,0.35,2.85,2.4,3.35,glass);front(8.4,0,3.2,1.8,2.25,'#D45A6C');front(8.4,0.3,0.8,1.15,1.5,'#F7E3A1');front(8.4,2.4,2.9,1.15,1.5,'#F7E3A1');
    wheel(1.6,3.25,0.8);wheel(6.9,3.25,0.8);lights(4.4,5.6,4.6,0.4,2.8);
  }else if(kind==='firetruck'){
    box(0,8,0.8,4,0,3.2,'#D0566A');box(8,10.4,0.8,4.2,0,3.2,'#D0566A');
    side(0,10.4,1.55,1.9,3.2,'#F1D27C');side(8.4,9.9,2.7,3.8,3.2,glass);[0.6,2.6,4.6].forEach(x=>side(x,x+1.6,2.3,3.5,3.2,'#B84557'));
    front(10.4,0.35,2.85,2.8,3.9,glass);front(10.4,0,3.2,1.55,1.9,'#F1D27C');front(10.4,0.3,0.8,1.1,1.45,'#F7E3A1');front(10.4,2.4,2.9,1.1,1.45,'#F7E3A1');
    box(0.4,7.6,4,4.25,0.6,0.85,'#C9CEDC');box(0.4,7.6,4,4.25,2.35,2.6,'#C9CEDC');for(let x=0.8;x<7.5;x+=0.9)box(x,x+0.18,4,4.2,0.85,2.35,'#C9CEDC');
    wheel(1.5,3.25,0.8);wheel(3.4,3.25,0.8);wheel(8.9,3.25,0.8);lights(8.6,9.8,4.2,0.4,2.8);
  }else{
    box(0,8,0.75,2.2,0,3.0,'#4356A0');box(2.2,6,2.2,3.4,0.3,2.7,'#4356A0');
    side(2.3,5.9,1.0,2.1,3.0,'#E6E9F3');side(2.6,4.0,2.35,3.25,2.7,glass);side(4.2,5.6,2.35,3.25,2.7,glass);
    front(6,0.45,2.55,2.35,3.25,glass);front(8,0.3,0.8,1.3,1.65,'#F7E3A1');front(8,2.2,2.7,1.3,1.65,'#F7E3A1');
    wheel(1.6,3.05,0.75);wheel(6.4,3.05,0.75);lights(3.4,4.8,3.4,0.6,2.4);
  }
  const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),mnx=Math.min(...xs)-4,mny=Math.min(...ys)-4,w=Math.max(...xs)-mnx+4,h=Math.max(...ys)-mny+4;
  return'<svg class="vsvg" viewBox="'+mnx.toFixed(1)+' '+mny.toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1)+'" aria-hidden="true"><ellipse cx="'+(mnx+w/2).toFixed(1)+'" cy="'+(mny+h-6).toFixed(1)+'" rx="'+(w*0.42).toFixed(1)+'" ry="7" fill="rgba(0,0,0,.22)"/>'+prims.join('')+'</svg>';
}
function vehicleCards(){
  const uc={};UNITS.forEach(u=>uc[u]=0);S.reports.forEach(r=>unitsOf(r).forEach(u=>{if(u in uc)uc[u]++;}));
  return'<div class="vcards">'+UNITS.map(u=>'<div class="vcard u-'+u+'" tabindex="-1"><div class="vtilt"><div class="vshine"></div><div class="vart">'+isoVehicle(u)+'</div><div class="vinfo"><b>'+t('unit_'+u)+'</b><span>'+t('vc_reports')+': <b>'+uc[u]+'</b></span>'+'<span>'+t('vc_teams')+': <b>'+sim.teams[u]+'</b></span>'+'</div></div></div>').join('')+'</div>';
}
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.vcard');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  const tl=c.querySelector('.vtilt');tl.style.transform='rotateX('+((0.5-y)*16).toFixed(1)+'deg) rotateY('+((x-0.5)*20).toFixed(1)+'deg)';c.style.setProperty('--mx',(x*100).toFixed(0)+'%');c.style.setProperty('--my',(y*100).toFixed(0)+'%');c.classList.add('hot');});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.vcard');if(!c||(e.relatedTarget&&c.contains(e.relatedTarget)))return;c.querySelector('.vtilt').style.transform='';c.classList.remove('hot');});

/* animated emergency street scene (original drawing, decorative) */
function scene(){
  const bld=[[0,60,70],[80,40,50],[140,75,60],[210,30,80],[300,55,55],[365,20,70],[445,65,60],[515,35,85],[610,50,60],[680,25,75],[765,60,55],[830,40,70],[910,70,60],[980,30,80],[1070,55,60],[1140,35,70]];
  let city='';
  /* the skyline repeats every 1200 units so the scene can widen without stretching */
  [0,1200,2400].forEach((ox,k)=>bld.forEach(([x0,y,w],i0)=>{const x=x0+ox,i=i0+k*16;const top=20+y;city+='<rect x="'+x+'" y="'+top+'" width="'+w+'" height="'+(120-top)+'" rx="3" class="sc-b'+(i%2)+' sc-t'+(i%3)+'"/>';
    for(let wy=top+10;wy<108;wy+=16)for(let wx=x+9;wx<x+w-12;wx+=16){const lit=(i*7+wx+wy)%5===0;city+='<rect x="'+wx+'" y="'+wy+'" width="7" height="8" rx="1" class="sc-w'+(lit?' lit d'+((wx+wy)%3):'')+'"/>';}}));
  const wheel=(cx,cy)=>'<g class="sc-wheel" style="transform-origin:'+cx+'px '+cy+'px"><circle cx="'+cx+'" cy="'+cy+'" r="9" class="sc-tire"/><circle cx="'+cx+'" cy="'+cy+'" r="4" class="sc-hub"/><path d="M'+(cx-4)+' '+cy+'h8M'+cx+' '+(cy-4)+'v8" class="sc-spoke"/></g>';
  const bar=(x,y)=>'<rect x="'+x+'" y="'+y+'" width="22" height="6" rx="2" class="sc-bar"/><circle cx="'+(x+5)+'" cy="'+(y+3)+'" r="5" class="sc-lr"/><circle cx="'+(x+17)+'" cy="'+(y+3)+'" r="5" class="sc-lb"/>';
  const amb='<g><rect x="0" y="14" width="104" height="40" rx="6" class="sc-amb"/><path d="M104 26h22l14 14v14h-36z" class="sc-amb"/><path d="M108 30h16l9 10h-25z" class="sc-glass"/><rect x="0" y="38" width="140" height="6" class="sc-stripe1"/><path d="M45 22h8v8h8v8h-8v8h-8v-8h-8v-8h8z" class="sc-cross"/>'+bar(40,7)+'<rect x="134" y="44" width="6" height="4" rx="1" class="sc-head"/>'+wheel(26,56)+wheel(114,56)+'</g>';
  const fire='<g><rect x="0" y="18" width="150" height="36" rx="5" class="sc-fire"/><path d="M150 18h22l14 16v20h-36z" class="sc-fire"/><path d="M154 23h15l10 12h-25z" class="sc-glass"/><rect x="0" y="40" width="186" height="5" class="sc-stripe2"/><path d="M8 12h120M8 6h120M14 6v6M30 6v6M46 6v6M62 6v6M78 6v6M94 6v6M110 6v6M126 6v6" class="sc-ladder"/>'+bar(155,11)+'<rect x="180" y="45" width="6" height="4" rx="1" class="sc-head"/>'+wheel(26,56)+wheel(52,56)+wheel(160,56)+'</g>';
  const pol='<g><path d="M0 40c0-6 4-10 10-10h22l18-14h44l20 14h14c6 0 10 4 10 10v14H0z" class="sc-pol"/><path d="M38 30l14-10h18v10zM76 20h16l14 10H76z" class="sc-glass"/><rect x="40" y="33" width="58" height="17" rx="2" class="sc-door"/>'+bar(55,9)+'<rect x="132" y="40" width="6" height="4" rx="1" class="sc-head"/>'+wheel(26,56)+wheel(110,56)+'</g>';
  /* daytime layer (light theme): sky, sun, clouds; fades in over the night scene */
  const cl=(x,y,k)=>'<g transform="translate('+x+','+y+') scale('+k+')"><ellipse cx="0" cy="10" rx="34" ry="11" class="sc-cloud"/><circle cx="-12" cy="4" r="12" class="sc-cloud"/><circle cx="8" cy="0" r="16" class="sc-cloud"/><circle cx="24" cy="7" r="10" class="sc-cloud"/></g>';
  let clouds='';[0,1200,2400,3600].forEach(o=>{clouds+=cl(o+120,26,1)+cl(o+430,14,.8)+cl(o+760,34,1.15)+cl(o+1040,18,.7);});
  /* night sky (dark theme): twinkling stars behind the buildings and a shooting star now and then */
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
  let stars='';for(let k=0;k<72;k++){const x=(rnd()*3600).toFixed(0),y=(4+rnd()*34).toFixed(1),r=(0.6+rnd()*1.1).toFixed(2);
    stars+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="sc-star" style="animation-duration:'+(2.6+rnd()*3.4).toFixed(1)+'s;animation-delay:-'+(rnd()*6).toFixed(1)+'s"/>';}
  const night='<defs><linearGradient id="scMet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF6D8" stop-opacity="0"/><stop offset="1" stop-color="#FFF6D8"/></linearGradient><mask id="scMoonM" maskUnits="userSpaceOnUse" x="-30" y="0" width="60" height="70"><circle cx="0" cy="34" r="16" fill="#fff"/><circle cx="7" cy="29" r="14" fill="#000"/></mask></defs>'+
    '<g class="sc-night"><g class="sc-moonwrap" transform="translate(1090,0)"><g class="sc-moon"><circle cx="0" cy="34" r="27" class="sc-moonhalo"/><circle cx="0" cy="34" r="16" class="sc-moondisk" mask="url(#scMoonM)"/></g></g>'+stars+'<g class="sc-metwrap" transform="translate(700,0)"><g class="sc-meteor"><rect x="-46" y="-0.8" width="46" height="1.6" rx="0.8" fill="url(#scMet)"/><circle cx="0" cy="0" r="1.4" fill="#FFF6D8"/></g></g></g>';
  const day='<defs><linearGradient id="scSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7EC8F2"/><stop offset="1" stop-color="#DFF1FB"/></linearGradient></defs>'+
    '<g class="sc-day"><rect x="0" y="0" width="3600" height="125" fill="url(#scSky)"/><g class="sc-sunwrap" transform="translate(1090,0)"><circle cx="0" cy="34" r="26" class="sc-sunglow"/><circle cx="0" cy="34" r="16" class="sc-sun"/></g><g class="sc-clouds">'+clouds+'</g></g>';
  return'<div class="scene" aria-hidden="true"><svg viewBox="0 0 1200 160" preserveAspectRatio="xMinYMax slice" dir="ltr">'+day+night+
  '<g class="sc-city">'+city+'</g><rect x="0" y="120" width="3600" height="40" class="sc-road"/><line x1="0" y1="140" x2="3600" y2="140" class="sc-lane"/>'+
  '<g class="sc-car c1"><g transform="translate(0,66)">'+amb+'</g></g>'+
  '<g class="sc-car c2"><g transform="translate(0,66)">'+fire+'</g></g>'+
  '<g class="sc-car c3"><g transform="translate(0,66)">'+pol+'</g></g></svg></div>';
}

/* keep the scene at a fixed scale: the view widens with the box instead of zooming */
function fitScene(el){const svg=el.querySelector('svg'),w=el.clientWidth,h=el.clientHeight;if(!svg||!w||!h)return;
  const vw=Math.min(3600,Math.max(400,Math.round(w*160/h)));if(el._vw===vw)return;el._vw=vw;
  svg.setAttribute('viewBox','0 0 '+vw+' 160');{const sun=svg.querySelector('.sc-sunwrap');if(sun)sun.setAttribute('transform','translate('+(vw-110)+',0)');const moon=svg.querySelector('.sc-moonwrap');if(moon)moon.setAttribute('transform','translate('+(vw-110)+',0)');const met=svg.querySelector('.sc-metwrap');if(met)met.setAttribute('transform','translate('+Math.round(vw*0.45)+',0)');}
  /* cars keep driving while the box resizes; their route is re-fitted once it settles, from where they are */
  if(!el._cars)runCars(el,vw);else{clearTimeout(el._dt);el._dt=setTimeout(()=>runCars(el,el._vw),300);}}
const calmMotion=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function runCars(el,vw){el._cars=1;if(calmMotion()||!Element.prototype.animate)return;
  const to=vw+60,span=to+220,dur=14000*span/1480;
  el.querySelectorAll('.sc-car').forEach((c,i)=>{let f=i/3;const o=c._a;
    if(o){const ct=o.currentTime||0;f=(-220+o._span*((ct%o._dur)/o._dur)+220)/span;o.cancel();}
    const a=c.animate([{transform:'translateX(-220px)'},{transform:'translateX('+to+'px)'}],{duration:dur,iterations:Infinity});
    a.currentTime=((f%1)+1)%1*dur;a._dur=dur;a._span=span;c._a=a;});}
const scRO=typeof ResizeObserver==='function'?new ResizeObserver(es=>es.forEach(e=>fitScene(e.target))):null;
function hookScenes(){document.querySelectorAll('.scene').forEach(el=>{if(scRO&&!el._ro){el._ro=1;scRO.observe(el);}fitScene(el);});}
/* fleet strip: one vehicle per team, moving only while the simulation runs */
function vehSvg(kind){
  const wheel=(cx,cy)=>'<g class="sc-wheel" style="transform-origin:'+cx+'px '+cy+'px"><circle cx="'+cx+'" cy="'+cy+'" r="9" class="sc-tire"/><circle cx="'+cx+'" cy="'+cy+'" r="4" class="sc-hub"/><path d="M'+(cx-4)+' '+cy+'h8M'+cx+' '+(cy-4)+'v8" class="sc-spoke"/></g>';
  const bar=(x,y)=>'<rect x="'+x+'" y="'+y+'" width="22" height="6" rx="2" class="sc-bar"/><circle cx="'+(x+5)+'" cy="'+(y+3)+'" r="5" class="sc-lr"/><circle cx="'+(x+17)+'" cy="'+(y+3)+'" r="5" class="sc-lb"/>';
  if(kind==='firetruck')return'<svg class="vveh" viewBox="-2 0 192 68" aria-hidden="true"><rect x="0" y="18" width="150" height="36" rx="5" class="sc-fire"/><path d="M150 18h22l14 16v20h-36z" class="sc-fire"/><path d="M154 23h15l10 12h-25z" class="sc-glass"/><rect x="0" y="40" width="186" height="5" class="sc-stripe2"/><path d="M8 12h120M8 6h120M14 6v6M30 6v6M46 6v6M62 6v6M78 6v6M94 6v6M110 6v6M126 6v6" class="sc-ladder"/>'+bar(155,11)+'<rect x="180" y="45" width="6" height="4" rx="1" class="sc-head"/>'+wheel(26,56)+wheel(52,56)+wheel(160,56)+'</svg>';
  if(kind==='police')return'<svg class="vveh" viewBox="-2 0 148 68" aria-hidden="true"><path d="M0 40c0-6 4-10 10-10h22l18-14h44l20 14h14c6 0 10 4 10 10v14H0z" class="sc-pol"/><path d="M38 30l14-10h18v10zM76 20h16l14 10H76z" class="sc-glass"/><rect x="40" y="33" width="58" height="17" rx="2" class="sc-door"/>'+bar(55,9)+'<rect x="132" y="40" width="6" height="4" rx="1" class="sc-head"/>'+wheel(26,56)+wheel(110,56)+'</svg>';
  return'<svg class="vveh" viewBox="-2 0 146 68" aria-hidden="true"><rect x="0" y="14" width="104" height="40" rx="6" class="sc-amb"/><path d="M104 26h22l14 14v14h-36z" class="sc-amb"/><path d="M108 30h16l9 10h-25z" class="sc-glass"/><rect x="0" y="38" width="140" height="6" class="sc-stripe1"/><path d="M45 22h8v8h8v8h-8v8h-8v-8h-8v-8h8z" class="sc-cross"/>'+bar(40,7)+'<rect x="134" y="44" width="6" height="4" rx="1" class="sc-head"/>'+wheel(26,56)+wheel(114,56)+'</svg>';
}
function fleetHtml(){return'<section class="card fleet" id="fleet" aria-label="'+t('fleet_title')+'"><div class="lanes"></div><div class="road"><span class="lanemark"></span></div></section>';}
function updateFleet(){
  const el=document.getElementById('fleet');if(!el)return;
  const res=result(),cur=sim.started?sim.t:0,box=el.querySelector('.lanes');
  const sig=res.lanes.map(l=>l.ag+l.n).join(',')+'|'+S.lang;
  const tyOf={};S.reports.forEach(r=>tyOf[r.id]=r);
  const info=res.lanes.map(l=>{const sg=sim.started&&cur<res.total?l.segments.find(s=>s.start<=cur&&cur<s.end):null;
    let st='off',lbl=sim.started?t('fleet_free'):'—',sev=0,kind=l.ag;
    if(sg&&sg.id===CS_ID){st='cs';lbl=t('cs_short');}
    else if(sg&&sg.id){st='busy';lbl=sg.id;sev=tyOf[sg.id].sev;}
    else if(sim.started)st='free';
    return{l:l,st:st,lbl:lbl,sev:sev,kind:kind};});
  if(el.dataset.sig!==sig){el.dataset.sig=sig;
    box.innerHTML=info.map((x,i)=>'<div class="flane" data-i="'+i+'"><div class="lname">'+ic(x.l.ag,'xs')+'<span>'+esc(laneLabel(x.l))+'</span></div><div class="bub"><i class="dot"></i><span></span></div><div class="veh" data-kind="'+x.kind+'">'+vehSvg(x.kind)+'</div></div>').join('');}
  info.forEach((x,i)=>{const ln=box.children[i];if(!ln)return;
    ln.className='flane '+x.st;
    const v=ln.querySelector('.veh');if(v.dataset.kind!==x.kind){v.dataset.kind=x.kind;v.innerHTML=vehSvg(x.kind);}
    ln.querySelector('.bub span').textContent=x.lbl;ln.querySelector('.bub .dot').className='dot'+(x.sev?' d'+x.sev:'');});
  el.classList.toggle('running',sim.running);
}

document.addEventListener('mousedown',e=>{const f=e.target.closest&&e.target.closest('.nfield');if(f&&e.target.tagName!=='INPUT'&&!e.target.closest('.narr')){const i=f.querySelector('input');if(i){e.preventDefault();i.focus();i.select();}}});

/* utilization shown inline inside the Gantt card */
function utilInline(res){
  const cur=sim.started?sim.t:0,T=sim.started&&cur>0?cur:res.total;
  const items=res.lanes.map(l=>{let busy=0,cs=0;l.segments.forEach(s=>{const e=Math.min(s.end,T);if(e<=s.start)return;if(s.id===CS_ID)cs+=e-s.start;else if(s.id!==null)busy+=e-s.start;});
    const idle=Math.max(0,T-busy-cs),pc=T?Math.round(busy/T*100):0;
    const parts=[{name:t('busy'),v:busy,color:'var(--ok)'},{name:t('cs_part'),v:cs,color:'var(--csc)'},{name:t('idle_part'),v:idle,color:'var(--hatch)'}];
    return'<div class="uitem2">'+donut(parts,pc+'%',58)+'<span>'+ic(l.ag,'xs')+esc(laneLabel(l))+'</span></div>';}).join('');
  return'<div class="utilrow"><div class="utilhead"><span class="klabel">'+t('util_title')+'</span><span class="ksub">'+t('util_upto')+' '+T+'</span></div><div class="utils">'+items+'</div></div>';
}

/* ---------- views ---------- */
const ROUTES=['dashboard','add','reports','simulation','comparison'];
const route=()=>{const h=location.hash.replace('#','');return ROUTES.includes(h)?h:'dashboard';};
function tableHead(cols){return'<thead><tr>'+cols.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead>';}

/* every algorithm tied on the best value (compared after rounding to 2 decimals); none flagged when all are equal */
function tied(all,get0){const get=x=>{const v=get0(x);return v==null?null:Math.round(v*100)/100;};const xs=all.filter(x=>get(x)!=null);if(!xs.length)return null;
  const v=Math.min(...xs.map(get)),w=xs.filter(x=>get(x)===v);
  return{v:v,w:w,eq:xs.length>1&&w.length===xs.length};}
const tiedName=b=>b.eq?t('all_equal'):b.w.map(x=>x.name).join('\n');
function vDashboard(){
  if(!S.reports.length)return scene()+empty(t('empty_title'),t('empty_text'),t('add_first'));
  const total=S.reports.length,st={};S.reports.forEach(r=>st[r.id]=realSt(r));
  const open=S.reports.filter(r=>st[r.id]!=='done').length;
  const crit=S.reports.filter(r=>r.sev===1&&st[r.id]!=='done').length;
  const all=allResults(),best=tied(all,x=>x.res.avgW),bc=tied(all,x=>x.res.critW);
  const cnt=[0,0,0,0,0];S.reports.forEach(r=>cnt[r.sev]++);
  const cards=[
    ['reports','blue',open,t('stat_of')+' '+total,t('stat_open'),''],
    ['alert','red',crit,t('sev1'),t('stat_crit'),crit?' hot':''],
    ['star','ok',tiedName(best),t('sub_avgW',{n:fmt(best.v)}),t('stat_bestall'),' small'],
    bc?['target','purple',tiedName(bc),t('sub_critW',{n:fmt(bc.v)}),t('stat_bestcrit'),' small']:['target','purple',t('stat_nocrit'),'',t('stat_bestcrit'),' small']
  ];
  const kpis='<div class="stats">'+cards.map(c=>'<section class="card stat"><div class="sicon '+c[1]+'">'+ic(c[0])+'</div><div><h3 class="slabel">'+c[4]+'</h3><div class="sval'+c[5]+'" dir="auto">'+esc(c[2])+'</div><div class="muted ssub">'+c[3]+'</div></div></section>').join('')+'</div>';
  const sevbar='<div class="sevbar" role="img" aria-label="'+t('breakdown')+': '+[1,2,3,4].map(s=>t('sev'+s)+' '+cnt[s]).join('، ')+'">'+[1,2,3,4].filter(s=>cnt[s]).map(s=>'<span class="g'+s+'" style="flex-grow:'+cnt[s]+'"></span>').join('')+'</div>'+
    '<div class="sevkey">'+[1,2,3,4].map(s=>'<span><i class="dot d'+s+'"></i>'+t('sev'+s)+' <b>'+cnt[s]+'</b></span>').join('')+'</div>';
  return scene()+vehicleCards()+kpis+
  '<section class="card"><div class="chead"><h2>'+t('recent')+'</h2></div><div class="sevwrap"><span class="klabel">'+t('breakdown')+'</span>'+sevbar+'</div><div class="scroll"><table>'+tableHead([t('col_id'),t('col_type'),t('col_loc'),t('col_sev'),t('col_units'),t('col_arr'),t('col_time'),t('col_status')])+'<tbody>'+
  S.reports.map(r=>'<tr><td class="idc">'+r.id+'</td><td>'+typeCell(r.type)+'</td><td class="wrapc">'+esc(r.location||'—')+'</td><td>'+sevBadge(r.sev)+'</td><td>'+unitIcons(r.units)+'</td><td>'+arrCell(r)+'</td><td class="num">'+(actOf(r)!=null?actOf(r):expOf(r)+'<div class="muted tiny">'+t('time_exp')+'</div>')+'</td><td>'+stBadge(st[r.id])+'</td></tr>').join('')+
  '</tbody></table></div></section>'+
  arrivalStrip()+
  '<section class="card"><div class="chead"><h2>'+t('mini_g')+'</h2><a class="btn ghost sm" href="#simulation">'+ic('simulation','sm')+'<span>'+t('open_sim')+'</span></a></div><p class="muted small en-line" dir="ltr">'+esc(algoLabel())+'</p>'+gantt(result(),true)+legend()+'</section>';
}

function newForm(){const p=predict('accident','small');return{type:'accident',size:'small',desc:'',sev:3,location:'',caller:'',phone:'',units:DEF_UNITS.accident.slice(),unitsAuto:true,ut:{},notes:'',burstAuto:true,burst:String(p.val),timeAuto:true,date:ymd(Date.now()),time:hhmm(Date.now()),errors:{}};}
function formFromReport(r){return{type:r.type,size:r.size,desc:r.desc,sev:r.sev,location:r.location||'',caller:r.caller||'',phone:r.phone||'',units:(r.units||[]).slice(),unitsAuto:false,ut:Object.fromEntries(Object.entries(r.ut||{}).filter(([u,v])=>(r.units||[]).includes(u)&&okMin(v)!=null).map(([u,v])=>[u,String(v)])),notes:r.notes||'',burstAuto:r.burst===predict(r.type,r.size,r.ts).val,act:actOf(r)!=null?String(actOf(r)):'',burst:String(r.burst),timeAuto:false,date:ymd(r.ts),time:hhmm(r.ts),errors:{}};}
function refreshAutoBurst(){if(form.burstAuto)form.burst=String(predict(form.type,form.size,tsFromForm()).val);}
function eaNote(){const p=predict(form.type,form.size,tsFromForm());return p.n?t('ea_from',{n:p.n}):t('ea_base');}
function tsFromForm(){
  const m=/^(\d{1,2}):(\d{2})/.exec(form.time||'');if(!m)return null;
  const h=+m[1],mi=+m[2];if(h>23||mi>59)return null;
  const dd=/^(\d{4})-(\d{2})-(\d{2})$/.exec(form.date||'');if(!dd)return null;
  const d=new Date(+dd[1],+dd[2]-1,+dd[3],h,mi,0,0);return isNaN(d.getTime())?null:d.getTime();
}
function previewMin(){const ts=tsFromForm();if(ts==null)return'—';const o=S.reports.filter(r=>r.id!==editId).map(r=>r.ts);return Math.round((ts-Math.min(ts,...o))/60000);}
const tag=auto=>'<span class="tag '+(auto?'auto':'manual')+'">'+t(auto?'tag_auto':'tag_manual')+'</span>';
const backBtn=act=>'<button type="button" class="btn ghost sm" data-act="'+act+'">'+ic('reset','sm')+'<span>'+t('back_auto')+'</span></button>';
function formUt(u){const b=okMin(form.burst);return b==null?'':String(autoUt(form.type,form.units,b,u));}
const utVal=u=>form.ut[u]!=null?form.ut[u]:formUt(u);
const utMin=u=>{const v=okMin(utVal(u));return v==null?'—':v;};
function utRow(){const us=UNITS.filter(u=>form.units.includes(u));if(!us.length)return'';
  return'<div class="utrow" role="group" aria-label="'+t('ut_lbl')+'">'+us.map(u=>{const man=form.ut[u]!=null;return'<div class="utitem'+(man?' man':'')+'"><label class="uic u-'+u+'" for="fUt-'+u+'" aria-label="'+t('unit_'+u)+'">'+ic(u,'sm')+'</label><div class="nfield mini"><input id="fUt-'+u+'" data-ut="'+u+'" class="numin" type="number" inputmode="numeric" min="1" max="1440" step="1" value="'+esc(utVal(u))+'" aria-invalid="'+!!(form.errors.ut&&form.errors.ut[u])+'"><span class="nunit">'+t('min')+'</span></div>'+(man?tag(false)+'<button type="button" class="utback" data-act="utauto" data-v="'+u+'" aria-label="'+t('back_auto')+'">'+ic('reset','xs')+'</button>':'')+'</div>';}).join('')+'</div>';}
const errP=(on,k)=>on?'<p class="err" role="alert">'+t(k)+'</p>':'';
function vAdd(){
  if(!form)form=newForm();
  const f=form,e=f.errors;
  return'<div class="addgrid"><form id="reportForm" class="card" novalidate><h2>'+(editId?t('edit_title')+' <span dir="ltr">'+editId+'</span>':t('add_title'))+'</h2>'+
  '<h3 class="fsec">'+t('sec_basic')+'</h3>'+
  '<fieldset><legend>'+t('f_type')+'</legend><div class="tiles">'+TYPES.map(ty=>'<button type="button" class="tile t-'+ty+(f.type===ty?' on':'')+'" data-act="ftype" data-v="'+ty+'" aria-pressed="'+(f.type===ty)+'">'+ic(ty)+'<span>'+t('type_'+ty)+'</span></button>').join('')+'</div></fieldset>'+
  '<fieldset><legend>'+t('f_size')+'</legend><div class="seg">'+SIZES.map(s=>'<button type="button" class="'+(f.size===s?'on':'')+'" data-act="fsize" data-v="'+s+'" aria-pressed="'+(f.size===s)+'">'+t('size_'+s)+'</button>').join('')+'</div></fieldset>'+
  '<fieldset><legend>'+t('f_sev')+'</legend><div class="chips sevchips">'+[1,2,3,4].map(s=>'<button type="button" class="chip'+(f.sev===s?' on':'')+'" data-act="fsev" data-v="'+s+'" aria-pressed="'+(f.sev===s)+'"><i class="dot d'+s+'"></i><span>'+t('sev'+s)+'</span><small>'+t('prio')+' '+s+'</small></button>').join('')+'</div></fieldset>'+
  '<div class="field"><label for="fDesc">'+t('f_desc')+'</label><textarea id="fDesc" rows="3" placeholder="'+t('f_desc_ph')+'" aria-invalid="'+!!e.desc+'">'+esc(f.desc)+'</textarea>'+errP(e.desc,'err_desc')+'</div>'+
  '<h3 class="fsec">'+t('sec_place')+'</h3>'+
  '<div class="field"><label for="fLoc">'+t('f_loc')+'</label><div class="iwrap">'+ic('pin','sm')+'<input id="fLoc" type="text" autocomplete="street-address" placeholder="'+t('f_loc_ph')+'" value="'+esc(f.location)+'" aria-invalid="'+!!e.loc+'"></div>'+errP(e.loc,'err_loc')+'</div>'+
  '<div class="two"><div class="field"><label for="fCaller">'+t('f_caller')+' <small class="muted">'+t('f_opt')+'</small></label><div class="iwrap">'+ic('user','sm')+'<input id="fCaller" type="text" autocomplete="name" value="'+esc(f.caller)+'"></div></div>'+
  '<div class="field"><label for="fPhone">'+t('f_phone')+' <small class="muted">'+t('f_opt')+'</small></label><div class="iwrap">'+ic('phone','sm')+'<input id="fPhone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" value="'+esc(f.phone)+'" aria-invalid="'+!!e.phone+'"></div>'+errP(e.phone,'err_phone')+'</div></div>'+
  '<h3 class="fsec">'+t('sec_resp')+'</h3>'+
  '<fieldset><legend>'+t('f_units')+' <span id="unitsTag">'+tag(f.unitsAuto)+'</span></legend><div class="chips">'+UNITS.map(u=>{const lk=u===PRIMARY[f.type];return'<button type="button" class="chip uchip'+(f.units.includes(u)?' on':'')+(lk?' locked':'')+'" data-act="funit" data-v="'+u+'" aria-pressed="'+f.units.includes(u)+'"'+(lk?' aria-disabled="true" title="'+t('unit_locked')+'"':'')+'><span class="uic u-'+u+'">'+ic(u,'sm')+'</span><span>'+t('unit_'+u)+'</span>'+(lk?'<span class="lockic">'+ic('lock','xs')+'</span>':'')+'</button>';}).join('')+'</div>'+errP(e.units,'err_units')+'</fieldset>'+
  '<div class="field"><label for="fNotes">'+t('f_notes')+' <small class="muted">'+t('f_opt')+'</small></label><textarea id="fNotes" rows="2" placeholder="'+t('f_notes_ph')+'">'+esc(f.notes)+'</textarea></div>'+
  '<h3 class="fsec">'+t('sec_time')+'</h3>'+
  '<div class="field"><div class="lrow"><label for="fBurst">'+t('f_burst')+'</label><span id="burstTag">'+tag(f.burstAuto)+'</span></div><div class="irow"><div class="nfield"><input id="fBurst" class="numin" type="number" inputmode="numeric" min="1" max="1440" step="1" value="'+esc(f.burst)+'" aria-invalid="'+!!e.burst+'"><span class="nunit">'+t('min')+'</span><span class="narrs"><button type="button" class="narr up" data-act="nstep" data-t="fBurst" data-d="5" aria-label="+" tabindex="-1"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M2 6l4-4 4 4"/></svg></button><button type="button" class="narr dn" data-act="nstep" data-t="fBurst" data-d="-5" aria-label="−" tabindex="-1"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M2 2l4 4 4-4"/></svg></button></span></div><span id="burstBack">'+(f.burstAuto?'':backBtn('burstauto'))+'</span></div>'+errP(e.burst,e.burst===2?'err_burst_max':'err_burst')+'<p class="eanote muted" id="eaNote">'+eaNote()+'</p><div id="utBox">'+utRow()+'</div>'+errP(e.ut&&Object.keys(e.ut).length,e.ut&&Object.values(e.ut).includes(1)?'err_ut':'err_ut_max')+'</div>'+
  '<div class="field"><div class="lrow"><label for="fDate">'+t('f_arr')+'</label><span id="timeTag">'+tag(f.timeAuto)+'</span></div><div class="irow"><input id="fDate" type="date" value="'+esc(f.date)+'" aria-label="'+t('f_date')+'" aria-invalid="'+!!e.time+'" dir="ltr"><input id="fTime" class="numin" type="time" value="'+esc(f.time)+'" aria-label="'+t('f_arr')+'" aria-invalid="'+!!e.time+'" dir="ltr"><span id="timeBack">'+(f.timeAuto?'':backBtn('timeauto'))+'</span></div>'+errP(e.time,'err_time')+'<p class="conv">'+t('in_min')+': <b id="inMin">'+previewMin()+'</b></p></div>'+
  (editId?'<div class="field"><label for="fAct">'+t('f_act')+' <small class="muted">'+t('f_opt')+'</small></label><div class="irow"><div class="nfield"><input id="fAct" class="numin" type="number" inputmode="numeric" min="1" step="1" value="'+esc(f.act||'')+'" aria-invalid="'+!!e.act+'"><span class="nunit">'+t('min')+'</span></div></div>'+errP(e.act,'err_act')+'<p class="conv">'+t('f_act_hint')+'</p></div>':'')+
  '<div class="actions"><button type="submit" class="btn primary">'+ic(editId?'edit':'add')+'<span>'+t(editId?'save_edit':'save')+'</span></button>'+(editId?'<button type="button" class="btn ghost" data-act="cancel">'+t('cancel')+'</button>':'')+'</div></form>'+
  '<aside class="card preview" aria-live="polite"><h2>'+t('preview')+'</h2><div id="preview">'+previewHtml()+'</div></aside></div>';
}
function previewHtml(){
  const f=form,b=parseInt(f.burst,10);
  return'<div class="pv t-'+f.type+'"><div class="pvtop"><div class="pvic">'+ic(f.type)+'</div><div><div class="pvid" dir="ltr">'+(editId||('R'+S.next))+'</div><b>'+t('type_'+f.type)+'</b> <span class="muted">· '+t('size_'+f.size)+'</span></div></div>'+
  '<p class="pvdesc'+(f.desc.trim()?'':' muted')+'">'+esc(f.desc.trim()||t('no_desc'))+'</p><div class="pvrow">'+sevBadge(f.sev)+'<span class="muted small">'+t('prio')+' '+f.sev+'</span></div>'+
  '<ul class="pvlist"><li>'+ic('pin','sm')+'<span class="'+(f.location.trim()?'':'muted')+'">'+esc(f.location.trim()||t('no_loc'))+'</span></li>'+
  (f.caller.trim()||f.phone.trim()?'<li>'+ic('user','sm')+'<span>'+esc(f.caller.trim())+(f.phone.trim()?' <span dir="ltr" class="muted">'+esc(f.phone.trim())+'</span>':'')+'</span></li>':'')+
  (f.notes.trim()?'<li>'+ic('note','sm')+'<span>'+esc(f.notes.trim())+'</span></li>':'')+'</ul>'+
  '<div class="pvunits">'+UNITS.filter(u=>f.units.includes(u)).map(u=>'<span class="upill u-'+u+'">'+ic(u,'sm')+'<span>'+t('unit_'+u)+'</span><b class="upmin" dir="ltr">'+utMin(u)+' '+t('min')+'</b></span>').join('')+'</div>'+
  '<dl class="pvdl"><div><dt>'+t('col_burst')+'</dt><dd>'+(Number.isFinite(b)?b:'—')+' '+t('min')+'</dd></div><div><dt>'+t('col_arr')+'</dt><dd><span dir="ltr">'+(f.date&&/^\d{4}-\d{2}-\d{2}$/.test(f.date)?esc(+f.date.slice(8)+'/'+(+f.date.slice(5,7)))+' ':'')+esc(f.time||'—')+'</span><small>'+previewMin()+' '+t('min')+'</small></dd></div></dl></div>';
}
function updateLive(){
  const set=(id,h)=>{const el=document.getElementById(id);if(el)el.innerHTML=h;};
  set('burstTag',tag(form.burstAuto));set('burstBack',form.burstAuto?'':backBtn('burstauto'));
  set('timeTag',tag(form.timeAuto));set('timeBack',form.timeAuto?'':backBtn('timeauto'));
  const im=document.getElementById('inMin');if(im)im.textContent=previewMin();
  const fb=document.getElementById('fBurst');if(fb&&form.burstAuto&&document.activeElement!==fb&&fb.value!==form.burst)fb.value=form.burst;
  const ea=document.getElementById('eaNote');if(ea)ea.textContent=eaNote();
  UNITS.forEach(u=>{const el=document.getElementById('fUt-'+u);if(el&&form.ut[u]==null&&document.activeElement!==el)el.value=formUt(u);});
  set('preview',previewHtml());
}

function filteredReports(){
  const q=ui.search.trim().toLowerCase();
  return S.reports.filter(r=>{
    if(ui.filter!=='all'&&realSt(r)!==ui.filter)return false;
    if(!q)return true;
    return[r.id,r.desc,r.location,r.caller,r.phone,r.notes,T.ar['type_'+r.type],T.en['type_'+r.type]].join(' ').toLowerCase().includes(q);
  });
}
function detailsCell(r){
  return'<div class="det"><b>'+esc(r.desc)+'</b>'+(r.location?'<span>'+ic('pin','xs')+esc(r.location)+'</span>':'')+
  (r.caller||r.phone?'<span>'+ic('user','xs')+esc(r.caller||'')+(r.phone?' <span dir="ltr">'+esc(r.phone)+'</span>':'')+'</span>':'')+
  (r.notes?'<span class="muted">'+ic('note','xs')+esc(r.notes)+'</span>':'')+'</div>';
}
const sgn=d=>d>0?'+'+fmt(d):d<0?'−'+fmt(-d):'0';
function diffOf(r){const a=actOf(r);return a==null?null:a-expOf(r);}
function avgDiffHtml(){const ds=S.reports.map(diffOf).filter(d=>d!=null);return'<p class="avgdiff muted">'+t('avg_diff')+': <b dir="ltr">'+(ds.length?sgn(Math.round(ds.reduce((a,b)=>a+b,0)/ds.length*100)/100):'—')+'</b>'+(ds.length?' '+t('min'):'')+'</p>';}
function doneCell(r){
  if(actOf(r)!=null)return'';
  if(ui.doneId===r.id)return'<span class="actedit"><span class="nfield mini"><input id="actIn" class="numin" type="number" inputmode="numeric" min="1" step="1" value="'+expOf(r)+'" aria-label="'+t('col_act')+' '+r.id+'"><span class="nunit">'+t('min')+'</span></span><button class="btn primary sm" data-act="actsave" data-id="'+r.id+'">'+t('act_save')+'</button><button class="btn ghost sm iconbtn" data-act="actcancel" aria-label="'+t('act_cancel')+'">×</button></span>';
  return'<button class="btn ghost sm" data-act="markdone" data-id="'+r.id+'">'+t('mark_done')+'</button>';
}
function delBtn(r){const c=ui.confirmDel===r.id;return'<button class="btn sm '+(c?'danger':'ghost iconbtn delbtn')+'" data-act="del" data-id="'+r.id+'" aria-label="'+t(c?'sure':'del')+' '+r.id+'">'+ic('trash','sm')+(c?'<span>'+t('sure')+'</span>':'')+'</button>';}
function clearBtn(){return'<button class="btn '+(ui.confirmClear?'danger':'ghost')+'" data-act="clear">'+ic('trash','sm')+'<span>'+t(ui.confirmClear?'clear_sure':'clear_all')+'</span></button>';}
function swapBtn(sel,html){const b=document.querySelector(sel);if(!b)return;const f=document.activeElement===b;b.outerHTML=html;if(f)focusOn(sel);}
function setConfirmDel(id){const old=ui.confirmDel;ui.confirmDel=id;[old,id].forEach(x=>{const r=x&&S.reports.find(y=>y.id===x);if(r)swapBtn('[data-act="del"][data-id="'+x+'"]',delBtn(r));});}
function setConfirmClear(on){ui.confirmClear=on;swapBtn('[data-act="clear"]',clearBtn());}
function repBody(){
  const list=filteredReports();
  if(!list.length)return'<tr><td colspan="12" class="muted center">'+t('no_match')+'</td></tr>';
  return list.map(r=>{const a=actOf(r),d=diffOf(r);return'<tr><td class="idc">'+r.id+'</td><td>'+typeCell(r.type)+'<div class="muted small">'+t('size_'+r.size)+'</div></td><td class="desc">'+detailsCell(r)+'</td><td>'+sevBadge(r.sev)+'</td><td>'+unitTimesHtml(r)+'</td><td>'+arrCell(r)+'</td><td class="num">'+expOf(r)+'</td><td class="num">'+(a!=null?a:'—')+'</td><td class="num" dir="ltr">'+(d!=null?sgn(d):'—')+'</td><td>'+stBadge(realSt(r))+'</td><td><div class="rowact">'+doneCell(r)+(ui.doneId===r.id?'':'<span class="rowbtns"><button class="btn ghost sm iconbtn" data-act="edit" data-id="'+r.id+'" aria-label="'+t('edit')+' '+r.id+'">'+ic('edit','sm')+'</button>'+delBtn(r)+'</span>')+'</div></td></tr>';}).join('');
}
function vReports(){
  if(!S.reports.length)return empty(t('empty_title'),t('empty_text'),t('add_first'));
  const cnt={all:S.reports.length,waiting:0,done:0};S.reports.forEach(r=>cnt[realSt(r)]++);if(!(ui.filter in cnt))ui.filter='all';
  return'<section class="card"><div class="toolbar"><div class="searchbox">'+ic('search','sm')+'<label class="sr" for="search">'+t('search_lbl')+'</label><input id="search" type="search" placeholder="'+t('search_ph')+'" value="'+esc(ui.search)+'"></div>'+
  '<div class="chips" role="group">'+['all','waiting','done'].map(k=>'<button class="chip'+(ui.filter===k?' on':'')+'" data-act="filter" data-v="'+k+'" aria-pressed="'+(ui.filter===k)+'"><span>'+(k==='all'?t('f_all'):t('st_'+k))+'</span><b class="count">'+cnt[k]+'</b></button>').join('')+'</div></div>'+
  avgDiffHtml()+'<div class="scroll"><table>'+tableHead([t('col_id'),t('col_type'),t('col_details'),t('col_sev'),t('col_units'),t('col_arr'),t('col_exp'),t('col_act'),t('col_diff'),t('col_status'),t('col_actions')])+'<tbody id="repBody">'+repBody()+'</tbody></table></div>'+
  '<div class="foot"><div class="footbtns"><a class="btn primary" href="#add">'+ic('add','sm')+'<span>'+t('add_new')+'</span></a>'+clearBtn()+'</div></div></section>';
}

const enSub=e=>S.lang==='ar'?'<small class="enlbl">'+e+'</small>':'';
const csInput=id=>'<div class="cgroup"><span class="clabel">'+t('cs_toggle')+enSub('Context Switch')+'</span><div class="seg">'+[[false,'off'],[true,'on']].map(([v,k])=>'<button type="button" data-act="cstog" data-v="'+(v?1:0)+'" class="'+(sim.csOn===v?'on':'')+'" aria-pressed="'+(sim.csOn===v)+'">'+t(k)+'</button>').join('')+'</div></div>'+
  (sim.csOn?'<div class="cgroup"><label class="clabel" for="'+id+'">'+t('cs_min')+'</label><div class="nfield"><input id="'+id+'" class="qinput" type="number" min="1" step="1" inputmode="numeric" value="'+sim.cs+'"><span class="nunit">'+t('min')+'</span><span class="narrs"><button type="button" class="narr up" data-act="nstep" data-t="'+id+'" data-d="1" aria-label="+" tabindex="-1"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M2 6l4-4 4 4"/></svg></button><button type="button" class="narr dn" data-act="nstep" data-t="'+id+'" data-d="-1" aria-label="−" tabindex="-1"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M2 2l4 4 4-4"/></svg></button></span></div></div>':'');
const qInput=(id,extra)=>'<div class="cgroup"><label class="clabel" for="'+id+'">'+t('quantum')+enSub(extra||'Time Quantum')+'</label><div class="nfield"><input id="'+id+'" class="qinput" type="number" min="1" step="1" inputmode="numeric" value="'+sim.q+'"><span class="nunit">'+t('min')+'</span><span class="narrs"><button type="button" class="narr up" data-act="nstep" data-t="'+id+'" data-d="1" aria-label="+" tabindex="-1"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M2 6l4-4 4 4"/></svg></button><button type="button" class="narr dn" data-act="nstep" data-t="'+id+'" data-d="-1" aria-label="−" tabindex="-1"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M2 2l4 4 4-4"/></svg></button></span></div></div>';
const agingCtrl=id=>'<div class="cgroup"><span class="clabel">'+t('aging')+enSub('Aging')+'</span><div class="seg">'+[[false,'off'],[true,'on']].map(([v,k])=>'<button type="button" data-act="aging" data-v="'+(v?1:0)+'" class="'+(sim.agingOn===v?'on':'')+'" aria-pressed="'+(sim.agingOn===v)+'">'+t(k)+'</button>').join('')+'</div></div>'+
  (sim.agingOn?'<div class="cgroup"><label class="clabel" for="'+id+'">'+t('aging_every')+'</label><div class="nfield"><input id="'+id+'" class="qinput" type="number" min="1" step="1" inputmode="numeric" value="'+sim.agingN+'"><span class="nunit">'+t('min')+'</span><span class="narrs"><button type="button" class="narr up" data-act="nstep" data-t="'+id+'" data-d="5" aria-label="+" tabindex="-1"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M2 6l4-4 4 4"/></svg></button><button type="button" class="narr dn" data-act="nstep" data-t="'+id+'" data-d="-5" aria-label="−" tabindex="-1"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M2 2l4 4 4-4"/></svg></button></span></div></div>':'');

const modeCtrl=()=>UNITS.map(u=>'<div class="cgroup"><label class="clabel tlab u-'+u+'" for="tm-'+u+'">'+ic(u,'xs')+'<span>'+t('unit_'+u)+'</span></label><div class="nfield"><input id="tm-'+u+'" data-team="'+u+'" class="qinput" type="number" min="1" max="5" step="1" inputmode="numeric" value="'+sim.teams[u]+'"><span class="narrs"><button type="button" class="narr up" data-act="nstep" data-t="tm-'+u+'" data-d="1" aria-label="+" tabindex="-1"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M2 6l4-4 4 4"/></svg></button><button type="button" class="narr dn" data-act="nstep" data-t="tm-'+u+'" data-d="-1" aria-label="−" tabindex="-1"><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M2 2l4 4 4-4"/></svg></button></span></div></div>').join('');
function vSim(){
  if(!S.reports.length)return empty(t('empty_title'),t('sim_empty'),t('add_first'));
  const tabs=[['fcfs','FCFS'],['sjf','SJF'],['prio','Priority'],['rr','Round Robin']];
  const canPre=sim.algo==='sjf'||sim.algo==='prio';
  const speeds=[[800,'0.5x'],[400,'1x'],[200,'2x'],[100,'4x'],[40,'10x']];
  return'<section class="card"><h2 class="sr">'+t('algo')+'</h2><div class="algotabs" role="tablist" aria-label="'+t('algo')+'" dir="ltr">'+tabs.map(([k,n])=>'<button role="tab" aria-selected="'+(sim.algo===k)+'" class="'+(sim.algo===k?'on':'')+'" data-act="algo" data-v="'+k+'">'+n+'</button>').join('')+'</div>'+
  '<h3 class="cghead">'+t('grp_teams')+'</h3><div class="ctrls teams">'+modeCtrl()+'</div><h3 class="cghead">'+t('grp_algo')+'</h3><div class="ctrls"><div class="cgroup wide"><span class="clabel">'+t('mode')+'</span><div class="seg">'+[[false,'nonpre'],[true,'pre']].map(([v,k])=>'<button type="button" data-act="pre" data-v="'+(v?1:0)+'" class="'+(sim.pre===v&&canPre?'on':'')+'" '+(canPre?'':'disabled')+' aria-pressed="'+(sim.pre===v)+'">'+t(k)+'</button>').join('')+'</div>'+'</div>'+
  (sim.algo==='rr'?qInput('simQ'):'')+(sim.algo==='prio'?agingCtrl('simAg'):'')+csInput('simCs')+
  '</div>'+
  '<div class="btns"><button class="btn primary" id="runBtn" data-act="run">'+runLabel()+'</button><button class="btn ghost" data-act="step">'+ic('step','sm')+'<span>'+t('step')+'</span></button><button class="btn ghost" data-act="full">'+ic('full','sm')+'<span>'+t('full')+'</span></button><button class="btn ghost" data-act="reset">'+ic('reset','sm')+'<span>'+t('reset')+'</span></button><label class="btn ghost spd" for="speed"><span>'+t('speed')+'</span><select id="speed">'+speeds.map(([v,l])=>'<option value="'+v+'"'+(sim.speed===v?' selected':'')+'>'+l+'</option>').join('')+'</select></label></div>'+
  '</section>'+fleetHtml()+'<div id="simDyn">'+simDyn()+'</div>';
}
function runLabel(){return sim.running?ic('pause','sm')+'<span>'+t('pause')+'</span>':ic('play','sm')+'<span>'+t('run')+'</span>';}
function simDyn(){
  const res=result(),cur=sim.started?sim.t:0,finished=sim.started&&sim.t>=res.total,ag=agingActive();
  const pr=procs(),pm={};pr.forEach(p=>pm[p.id]=p);
  const segAt=l=>l.segments.find(s=>s.start<=cur&&cur<s.end);
  const nowTxt=l=>{const sg=segAt(l);return !sg?t('none'):sg.id===null?t('idle'):sg.id===CS_ID?t('cs_short'):sg.id;};
  let nowHtml;
  if(!sim.started)nowHtml='<b>'+t('not_started')+'</b>';
  else nowHtml='<div class="qlist">'+res.lanes.map(l=>'<span class="qid u-'+l.ag+'">'+ic(l.ag,'xs')+'<span class="qtxt">'+esc(laneLabel(l))+': '+esc(finished?t('none'):nowTxt(l))+'</span></span>').join('')+'</div>';
  const chip=(id,grp)=>{const p=pm[id],lv=ag?effPriAt(grp,p,cur):p.sev;return'<span class="qid" dir="ltr"><i class="dot d'+lv+'"></i> '+id+(ag?' · '+lv+(lv<p.sev?' ↑':''):'')+'</span>';};
  const qOf=k=>{const grp=res.groups[k],ls=res.lanes.filter(l=>l.ag===k),rr=effAlgo()==='rr';
    const joined=p=>{let j=[qArr(grp,p),0,0];ls.forEach((l,i)=>l.segments.forEach(s=>{if(s.id===p.id&&s.end<=cur&&(!j[1]||s.end>j[0]))j=[s.end,1,i];}));return j;};
    const byJoin=(a,b)=>{const x=joined(a),y=joined(b);return x[0]-y[0]||x[1]-y[1]||x[2]-y[2];};
    return pr.filter(p=>grp.metrics[p.id]&&qArr(grp,p)<=cur&&!(sim.started&&grp.metrics[p.id].completion<=cur)&&!(sim.started&&ls.some(l=>activeAt(l.segments,p.id,cur)))).sort((a,b)=>(rr?byJoin(a,b):0)||qArr(grp,a)-qArr(grp,b)||a.idx-b.idx).map(p=>chip(p.id,grp));};
  const qHtml='<div class="qrows">'+Object.keys(res.groups).map(k=>{const q=qOf(k);return'<div class="qrow"><span class="qag u-'+k+'">'+ic(k,'xs')+t('unit_'+k)+'</span><div class="qlist">'+(q.length?q.join(''):'<span class="muted">'+t('none')+'</span>')+'</div></div>';}).join('')+'</div>';
  const rows=S.reports.map((r,i)=>{const p=pr[i],m=res.metrics[r.id],ok=sim.started&&m.completion<=cur;
    let sc=sevBadge(r.sev);
    if(ag&&sim.started){let lv=r.sev;groupsOf(res,r.id).forEach(k=>{const grp=res.groups[k],done=grp.metrics[r.id].completion<=cur;const mine=grp.segs.filter(x=>x.id===r.id&&x.start<=cur).sort((a,b)=>a.start-b.start);const tau=done&&mine.length?mine[mine.length-1].start:cur;lv=Math.min(lv,effPriAt(grp,p,tau));});
      if(lv<r.sev)sc='<div class="agcell">'+sevBadge(lv)+'<small class="muted">'+t('was',{s:t('sev'+r.sev)})+'</small></div>';}
    let comp=ok?String(m.completion):'—';
    {const parts=groupsOf(res,r.id).map(k=>{const c=res.groups[k].metrics[r.id].completion;return'<span class="uc u-'+k+'" aria-label="'+t('unit_'+k)+'">'+ic(k,'xs')+(sim.started&&c<=cur?c:'—')+'</span>';}).join('');comp='<div class="agcell"><b>'+comp+'</b><span class="ucs" dir="ltr">'+parts+'</span></div>';}
    return'<tr class="'+(status(r.id)==='processing'?'live':'')+'"><td class="idc">'+r.id+'</td><td>'+sc+'</td><td class="num">'+p.arr+'</td><td class="num">'+r.burst+'</td><td class="num">'+comp+'</td><td class="num">'+(ok?m.wt:'—')+'</td><td class="num">'+(ok?m.tat:'—')+'</td><td>'+stBadge(status(r.id))+'</td></tr>';}).join('');
  return'<section class="card"><div class="chead"><h2>'+t('gantt_title')+'</h2><span class="muted small" dir="ltr">'+esc(algoLabel())+'</span></div>'+gantt(res,false)+legend()+
  '<div class="simstat multi"><div><span class="muted">'+t('cur_time')+'</span><b dir="ltr">'+cur+' / '+res.total+'</b></div><div class="nowc"><span class="muted">'+t('now_proc')+'</span>'+nowHtml+'</div><div class="qwrap"><span class="muted">'+t('queue')+'</span>'+qHtml+'</div></div>'+(ag?agingImpact(res):'')+utilInline(res)+'</section>'+
  '<div class="grid2 simgrid"><section class="card"><h2>'+t('results')+'</h2><div class="scroll"><table><thead><tr><th>'+t('col_id')+'</th><th>'+t('col_sev')+'</th><th>'+t('col_arr')+'</th><th>'+t('col_burst')+'</th><th>'+t('col_comp')+'</th><th>'+t('col_wait')+enSub('Waiting Time')+'</th><th>'+t('col_tat')+enSub('Turnaround Time')+'</th><th>'+t('col_status')+'</th></tr></thead><tbody>'+rows+'</tbody>'+
  (finished?'<tfoot><tr><th colspan="5">'+t('avg')+'</th><td class="num"><b>'+fmt(res.avgW)+'</b></td><td class="num"><b>'+fmt(res.avgT)+'</b></td><td></td></tr></tfoot>':'')+'</table></div></section>'+
  '<section class="card"><h2>'+t('log')+'</h2><div class="logbox" id="logBox">'+logHtml(res)+'</div></section></div>';
}
function updateSimView(){
  const d=document.getElementById('simDyn');if(d){d.innerHTML=simDyn();
    const w=d.querySelector('.gwrap'),c=d.querySelector('.gcur');
    if(w&&c&&sim.running){w.scrollLeft=Math.max(0,c.offsetLeft-w.clientWidth/2);}
    const lb=document.getElementById('logBox');if(lb)lb.scrollTop=lb.scrollHeight;drawCharts();}
  updateFleet();
  const rb=document.getElementById('runBtn');if(rb)rb.innerHTML=runLabel();
}

function cmpDyn(){
  const all=allResults();
  const low=tied(all,x=>x.res.avgW),bc=tied(all,x=>x.res.critW);
  const isLow=x=>!low.eq&&low.w.includes(x),isBc=x=>!!bc&&!bc.eq&&bc.w.includes(x);
  const mx=Math.max(1,...all.map(x=>Math.max(x.res.avgW,x.res.avgT)));
  return'<section class="card"><div class="scroll"><table>'+tableHead([t('c_algo'),t('c_avgW'),t('c_avgT'),t('c_maxW'),t('c_critW')])+'<tbody>'+
  all.map(x=>'<tr class="'+(isLow(x)?'best':'')+'"><td><div class="aname"><b dir="ltr">'+x.name+'</b>'+(isLow(x)?'<span class="pill ok">'+t('badge_low')+'</span>':'')+(isBc(x)?'<span class="pill red">'+t('badge_crit')+'</span>':'')+'</div></td><td class="num">'+fmt(x.res.avgW)+'</td><td class="num">'+fmt(x.res.avgT)+'</td><td class="num">'+fmt(x.res.maxW)+'</td><td class="num">'+fmt(x.res.critW)+'</td></tr>').join('')+
  '</tbody></table></div></section><div class="grid2"><section class="card"><h2>'+t('chart')+'</h2><div class="legend"><span><i class="sw cw"></i>'+t('c_avgW')+'</span><span><i class="sw ct"></i>'+t('c_avgT')+'</span></div><div class="cchart">'+
  all.map(x=>'<div class="crow"><div class="cname" dir="ltr">'+x.name+'</div><div class="cbars"><div class="cb"><div class="cfill cw" style="width:'+(x.res.avgW/mx*100)+'%"></div><span>'+fmt(x.res.avgW)+'</span></div><div class="cb"><div class="cfill ct" style="width:'+(x.res.avgT/mx*100)+'%"></div><span>'+fmt(x.res.avgT)+'</span></div></div></div>').join('')+
  '</div></section><section class="card summary"><h2>'+t('summary')+'</h2><div class="sumitem"><div class="sicon ok">'+ic('clock')+'</div><div><span class="muted">'+t('best_wait')+'</span><b class="en-line" dir="'+(low.eq?'auto':'ltr')+'">'+esc(tiedName(low))+'</b><span class="muted small">'+fmt(low.v)+' '+t('min')+'</span></div></div>'+
  '<div class="sumitem"><div class="sicon red">'+ic('alert')+'</div><div><span class="muted">'+t('best_crit')+'</span>'+(bc?'<b class="en-line" dir="'+(bc.eq?'auto':'ltr')+'">'+esc(tiedName(bc))+'</b><span class="muted small">'+fmt(bc.v)+' '+t('min')+'</span>':'<b>'+t('no_crit')+'</b>')+'</div></div></section></div>'+teamsSweep();
}
function vCmp(){
  if(!S.reports.length)return empty(t('empty_title'),t('cmp_empty'),t('add_first'));
  return'<section class="card"><h2>'+t('cmp_settings')+'</h2><h3 class="cghead">'+t('grp_teams')+'</h3><div class="ctrls teams">'+modeCtrl()+'</div><h3 class="cghead">'+t('grp_algo')+'</h3><div class="ctrls">'+qInput('cmpQ')+csInput('cmpCs')+agingCtrl('cmpAg')+'</div></section><div id="cmpDyn">'+cmpDyn()+'</div>';
}

/* ---------- shell ---------- */
/* the whole page swaps at once with a single fade; without View Transitions it swaps instantly */
function switchTheme(){
  const h=document.documentElement;
  const swap=()=>{S.theme=S.theme==='dark'?'light':'dark';LS.set('eb_theme',S.theme);renderShell();};
  h.classList.add('theme-swap');
  const done=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.remove('theme-swap')));
  if(!calmMotion()&&typeof document.startViewTransition==='function'){try{const vt=document.startViewTransition(swap);vt.ready.catch(()=>{});vt.updateCallbackDone.catch(()=>{});vt.finished.then(done,done);return;}catch(e){}}
  swap();done();
}
function renderShell(){
  const h=document.documentElement;h.lang=S.lang;h.dir=S.lang==='ar'?'rtl':'ltr';h.setAttribute('data-eb',S.theme);
  const r=route();
  const link=(k,cls)=>'<a href="#'+k+'" data-tip="'+t('nav_'+k)+'" class="'+cls+(r===k?' on':'')+'"'+(r===k?' aria-current="page"':'')+'>'+ic(k)+'<span>'+t('nav_'+k)+'</span></a>';
  $('#sideNav').innerHTML=ROUTES.map(k=>link(k,'nav')).join('');
  $('#tabs').innerHTML=ROUTES.map(k=>link(k,'tab')).join('');
  const lb=$('#langBtn');lb.innerHTML=ic('globe','sm')+'<span>'+t('lang_btn')+'</span>';lb.setAttribute('aria-label',t('lang_aria'));lb.setAttribute('lang',S.lang==='ar'?'en':'ar');
  const sm=document.documentElement.classList.contains('side-min'),sb=$('#sideToggle');if(sb){sb.setAttribute('aria-label',t(sm?'menu_open':'menu_close'));sb.removeAttribute('title');sb.setAttribute('aria-expanded',String(!sm));}
  const tb=$('#themeBtn');tb.innerHTML=ic(S.theme==='dark'?'sun':'moon');tb.setAttribute('aria-label',t(S.theme==='dark'?'to_light':'to_dark'));
  $('#pageTitle').textContent=t('nav_'+r);
  document.title='ResQFlow · '+t('nav_'+r);
}
function focusOn(sel){const el=sel&&document.querySelector(sel);if(el&&document.activeElement!==el)el.focus({preventScroll:true});}
function focusKey(){const e=document.activeElement,b=e&&e.closest&&e.closest('#view,#sideNav,#tabs');if(!b||b===e)return null;if(e.id)return'#'+e.id;
  if(e.dataset.act)return'#'+b.id+' '+['act','v','id'].filter(k=>e.dataset[k]!=null).map(k=>'[data-'+k+'="'+e.dataset[k]+'"]').join('');
  return e.getAttribute('href')?'#'+b.id+' a[href="'+e.getAttribute('href')+'"]':null;}
function render(){
  const key=focusKey(),h=document.documentElement;h.lang=S.lang;h.dir=S.lang==='ar'?'rtl':'ltr';h.setAttribute('data-eb',S.theme);
  renderShell();
  const r=route(),v=$('#view');
  v.innerHTML=r==='add'?vAdd():r==='reports'?vReports():r==='simulation'?vSim():r==='comparison'?vCmp():vDashboard();
  drawCharts();
  if(r==='simulation')updateFleet();
  hookScenes();
  focusOn(key);
}
let toastT=null;
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('show'),2600);}

/* ---------- actions ---------- */
function tick(){
  const total=result().total;
  if(sim.t<total)sim.t++;
  if(sim.t>=total){sim.t=total;stopTimer();}
  updateSimView();
}
function startTimer(){if(timer)clearInterval(timer);timer=setInterval(tick,sim.speed);}
function saveForm(){
  const f=form,e={};
  if(!f.desc.trim())e.desc=1;
  if(!f.location.trim())e.loc=1;
  if(f.phone.trim()){const dg=f.phone.replace(/\D/g,'');if(!/^\+?[\d\s-]+$/.test(f.phone.trim())||dg.length<7||dg.length>15)e.phone=1;}
  if(!f.units.length)e.units=1;
  if(!/^\d+$/.test(String(f.burst).trim())||parseInt(f.burst,10)<1)e.burst=1;else if(parseInt(f.burst,10)>MAX_MIN)e.burst=2;
  const ts=tsFromForm();if(ts==null)e.time=1;
  if(editId&&String(f.act||'').trim()!==''&&okMin(f.act)==null)e.act=1;
  const ue={};UNITS.forEach(u=>{if(f.units.includes(u)&&f.ut[u]!=null){const n=okMin(f.ut[u]);if(n==null)ue[u]=1;else if(n>MAX_MIN)ue[u]=2;}});if(Object.keys(ue).length)e.ut=ue;
  f.errors=e;
  if(Object.keys(e).length){render();const first=e.desc?'#fDesc':e.loc?'#fLoc':e.phone?'#fPhone':e.units?'[data-act=funit]':e.burst?'#fBurst':e.ut?'#fUt-'+Object.keys(e.ut)[0]:e.time?'#fTime':'#fAct';const el=$(first);if(el){el.focus();el.scrollIntoView({block:'center'});}return;}
  const data={type:f.type,size:f.size,desc:f.desc.trim(),sev:f.sev,location:f.location.trim(),caller:f.caller.trim(),phone:f.phone.trim(),units:UNITS.filter(u=>f.units.includes(u)),notes:f.notes.trim(),burst:parseInt(f.burst,10),ts:ts};
  const man={};UNITS.forEach(u=>{if(f.units.includes(u)&&f.ut[u]!=null)man[u]=okMin(f.ut[u]);});if(Object.keys(man).length)data.ut=man;
  if(editId){const r=S.reports.find(x=>x.id===editId);if(r){if(r.burst!==data.burst)r.exp=data.burst;delete r.ut;Object.assign(r,data);const a=okMin(f.act);if(a!=null)r.act=a;else delete r.act;}toast(t('updated'));}
  else{data.exp=data.burst;S.reports.push(Object.assign({id:'R'+S.next},data));S.next++;toast(t('saved'));}
  persist();resetSim();editId=null;form=null;
  if(location.hash==='#reports')render();else location.hash='reports';
}
function settingsChanged(){persistSim();resetSim();const r=route();
  if(r==='simulation')updateSimView();else if(r==='comparison'){const d=document.getElementById('cmpDyn');if(d)d.innerHTML=cmpDyn();drawCharts();}}
document.addEventListener('click',ev=>{
  const ad=ev.target.closest('a[href="#add"]');
  if(ad&&editId&&route()==='add'&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey){ev.preventDefault();editId=null;form=null;render();window.scrollTo(0,0);return;}
  const b=ev.target.closest('[data-act]');if(!b)return;
  const a=b.dataset.act,v=b.dataset.v,id=b.dataset.id;
  switch(a){
    case'lang':S.lang=S.lang==='ar'?'en':'ar';LS.set('eb_lang',S.lang);render();break;
    case'theme':switchTheme();break;
    case'ftype':form.type=v;{/* untouched agencies follow the type's defaults; edited ones are kept; the required agency is always on */
      const keep=form.unitsAuto?DEF_UNITS[v]:form.units;form.units=UNITS.filter(u=>keep.includes(u)||u===PRIMARY[v]);}refreshAutoBurst();render();break;
    case'fsize':form.size=v;refreshAutoBurst();render();break;
    case'fsev':form.sev=+v;render();break;
    case'funit':{if(v===PRIMARY[form.type]&&form.units.includes(v))break;const i=form.units.indexOf(v);if(i>=0){form.units.splice(i,1);delete form.ut[v];}else form.units.push(v);form.unitsAuto=false;if(form.units.length)form.errors.units=0;render();break;}
    case'utauto':delete form.ut[v];if(form.errors.ut)delete form.errors.ut[v];render();focusOn('#fUt-'+v);break;
    case'burstauto':form.burstAuto=true;refreshAutoBurst();form.errors.burst=0;render();focusOn('#fBurst');break;
    case'timeauto':form.timeAuto=true;form.date=ymd(Date.now());form.time=hhmm(Date.now());refreshAutoBurst();form.errors.time=0;render();focusOn('#fDate');break;
    case'cancel':editId=null;form=null;location.hash='reports';break;
    case'edit':{const r=S.reports.find(x=>x.id===id);if(!r)return;editId=id;form=formFromReport(r);goingEdit=true;if(location.hash==='#add'){goingEdit=false;render();}else location.hash='add';break;}
    case'del':
      if(ui.confirmDel===id){S.reports=S.reports.filter(x=>x.id!==id);ui.confirmDel=null;persist();resetSim();toast(t('deleted'));render();}
      else{clearTimeout(delTimer);setConfirmDel(id);delTimer=setTimeout(()=>setConfirmDel(null),4000);const nb=document.querySelector('[data-act="del"][data-id="'+id+'"]');if(nb)nb.focus();}
      break;
    case'clear':
      if(ui.confirmClear){S.reports=[];ui.confirmClear=false;persist();resetSim();toast(t('cleared'));render();}
      else{clearTimeout(clearTimer);setConfirmClear(true);clearTimer=setTimeout(()=>setConfirmClear(false),4000);const nb=document.querySelector('[data-act="clear"]');if(nb)nb.focus();}
      break;
    case'markdone':clearTimeout(delTimer);clearTimeout(clearTimer);ui.confirmDel=null;if(ui.confirmClear)setConfirmClear(false);ui.doneId=id;{const tb=document.getElementById('repBody');if(tb)tb.innerHTML=repBody();const el=document.getElementById('actIn');if(el){el.focus();el.select();}}break;
    case'actcancel':{const did=ui.doneId;ui.doneId=null;const tb=document.getElementById('repBody');if(tb)tb.innerHTML=repBody();focusOn('[data-act="markdone"][data-id="'+did+'"]');}break;
    case'actsave':{const el=document.getElementById('actIn'),n=el?okMin(el.value):null;if(n==null){if(el){el.setAttribute('aria-invalid','true');el.focus();}break;}
      const r=S.reports.find(x=>x.id===id);if(r){r.act=n;persist();}ui.doneId=null;toast(t('done_ok'));render();focusOn('[data-act="edit"][data-id="'+id+'"]');break;}
    case'filter':ui.filter=v;render();break;
    case'algo':sim.algo=v;if(v!=='sjf'&&v!=='prio')sim.pre=false;resetSim();render();break;
    case'pre':sim.pre=v==='1';resetSim();render();break;
    case'aging':sim.agingOn=v==='1';persistSim();resetSim();render();break;
    case'nstep':{const el=document.getElementById(b.dataset.t);if(!el)break;const d=parseInt(b.dataset.d,10),mn=el.min!==''?+el.min:-Infinity,mx=el.max!==''?+el.max:Infinity;
      let n=(parseInt(el.value,10)||0)+d;if(d>1||d<-1)n=Math.round(n/Math.abs(d))*Math.abs(d)||n;n=Math.min(mx,Math.max(mn,n));el.value=n;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));break;}
    case'side':{const on=!document.documentElement.classList.contains('side-min');document.documentElement.classList.toggle('side-min',on);LS.set('eb_side2',on?'min':'full');renderShell();setTimeout(drawCharts,250);break;}
    case'cstog':sim.csOn=v==='1';persistSim();resetSim();render();break;
    
    case'run':
      if(sim.running){stopTimer();updateSimView();break;}
      if(sim.t>=result().total){sim.t=0;}
      sim.started=true;sim.running=true;startTimer();updateSimView();break;
    case'step':stopTimer();if(!sim.started){sim.started=true;}else if(sim.t<result().total)sim.t++;updateSimView();break;
    case'full':stopTimer();sim.started=true;sim.t=result().total;updateSimView();break;
    case'reset':resetSim();updateSimView();break;
  }
});
const FIELDS={fDesc:'desc',fLoc:'location',fCaller:'caller',fPhone:'phone',fNotes:'notes'};
document.addEventListener('input',ev=>{
  const el=ev.target;
  if(FIELDS[el.id]){form[FIELDS[el.id]]=el.value;
    updateLive();}
  else if(el.id==='fBurst'){form.burst=el.value;form.burstAuto=false;updateLive();}
  else if(el.dataset&&el.dataset.ut){const u=el.dataset.ut,was=form.ut[u]!=null;form.ut[u]=el.value;if(!was){const b=document.getElementById('utBox');const pos=el.selectionStart;b.innerHTML=utRow();const ne=document.getElementById('fUt-'+u);if(ne){ne.focus();}}updateLive();}
  else if(el.id==='fTime'){form.time=el.value;form.timeAuto=false;refreshAutoBurst();updateLive();}
  else if(el.id==='fAct'){form.act=el.value;}
  else if(el.id==='fDate'){form.date=el.value;form.timeAuto=false;refreshAutoBurst();updateLive();}
  else if(el.id==='search'){ui.search=el.value;const tb=document.getElementById('repBody');if(tb)tb.innerHTML=repBody();}
  else if(el.id==='simQ'||el.id==='cmpQ'){const n=parseInt(el.value,10);if(!Number.isFinite(n)||n<1)return;sim.q=n;settingsChanged();}
  else if(el.id==='simCs'||el.id==='cmpCs'){const n=parseInt(el.value,10);if(!Number.isFinite(n)||n<1)return;sim.cs=n;settingsChanged();}
  else if(el.id==='simAg'||el.id==='cmpAg'){const n=parseInt(el.value,10);if(!Number.isFinite(n)||n<1)return;sim.agingN=n;settingsChanged();}
  else if(el.dataset&&el.dataset.team){const n=parseInt(el.value,10);if(!Number.isFinite(n)||n<1||n>5)return;sim.teams[el.dataset.team]=n;settingsChanged();}
});
document.addEventListener('change',ev=>{
  const el=ev.target;
  if(el.id==='speed'){sim.speed=+el.value;if(sim.running)startTimer();}
  else if(el.id==='simQ'||el.id==='cmpQ'){if(!(parseInt(el.value,10)>=1))el.value=sim.q;}
  else if(el.id==='simCs'||el.id==='cmpCs'){if(!(parseInt(el.value,10)>=1))el.value=sim.cs;}
  else if(el.id==='simAg'||el.id==='cmpAg'){if(!(parseInt(el.value,10)>=1))el.value=sim.agingN;}
  else if(el.dataset&&el.dataset.team){const n=parseInt(el.value,10);if(!(n>=1&&n<=5))el.value=sim.teams[el.dataset.team];}
});
document.addEventListener('keydown',ev=>{if(ev.target.id!=='actIn')return;if(ev.key==='Enter'){ev.preventDefault();const b=document.querySelector('[data-act=actsave]');if(b)b.click();}else if(ev.key==='Escape'){const b=document.querySelector('[data-act=actcancel]');if(b)b.click();}});
document.addEventListener('submit',ev=>{if(ev.target.id==='reportForm'){ev.preventDefault();saveForm();}});
window.addEventListener('hashchange',()=>{
  if(sim.running)stopTimer();
  const r=route();
  if(r==='add'&&!goingEdit){editId=null;form=null;}
  goingEdit=false;ui.confirmDel=null;ui.confirmClear=false;ui.doneId=null;
  render();window.scrollTo(0,0);
});
setInterval(()=>{
  if(route()==='add'&&form&&form.timeAuto){const v=hhmm(Date.now()),dv=ymd(Date.now());if(v!==form.time||dv!==form.date){form.time=v;form.date=dv;refreshAutoBurst();const el=document.getElementById('fTime');if(el)el.value=v;const de=document.getElementById('fDate');if(de)de.value=dv;updateLive();}}
},15000);
if(LS.get('eb_side2','min')!=='full')document.documentElement.classList.add('side-min');
document.documentElement.classList.add('side-boot');
render();
requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.remove('side-boot')));
window.__eb={S:S,sim:sim,schedule:schedule,result:()=>result()};
})();
