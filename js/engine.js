/* ENGINE START */
const ALGOS=[
  {key:'fcfs',name:'FCFS'},
  {key:'sjf',name:'SJF'},
  {key:'srtf',name:'SJF Preemptive'},
  {key:'prio',name:'Priority'},
  {key:'prioP',name:'Priority Preemptive'},
  {key:'rr',name:'Round Robin'}
];
const CS_ID='__cs';
/* opts: cs = context switch minutes (0 = off), aging = minutes of waiting per one priority level (0 = off, priority algorithms only) */
function schedule(list,algo,q,opts){
  opts=opts||{};
  q=Math.max(1,Math.floor(q||2));
  const cs=Math.max(0,Math.floor(opts.cs||0));
  const ag=(algo==='prio'||algo==='prioP')?Math.max(0,Math.floor(opts.aging||0)):0;
  const ps=list.map((p,i)=>({id:p.id,sev:p.sev,arr:p.arr,burst:p.burst,idx:p.idx==null?i:p.idx,rem:p.burst,exec:0,comp:0}));
  const segs=[];
  const push=(id,s,e)=>{if(e<=s)return;const l=segs[segs.length-1];if(l&&l.id===id&&l.end===s)l.end=e;else segs.push({id:id,start:s,end:e});};
  const byArr=(a,b)=>a.arr-b.arr||a.idx-b.idx;
  const n=ps.length;let t=0,fin=0,last=null;
  const nextArr=()=>Math.min.apply(null,ps.filter(p=>p.rem>0).map(p=>p.arr));
  const idleTo=nt=>{push(null,t,nt);t=nt;last=null;};
  const doCS=p=>{if(cs>0&&last!==null&&last!==p.id){segs.push({id:CS_ID,start:t,end:t+cs,to:p.id});t+=cs;last=p.id;return true;}return false;};
  const runSeg=(p,len)=>{push(p.id,t,t+len);t+=len;p.rem-=len;p.exec+=len;last=p.id;if(p.rem===0){p.comp=t;fin++;}};
  const pri=p=>ag?Math.max(1,p.sev-Math.floor((t-p.arr-p.exec)/ag)):p.sev;
  if(algo==='rr'){
    const sorted=ps.slice().sort(byArr);let i=0;const queue=[];
    const admit=time=>{while(i<sorted.length&&sorted[i].arr<=time)queue.push(sorted[i++]);};
    admit(t);
    while(fin<n){
      if(!queue.length){idleTo(sorted[i].arr);admit(t);continue;}
      const p=queue.shift();doCS(p);
      runSeg(p,Math.min(q,p.rem));
      admit(t);
      if(p.rem>0)queue.push(p);
    }
  }else{
    const preempt=algo==='srtf'||algo==='prioP';
    const key=algo==='fcfs'?byArr:algo==='sjf'?(a,b)=>a.burst-b.burst||byArr(a,b):algo==='srtf'?(a,b)=>a.rem-b.rem||byArr(a,b):(a,b)=>pri(a)-pri(b)||byArr(a,b);
    while(fin<n){
      const av=ps.filter(p=>p.rem>0&&p.arr<=t);
      if(!av.length){idleTo(nextArr());continue;}
      av.sort(key);let p=av[0];
      /* with aging, priorities move over time: the running report keeps the CPU on a tie, only a strictly higher priority preempts it */
      if(ag&&preempt){const cur=av.find(x=>x.id===last);if(cur&&pri(cur)<=pri(p))p=cur;}
      if(doCS(p)&&preempt)continue;
      if(!preempt){runSeg(p,p.rem);continue;}
      const fut=ps.filter(x=>x.rem>0&&x.arr>t).map(x=>x.arr);
      const na=fut.length?Math.min.apply(null,fut):Infinity;
      let run=Math.min(p.rem,na-t);
      if(ag)run=Math.min(run,1);
      runSeg(p,run);
    }
  }
  const m={};let sw=0,st=0,mx=0,cw=0,cc=0;
  ps.forEach(p=>{const tat=p.comp-p.arr,wt=tat-p.burst;m[p.id]={completion:p.comp,tat:tat,wt:wt};sw+=wt;st+=tat;mx=Math.max(mx,wt);if(p.sev===1){cw+=wt;cc++;}});
  return{segments:segs,metrics:m,avgW:n?sw/n:0,avgT:n?st/n:0,maxW:mx,critW:cc?cw/cc:null,total:t};
}
/* Several identical servers (teams) sharing one ready queue, simulated minute by minute.
   With k = 1 it gives exactly the same schedule as schedule(). */
function scheduleMulti(list,algo,q,opts,k){
  opts=opts||{};q=Math.max(1,Math.floor(q||2));k=Math.max(1,Math.floor(k||1));
  const cs=Math.max(0,Math.floor(opts.cs||0));
  const ag=(algo==='prio'||algo==='prioP')?Math.max(0,Math.floor(opts.aging||0)):0;
  const ps=list.map((p,i)=>({id:p.id,sev:p.sev,arr:p.arr,burst:p.burst,idx:p.idx==null?i:p.idx,rem:p.burst,exec:0,comp:0}));
  const n=ps.length;
  const srv=[];for(let i=0;i<k;i++)srv.push({cur:null,last:null,slice:0,cs:0,load:false,segs:[]});
  const push=(s,id,a,b)=>{const l=s.segs[s.segs.length-1];if(l&&l.id===id&&l.end===a)l.end=b;else s.segs.push({id:id,start:a,end:b});};
  const byArr=(a,b)=>a.arr-b.arr||a.idx-b.idx;
  const pri=(p,t)=>ag?Math.max(1,p.sev-Math.floor((t-p.arr-p.exec)/ag)):p.sev;
  const prim=(t)=>algo==='sjf'?(a,b)=>a.burst-b.burst:algo==='srtf'?(a,b)=>a.rem-b.rem:(algo==='prio'||algo==='prioP')?(a,b)=>pri(a,t)-pri(b,t):()=>0;
  const preempt=algo==='srtf'||algo==='prioP';
  const sorted=ps.slice().sort(byArr);let ai=0,t=0,fin=0;
  const ready=[];let expired=[];
  const assign=(s,p)=>{s.cur=p;s.slice=q;s.cs=(cs>0&&s.last!==null&&s.last!==p.id)?cs:0;s.load=s.cs>0;};
  while(fin<n){
    if(ai<n&&sorted[ai].arr>t&&!ready.length&&!expired.length&&srv.every(s=>!s.cur)){const nt=sorted[ai].arr;srv.forEach(s=>{push(s,null,t,nt);s.last=null;});t=nt;}
    while(ai<n&&sorted[ai].arr<=t)ready.push(sorted[ai++]);
    /* when a context switch ends, the loaded report is compared with every ready report and keeps the team only if none is strictly better (same rule as the single-team engine) */
    if(algo==='rr'){expired.forEach(p=>ready.push(p));expired=[];
      srv.forEach(s=>{if(!s.cur&&ready.length)assign(s,ready.shift());});}
    else if(!preempt){const c=prim(t);
      srv.forEach(s=>{if(!s.cur&&ready.length){ready.sort((a,b)=>c(a,b)||byArr(a,b));assign(s,ready.shift());}});}
    else{
      const c=prim(t),free=srv.filter(s=>!(s.cur&&s.cs>0)),run=free.filter(s=>s.cur).map(s=>s.cur);
      const cand=ready.concat(run).sort((a,b)=>c(a,b)||(run.includes(b)?1:0)-(run.includes(a)?1:0)||byArr(a,b));
      const chosen=cand.slice(0,free.length);
      free.forEach(s=>{if(s.cur&&!chosen.includes(s.cur)){ready.push(s.cur);s.cur=null;}});
      chosen.forEach(p=>{const i=ready.indexOf(p);if(i>=0){ready.splice(i,1);assign(free.find(s=>!s.cur),p);}});
    }
    srv.forEach(s=>{
      if(!s.cur){push(s,null,t,t+1);s.last=null;return;}
      if(s.cs>0){if(s.load){s.segs.push({id:CS_ID,start:t,end:t+1,to:s.cur.id});s.load=false;}else push(s,CS_ID,t,t+1);s.cs--;if(s.cs===0)s.last=s.cur.id;return;}
      const p=s.cur;push(s,p.id,t,t+1);p.rem--;p.exec++;s.last=p.id;s.slice--;
      if(p.rem===0){p.comp=t+1;fin++;s.cur=null;}
      else if(algo==='rr'&&s.slice===0){expired.push(p);s.cur=null;}
    });
    t++;
  }
  srv.forEach(s=>{while(s.segs.length&&s.segs[s.segs.length-1].id===null)s.segs.pop();});
  const m={};let sw=0,st=0,mx=0,cw=0,cc=0;
  ps.forEach(p=>{const tat=p.comp-p.arr,wt=tat-p.burst;m[p.id]={completion:p.comp,tat:tat,wt:wt};sw+=wt;st+=tat;mx=Math.max(mx,wt);if(p.sev===1){cw+=wt;cc++;}});
  return{servers:srv.map(s=>s.segs),metrics:m,avgW:n?sw/n:0,avgT:n?st/n:0,maxW:mx,critW:cc?cw/cc:null,total:n?t:0};
}

/* ENGINE END */
if(typeof module!=='undefined')module.exports={schedule,scheduleMulti,ALGOS};
