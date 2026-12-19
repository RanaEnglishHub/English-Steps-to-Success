/* Term 2 Diagnostic engine · English Steps to Success.
   Start of term ("pre") and end of term ("post"). 30 minutes, timed. Saved on this device in es_t2_diag:
   { pre:{cls, band, group, score, total, pct, core:[s,t], skills:{vocab:[s,t],grammar:[s,t],reading:[s,t],writing:[s,t]}, level, weak:[...], mins, when, writing},
     post:{ same } }
   The level (support / core / stretch) becomes the starting level on every Term 2 chapter. */
(function(){
"use strict";
var D=window.T2_DIAG,CL=window.T2_DIAG_CLASSES,KEY="es_t2_diag",RUN="es_t2_diag_run",MIN=30;
function load(k){try{return JSON.parse(localStorage.getItem(k)||"null");}catch(e){return null;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function mix(a){a=a.slice();for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t;}return a;}
function isVisitor(){try{var p=JSON.parse(localStorage.getItem("english_steps_student_v3")||"{}")||{};if(p.group==="visitor")return true;}catch(e){}return localStorage.getItem("es_t2_role")==="visitor";}
var SK={vocab:"📖 Vocabulary",grammar:"🧩 Grammar",reading:"📰 Reading",writing:"✍️ Writing"};
var LVN={support:"🟢 Support",core:"🟡 Core",stretch:"🔵 Stretch"};
var LINK=["and","but","because","so","also","however","first","firstly","then","finally","in addition","for example","moreover","therefore","as a result","in conclusion","on the other hand","although"];
var data=load(KEY)||{},app;
var qs=new URLSearchParams(location.search),wantPost=qs.get("phase")==="post";

document.title="Term 2 Diagnostic · English Steps to Success";
document.body.innerHTML='<header><div class="wrap"><div class="small"><a href="../index.html">English Steps to Success</a> · <a href="index.html">Term 2 Remedial</a></div><h1>🧭 Term 2 Diagnostic</h1><div class="small">A 30-minute test to find the best starting level for you.</div>'+
 '<nav class="termtabs" aria-label="Term"><a href="../index.html">Term 1</a><a href="index.html" aria-current="page">Term 2</a></nav></div></header><main class="wrap" id="app"></main>'+
 '<footer>Term 2 Diagnostic · English Steps to Success. Prepared by Ms Rana Rayes, Cycle 3 English Language Teacher.</footer>';
app=document.getElementById("app");

function questions(band,phase){
 var T=D[band],out=[];
 ["vocab","grammar","reading"].forEach(function(s){
  T[s].core.forEach(function(q,i){out.push({id:s[0]+"_c"+i,skill:s,core:true,q:q});});
  if(phase==="post")T[s].extra.forEach(function(q,i){out.push({id:s[0]+"_e"+i,skill:s,core:false,q:q});});
 });
 return out;
}
function writeScore(t,w){
 t=(t||"").trim();var words=(t.match(/\S+/g)||[]).length,sents=t.split(/(?<=[.!?])\s+/).filter(function(x){return x.trim();});
 var low=" "+t.toLowerCase().replace(/[^a-z ]/g," ")+" ",links=LINK.filter(function(l){return low.indexOf(" "+l+" ")>-1;});
 var c=[
  {ok:words>=w.min,txt:"At least "+w.min+" words (you wrote "+words+")"},
  {ok:sents.length>=3&&sents.every(function(x){return /^[A-Z"']/.test(x.trim());}),txt:"Every sentence starts with a capital letter"},
  {ok:sents.length>=3&&/[.!?]["']?$/.test(t),txt:"Sentences end with a full stop"},
  {ok:links.length>=2,txt:"At least 2 linking words (and, but, because, so, however …)"}
 ];
 return{score:c.filter(function(x){return x.ok;}).length,checks:c};
}
function placement(core,skills){
 var pct=core[0]/core[1],level=pct>=0.8?"stretch":pct>=0.5?"core":"support",weak=[];
 Object.keys(skills).forEach(function(s){var v=skills[s];if(v[1]&&v[0]/v[1]<0.4)weak.push(s);});
 return{level:level,weak:weak};
}

/* ---------- screens ---------- */
function home(){
 var run=load(RUN);if(run&&run.start&&run.band&&D[run.band])return test(run);   // resume, or auto-submit if the time ran out
 if(isVisitor()&&!data.pre){app.innerHTML='<section class="card"><h2>👩‍🏫 Teachers and visitors</h2><p>You don\'t need to take the diagnostic. You can open every Term 2 page.</p><p><a class="hbtn lib" href="index.html">Go to Term 2</a></p><p class="small">Are you a student? <button type="button" class="ghost" id="imstudent">I\'m a student</button></p></section>';
  document.getElementById("imstudent").onclick=function(){try{localStorage.removeItem("es_t2_role");}catch(e){}if(isVisitor())alertBox();else home();};return;}
 if(data.pre&&!(wantPost&&!data.post)){return result(data.post?"post":"pre");}
 var phase=data.pre?"post":"pre";
 app.innerHTML='<section class="card"><h2>'+(phase==="pre"?"Start-of-term diagnostic":"🏁 End-of-term diagnostic")+'</h2>'+
  (phase==="pre"?'<p>Before you start Term 2, take this short test. It helps us choose the best level for you: 🟢 Support, 🟡 Core or 🔵 Stretch. <b>Do your best, and don\'t worry.</b> There is no pass or fail.</p>':'<p>Well done for finishing the term! Take the test again to see how much you have improved. It has the same questions as the start of the term, plus a few new ones.</p>')+
  '<ul><li>⏱️ <b>30 minutes.</b> The test ends automatically when the time is up.</li><li>4 parts: Vocabulary, Grammar, Reading and a short Writing task.</li><li>Your answers are saved as you go.</li></ul>'+
  '<h3>Which class are you in?</h3><div class="pills" role="group" aria-label="Your class">'+CL.map(function(c){return '<button type="button" class="pill" data-c="'+c[0]+'" aria-pressed="'+(data.pre&&data.pre.cls===c[0])+'">'+esc(c[1])+'</button>';}).join("")+'</div>'+
  '<div class="dhint"><b>🤝 Be honest with yourself.</b> Do this test on your own, without help from friends, a translator or the internet. Then your level will be right for you, and the practice will really help you.</div>'+
  '<p><label><input type="checkbox" id="honest"> I understand. I will do the test on my own.</label></p>'+
  '<p><button type="button" id="go" disabled>▶️ Start the test (30 minutes)</button></p>'+
  (phase==="pre"?'<p class="small">Teacher or visitor? <button type="button" class="ghost" id="visit">I\'m a teacher or visitor</button></p>':'')+'</section>';
 var cls=data.pre?data.pre.cls:null,hon=document.getElementById("honest"),go=document.getElementById("go");
 function upd(){go.disabled=!(cls&&hon.checked);}hon.onchange=upd;upd();
 app.querySelectorAll(".pill").forEach(function(b){b.onclick=function(){cls=b.dataset.c;app.querySelectorAll(".pill").forEach(function(x){x.setAttribute("aria-pressed",x===b);});upd();};});
 document.getElementById("go").onclick=function(){var c=CL.filter(function(x){return x[0]===cls;})[0];var r={phase:phase,cls:c[0],band:c[2],group:c[3],start:Date.now(),ans:{},w:""};save(RUN,r);test(r);};
 var v=document.getElementById("visit");if(v)v.onclick=function(){try{localStorage.setItem("es_t2_role","visitor");}catch(e){}location.href="index.html";};
}
function alertBox(){app.insertAdjacentHTML("afterbegin",'<p class="card">Your sign-in says "Teacher / visitor". Change it in the join box to take the test as a student.</p>');}

function test(r){
 var T=D[r.band],list=questions(r.band,r.phase),order={};
 list.forEach(function(x){order[x.id]=r.ord&&r.ord[x.id]||mix(x.q.o);});r.ord=order;save(RUN,r);
 var parts=[["vocab","Part 1 · 📖 Vocabulary"],["grammar","Part 2 · 🧩 Grammar"],["reading","Part 3 · 📰 Reading: "+T.reading.title]];
 var n=0,h='<div class="dtimer" role="timer" aria-live="off"><span>⏱️ <b id="tl">30:00</b> left</span><span class="small" id="prog"></span></div>';
 parts.forEach(function(p){
  h+='<section class="card"><h2>'+esc(p[1])+'</h2>';
  if(p[0]==="reading")h+='<div class="text">'+T.reading.text.split("\n\n").map(function(x){return '<p>'+esc(x)+'</p>';}).join("")+'</div>';
  list.filter(function(x){return x.skill===p[0];}).forEach(function(x){n++;
   h+='<div class="q" data-id="'+x.id+'"><div><b>'+n+'.</b> '+esc(x.q.q)+'</div><div class="opts" role="radiogroup">'+order[x.id].map(function(o){return '<button type="button" class="opt" role="radio" aria-checked="'+(r.ans[x.id]===o)+'" data-o="'+esc(o)+'">'+esc(o)+'</button>';}).join("")+'</div></div>';});
  h+='</section>';});
 h+='<section class="card"><h2>Part 4 · ✍️ Writing</h2><p><b>Task:</b> '+esc(T.writing.task)+'</p><p class="small">Remember: capital letters, full stops, and linking words like <i>and, but, because, so, however</i>.</p><label for="dw" class="small">Write here:</label><textarea id="dw">'+esc(r.w)+'</textarea><p class="small" id="dwc"></p></section>'+
  '<p><button type="button" id="sub">✔ Submit my test</button> <span class="small" id="subn"></span></p>';
 app.innerHTML=h;window.scrollTo(0,0);
 function prog(){var a=Object.keys(r.ans).length;document.getElementById("prog").textContent=a+" / "+list.length+" answered";}
 app.querySelectorAll(".q").forEach(function(q){q.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){r.ans[q.dataset.id]=b.dataset.o;save(RUN,r);q.querySelectorAll(".opt").forEach(function(x){x.setAttribute("aria-checked",x===b);});prog();};});});
 var ta=document.getElementById("dw");function wc(){r.w=ta.value;save(RUN,r);document.getElementById("dwc").textContent=(ta.value.trim().match(/\S+/g)||[]).length+" words (aim for "+T.writing.min+"–"+T.writing.max+")";}
 ta.oninput=wc;wc();prog();
 var end=r.start+MIN*60000,tm=setInterval(tick,1000);
 function tick(){var left=Math.max(0,end-Date.now()),m=Math.floor(left/60000),s=Math.floor(left%60000/1000);var el=document.getElementById("tl");if(!el){clearInterval(tm);return;}el.textContent=m+":"+(s<10?"0":"")+s;if(left<5*60000)el.parentNode.parentNode.classList.add("low");if(left<=0){clearInterval(tm);finish(true);}}
 var sub=document.getElementById("sub"),armed=false;
 sub.onclick=function(){var miss=list.length-Object.keys(r.ans).length;
  if(!armed){armed=true;sub.textContent="Click again to submit ✔";document.getElementById("subn").textContent=miss?"You have "+miss+" question"+(miss>1?"s":"")+" with no answer.":"";return;}
  clearInterval(tm);finish(false);};
 tick();
 function finish(timeUp){
  var skills={vocab:[0,0],grammar:[0,0],reading:[0,0]},core=[0,0],score=0,total=0;
  list.forEach(function(x){var ok=r.ans[x.id]===x.q.o[x.q.a]?1:0;skills[x.skill][0]+=ok;skills[x.skill][1]++;score+=ok;total++;if(x.core){core[0]+=ok;core[1]++;}});
  var w=writeScore(r.w,T.writing);skills.writing=[w.score,4];score+=w.score;total+=4;core[0]+=w.score;core[1]+=4;
  var pl=placement(core,skills);
  data[r.phase]={cls:r.cls,band:r.band,group:r.group,score:score,total:total,pct:Math.round(score/total*100),core:core,skills:skills,level:pl.level,weak:pl.weak,
   mins:Math.min(MIN,Math.round((Date.now()-r.start)/60000)),when:new Date().toISOString(),timeUp:!!timeUp,writing:r.w,checks:w.checks.map(function(c){return c.ok;})};
  save(KEY,data);localStorage.removeItem(RUN);
  try{if(window.EnglishStepsTracker&&window.EnglishStepsTracker.sync)window.EnglishStepsTracker.sync(true);}catch(e){}
  result(r.phase,timeUp);
 }
}
function bar(v){var p=v[1]?Math.round(v[0]/v[1]*100):0;return '<div class="dbar" aria-hidden="true"><span style="width:'+p+'%"></span></div>';}
function result(phase,timeUp){
 var d=data[phase],pre=data.pre,C=CL.filter(function(c){return c[0]===d.cls;})[0];
 var h='<section class="card"><h2>'+(phase==="pre"?"🎉 Your result":"🏁 Your end-of-term result")+'</h2>'+(timeUp?'<p>⏱️ Time was up, so your test was submitted automatically.</p>':'')+
  '<p class="big">'+d.score+' / '+d.total+' <span class="small">('+d.pct+'%)</span></p>';
 if(phase==="post"&&pre){var a=Math.round(pre.core[0]/pre.core[1]*100),b=Math.round(d.core[0]/d.core[1]*100);
  h+='<div class="cmp"><div><b>Start of term</b><br>'+pre.core[0]+' / '+pre.core[1]+' ('+a+'%)</div><div>➜</div><div><b>End of term</b><br>'+d.core[0]+' / '+d.core[1]+' ('+b+'%)</div></div><p>'+(b>a?"🌟 You improved from <b>"+a+"%</b> to <b>"+b+"%</b>. Well done!":b===a?"You kept the same score. Keep practising!":"Your score went down a little this time. Don't worry, keep practising and ask your teacher for help.")+'</p><p class="small">This compares the same questions from the start and the end of the term.</p>';}
 h+='<table class="tk"><tbody>'+Object.keys(SK).map(function(s){var v=d.skills[s];return '<tr><th scope="row">'+SK[s]+'</th><td>'+v[0]+' / '+v[1]+'</td><td style="width:45%">'+bar(v)+'</td></tr>';}).join("")+'</tbody></table>';
 if(phase==="pre"){
  h+='<div class="rule"><h3>Your starting level: '+LVN[d.level]+'</h3><p>'+(d.level==="support"?"You will start with short sentences, word banks and picture clues. That's a great way to build confidence.":d.level==="core"?"You will start at textbook level, with help when you need it.":"You are ready for longer texts, inference and extended writing.")+'</p>'+
   (d.weak.length?'<p>💡 We suggest <b>🟢 Support</b> for '+d.weak.map(function(s){return SK[s];}).join(" and ")+'. You will see a reminder in that part of each chapter.</p>':'')+
   '<p class="small">This is only a starting point, never a label. You can move up or down a level at any time, and your teacher can move you too.</p></div>'+
   '<p><a class="hbtn lib" href="'+C[3]+'/ch3.html">➡️ Start Term 2 for '+esc(C[1])+'</a></p>';
 } else h+='<p><a class="hbtn lib" href="'+C[3]+'/mywork.html">📁 See all my work</a></p>';
 if(phase==="pre"&&!data.post)h+='<p class="small">At the end of the term, your teacher will ask you to take the <a href="diagnostic.html?phase=post">🏁 end-of-term diagnostic</a>.</p>';
 if(phase==="post")h+='<p class="small"><a href="diagnostic.html">See my start-of-term result</a></p>';
 h+='</section>';
 app.innerHTML=h;window.scrollTo(0,0);
 if(phase==="pre"&&data.post&&!wantPost){app.insertAdjacentHTML("beforeend",'<p><a href="diagnostic.html?phase=post">See my end-of-term result</a></p>');}
}
if(wantPost&&data.post)result("post");else home();
})();
