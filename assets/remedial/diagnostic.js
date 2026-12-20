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
var data=load(KEY)||{},app,preview=false;
var qs=new URLSearchParams(location.search),wantPost=qs.get("phase")==="post"||window.DIAG_PHASE==="post";

var NAME=wantPost?"Final Check (End of Term)":"Starting Check";document.title="Term 2 "+NAME+" · English Steps to Success";
document.body.innerHTML='<header><div class="wrap"><div class="small"><a href="../index.html">English Steps to Success</a> · <a href="index.html">Stage 2 · Curriculum Support</a></div><h1>'+(wantPost?'🏁 Term 2 Final Check':'🧭 Term 2 Starting Check')+'</h1><div class="byline">Developed and Prepared by: <b>Miss Rana Rayes</b> · English Language Teacher</div><div class="small">'+(wantPost?'A 30-minute test at the end of the term to see how much you have improved.':'A 30-minute test to find the best starting level for you.')+'</div>'+
 '<nav class="termtabs" aria-label="Stage"><a href="../index.html">Stage 1 · Foundations <small class="tt">Term 1</small></a><a href="index.html" aria-current="page">Stage 2 · Curriculum Support <small class="tt">Term 2</small></a></nav></div></header><main class="wrap" id="app"></main>'+
 '<footer>Term 2 '+NAME+' · English Steps to Success. Prepared by Ms Rana Rayes, Cycle 3 English Language Teacher.</footer>';
app=document.getElementById("app");

function questions(band,phase){
 var T=D[band],out=[];
 T.reading.core.forEach(function(q,i){out.push({id:"r_c"+i,skill:"reading",core:true,q:q});});
 if(phase==="post")T.reading.extra.forEach(function(q,i){out.push({id:"r_e"+i,skill:"reading",core:false,q:q});});
 ["vocab","grammar"].forEach(function(s){var M=T[s];
  M.gaps.forEach(function(g,i){out.push({id:s[0]+"_"+(i+1),skill:s,core:true,q:g,gap:i+1});});
  if(phase==="post")M.extra.forEach(function(g,i){out.push({id:s[0]+"_"+(M.gaps.length+i+1),skill:s,core:false,q:g,gap:M.gaps.length+i+1});});
 });
 return out;
}
/* Gentle writing marking (8 marks). Spelling is never marked. Simple sentences count. */
function writeScore(t,w){
 t=(t||"").trim();var words=(t.match(/[A-Za-z'’-]+/g)||[]),n=words.length;
 var sents=t.split(/(?<=[.!?])\s+|\n+/).map(function(x){return x.trim();}).filter(function(x){return (x.match(/[A-Za-z]+/g)||[]).length>=2;});
 var low=" "+t.toLowerCase().replace(/[^a-z' ]/g," ")+" ";
 var topic=(w.words||[]).filter(function(k){return low.indexOf(" "+k+" ")>-1||low.indexOf(" "+k+"s ")>-1;}),links=LINK.filter(function(l){return low.indexOf(" "+l+" ")>-1;});
 var caps=sents.filter(function(x){return /^[A-Z"'“‘]/.test(x);}).length,stops=(t.match(/[.!?]/g)||[]).length;
 var m={};
 m.length=n>=Math.round(w.min*0.8)?2:n>=Math.round(w.min*0.4)?1:0;
 m.topic=topic.length>=2?2:topic.length===1||n>=15?1:0;
 m.punct=(sents.length&&caps>=Math.ceil(sents.length*0.6)?1:0)+(stops>=Math.min(2,Math.max(1,sents.length-1))?1:0);
 m.link=links.length>=2?2:links.length===1?1:0;
 if(n<3){m={length:0,topic:0,punct:0,link:0};}
 var score=m.length+m.topic+m.punct+m.link;
 if(n>=10&&score<2)score=2;else if(n>=3&&score<1)score=1;   // a real try always gets some credit
 var good=[],tips=[];
 if(m.length===2)good.push("you wrote enough ("+n+" words)");else if(m.length===1)good.push("you wrote "+n+" words. A good start");
 if(m.topic===2)good.push("your ideas are on the topic");
 if(m.punct===2)good.push("you used capital letters and full stops");
 if(m.link>=1)good.push("you joined ideas with "+links.slice(0,2).map(function(x){return "<i>"+x+"</i>";}).join(" and "));
 if(m.length<2)tips.push("Try to write a little more: about "+w.min+" words, or 4–5 short sentences.");
 if(m.topic<2)tips.push("Stay on the question and use words from it.");
 if(m.punct<2)tips.push("Start each sentence with a capital letter and end it with a full stop.");
 if(m.link<2)tips.push("Join your ideas with <i>and, but, because</i> or <i>so</i>.");
 return{score:Math.min(8,score),max:8,marks:m,words:n,good:good,tip:tips[0]||"Next time, add one more example to make your writing even better."};
}
function placement(core,skills){
 var pct=core[0]/core[1],level=pct>=0.8?"stretch":pct>=0.5?"core":"support",weak=[];
 Object.keys(skills).forEach(function(s){var v=skills[s];if(v[1]&&v[0]/v[1]<0.4)weak.push(s);});
 return{level:level,weak:weak};
}

/* ---------- screens ---------- */
function home(){
 var run=load(RUN);if(run&&run.start&&run.band&&D[run.band])return test(run);   // resume, or auto-submit if the time ran out
 var opens=new Date((window.T2_FINAL_OPENS||"2000-01-01")+"T00:00:00"),early=Date.now()<opens.getTime(),od=opens.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
 if(wantPost&&early&&!preview&&!(data.post)){
  app.innerHTML='<section class="card"><h2>⏳ Not yet!</h2><p class="dhint"><b>Take the Final Check at the end of Term 2, not now.</b> It opens on <b>'+od+'</b>. Until then, keep practising with your chapters, the library and the mock exams.</p>'+
   (data.pre?'':'<p>Have you taken the <a href="diagnostic.html">🧭 Starting Check</a>? Start there.</p>')+
   (isVisitor()?'<p><button type="button" id="prev">👀 Teacher preview: try the Final Check now</button></p><p class="small">Only teachers and visitors see this button. Preview results are not counted with student scores.</p>':'')+
   '<p><a class="hbtn lib" href="index.html">⬅️ Back to Term 2</a></p></section>';
  var pv=document.getElementById("prev");if(pv)pv.onclick=function(){preview=true;home();};return;}
 if(isVisitor()&&!data.pre&&!preview){app.innerHTML='<section class="card"><h2>👩‍🏫 Teachers and visitors</h2><p>You don\'t need to take the Starting Check or the Final Check. You can open every Term 2 page.</p><p><a class="hbtn lib" href="index.html">Go to Term 2</a></p><p><button type="button" class="ghost" id="tprev">👀 Preview the test as a student would see it</button></p><p class="small">Are you a student? <button type="button" class="ghost" id="imstudent">I\'m a student</button></p></section>';
  document.getElementById("tprev").onclick=function(){preview=true;home();};document.getElementById("imstudent").onclick=function(){try{localStorage.removeItem("es_t2_role");}catch(e){}if(isVisitor())alertBox();else home();};return;}
 if(wantPost&&!data.pre&&!preview){app.innerHTML='<section class="card"><h2>🏁 Final Check (End of Term)</h2><p>First take the <b>🧭 Starting Check</b>. The Final Check is for the end of the term, when your teacher tells you.</p><p><a class="hbtn lib" href="diagnostic.html">🧭 Go to the Starting Check</a></p></section>';return;}
 if(data.pre&&!wantPost){return result("pre");}
 if(wantPost&&data.post){return result("post");}
 var phase=wantPost?"post":"pre";
 app.innerHTML='<section class="card"><h2>'+(phase==="pre"?"🧭 Starting Check":"🏁 Final Check (End of Term)")+'</h2>'+
  (phase==="post"?'<p class="dhint">⏳ <b>This is the end-of-term check.</b> Take it at the end of Term 2, when your teacher tells you.</p>':'')+(phase==="pre"?'<p>Before you start Term 2, take this short test. It helps us choose the best level for you: 🟢 Support, 🟡 Core or 🔵 Stretch. <b>Do your best, and don\'t worry.</b> There is no pass or fail.</p>':'<p>Well done for finishing the term! Take the test again to see how much you have improved. It has the same questions as the start of the term, plus a few new ones.</p>')+
  '<ul><li>⏱️ <b>30 minutes.</b> The test ends automatically when the time is up.</li><li>4 parts: one reading text, a vocabulary MAZE, a grammar MAZE and a short writing task.</li><li>Your answers are saved as you go.</li></ul>'+
  '<h3>Which class are you in?</h3><div class="pills" role="group" aria-label="Your class">'+CL.map(function(c){return '<button type="button" class="pill" data-c="'+c[0]+'" aria-pressed="'+(data.pre&&data.pre.cls===c[0])+'">'+esc(c[1])+'</button>';}).join("")+'</div>'+
  '<div class="dhint"><b>🤝 Be honest with yourself.</b> Do this test on your own, without help from friends, a translator or the internet. Then your level will be right for you, and the practice will really help you.</div>'+
  '<p><label><input type="checkbox" id="honest"> I understand. I will do the test on my own.</label></p>'+
  '<p><button type="button" id="go" disabled>▶️ Start the test (30 minutes)</button></p>'+
  (phase==="pre"?'<p class="small">Teacher or visitor? <button type="button" class="ghost" id="visit">I\'m a teacher or visitor</button></p>':'')+'</section>';
 var cls=data.pre?data.pre.cls:null,hon=document.getElementById("honest"),go=document.getElementById("go");
 function upd(){go.disabled=!(cls&&hon.checked);}hon.onchange=upd;upd();
 app.querySelectorAll(".pill").forEach(function(b){b.onclick=function(){cls=b.dataset.c;app.querySelectorAll(".pill").forEach(function(x){x.setAttribute("aria-pressed",x===b);});upd();};});
 document.getElementById("go").onclick=function(){var c=CL.filter(function(x){return x[0]===cls;})[0];var r={phase:phase,cls:c[0],band:c[2],group:c[3],start:Date.now(),ans:{},w:"",preview:preview||isVisitor()};save(RUN,r);test(r);};
 var v=document.getElementById("visit");if(v)v.onclick=function(){try{localStorage.setItem("es_t2_role","visitor");}catch(e){}location.href="index.html";};
}
function alertBox(){app.insertAdjacentHTML("afterbegin",'<p class="card">Your sign-in says "Teacher / visitor". Change it in the join box to take the test as a student.</p>');}

function test(r){
 var T=D[r.band],list=questions(r.band,r.phase),order={};
 list.forEach(function(x){order[x.id]=r.ord&&r.ord[x.id]||mix(x.q.o);});r.ord=order;save(RUN,r);
 var h='<div class="dtimer" role="timer" aria-live="off"><span>⏱️ <b id="tl">30:00</b> left</span><span class="small" id="prog"></span></div>';
 // Part 1 reading
 var n=0;
 h+='<section class="card"><h2>Part 1 · 📰 Reading: '+esc(T.reading.title)+'</h2><p class="small">Read the text, then choose the best answer.</p><div class="text">'+T.reading.text.split("\n\n").map(function(x){return '<p>'+esc(x)+'</p>';}).join("")+'</div>';
 list.filter(function(x){return x.skill==="reading";}).forEach(function(x){n++;
  h+='<div class="q" data-id="'+x.id+'"><div><b>'+n+'.</b> '+esc(x.q.q)+'</div><div class="opts" role="radiogroup" aria-label="Question '+n+'">'+order[x.id].map(function(o){return '<button type="button" class="opt" role="radio" aria-checked="'+(r.ans[x.id]===o)+'" data-o="'+esc(o)+'">'+esc(o)+'</button>';}).join("")+'</div></div>';});
 h+='</section>';
 // Parts 2-3 mazes
 [["vocab","Part 2 · 📖 "],["grammar","Part 3 · 🧩 "]].forEach(function(p){var M=T[p[0]],txt=M.text+(r.phase==="post"?M.extraText:"");
  h+='<section class="card"><h2>'+p[1]+esc(M.title)+'</h2><p class="small">Choose the correct word for each gap.</p><div class="text maze">'+esc(txt).replace(/\{(\d+)\}/g,function(_,k){var id=p[0][0]+"_"+k,x=list.filter(function(y){return y.id===id;})[0];if(!x)return "___";
   return '<label class="sr" for="s_'+id+'">Gap '+k+'</label><select id="s_'+id+'" data-id="'+id+'"><option value="">('+k+') choose…</option>'+order[id].map(function(o){return '<option'+(r.ans[id]===o?' selected':'')+'>'+esc(o)+'</option>';}).join("")+'</select>';})+'</div></section>';});
 // Part 4 writing
 h+='<section class="card"><h2>Part 4 · ✍️ Writing</h2><p><b>Task:</b> '+esc(T.writing.task)+'</p><p class="small">Short, simple sentences are fine. Don\'t worry about spelling. Try to use capital letters, full stops and words like <i>and, but, because, so</i>.</p><label for="dw" class="small">Write here:</label><textarea id="dw">'+esc(r.w)+'</textarea><p class="small" id="dwc"></p></section>'+
  '<p><button type="button" id="sub">✔ Submit my test</button> <span class="small" id="subn"></span></p>';
 app.innerHTML=h;window.scrollTo(0,0);
 function prog(){var a=list.filter(function(x){return r.ans[x.id];}).length;document.getElementById("prog").textContent=a+" / "+list.length+" answered";}
 app.querySelectorAll(".q").forEach(function(q){q.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){r.ans[q.dataset.id]=b.dataset.o;save(RUN,r);q.querySelectorAll(".opt").forEach(function(x){x.setAttribute("aria-checked",x===b);});prog();};});});
 app.querySelectorAll(".maze select").forEach(function(sel){sel.onchange=function(){if(sel.value)r.ans[sel.dataset.id]=sel.value;else delete r.ans[sel.dataset.id];save(RUN,r);prog();};});
 var ta=document.getElementById("dw");function wc(){r.w=ta.value;save(RUN,r);document.getElementById("dwc").textContent=(ta.value.trim().match(/\S+/g)||[]).length+" words (aim for about "+T.writing.min+")";}
 ta.oninput=wc;wc();prog();
 var end=r.start+MIN*60000,tm=setInterval(tick,1000);
 function tick(){var left=Math.max(0,end-Date.now()),m=Math.floor(left/60000),s=Math.floor(left%60000/1000);var el=document.getElementById("tl");if(!el){clearInterval(tm);return;}el.textContent=m+":"+(s<10?"0":"")+s;if(left<5*60000)el.parentNode.parentNode.classList.add("low");if(left<=0){clearInterval(tm);finish(true);}}
 var sub=document.getElementById("sub"),armed=false;
 sub.onclick=function(){var miss=list.filter(function(x){return !r.ans[x.id];}).length;
  if(!armed){armed=true;sub.textContent="Click again to submit ✔";document.getElementById("subn").textContent=miss?"You have "+miss+" question"+(miss>1?"s":"")+" or gap"+(miss>1?"s":"")+" with no answer.":"";return;}
  clearInterval(tm);finish(false);};
 tick();
 function finish(timeUp){
  var skills={vocab:[0,0],grammar:[0,0],reading:[0,0]},core=[0,0],score=0,total=0;
  list.forEach(function(x){var ok=r.ans[x.id]===x.q.o[x.q.a]?1:0;skills[x.skill][0]+=ok;skills[x.skill][1]++;score+=ok;total++;if(x.core){core[0]+=ok;core[1]++;}});
  var w=writeScore(r.w,T.writing);skills.writing=[w.score,w.max];score+=w.score;total+=w.max;core[0]+=w.score;core[1]+=w.max;
  var pl=placement(core,skills);
  data[r.phase]={cls:r.cls,band:r.band,group:r.group,score:score,total:total,pct:Math.round(score/total*100),core:core,skills:skills,level:pl.level,weak:pl.weak,
   mins:Math.min(MIN,Math.round((Date.now()-r.start)/60000)),when:new Date().toISOString(),timeUp:!!timeUp,writing:r.w,writingAuto:true,writingMarks:w.marks,feedback:{good:w.good,tip:w.tip}};
  if(r.preview){data[r.phase].preview=true;}save(KEY,data);localStorage.removeItem(RUN);
  try{if(window.EnglishStepsTracker&&window.EnglishStepsTracker.sync)window.EnglishStepsTracker.sync(true);}catch(e){}
  result(r.phase,timeUp);
 }
}
function bar(v){var p=v[1]?Math.round(v[0]/v[1]*100):0;return '<div class="dbar" aria-hidden="true"><span style="width:'+p+'%"></span></div>';}
function bands(c){if(!c||!c[1])return "";var T=c[1],a=Math.ceil(T*0.5),b=Math.ceil(T*0.8);   // same cut-offs as placement(): 50% and 80% of the core marks
 return '<p class="small">You scored <b>'+c[0]+' / '+T+'</b>. Levels: 🟢 Support 0–'+(a-1)+' · 🟡 Core '+a+'–'+(b-1)+' · 🔵 Stretch '+b+'–'+T+'.</p>';}
function result(phase,timeUp){
 var d=data[phase],pre=data.pre,C=CL.filter(function(c){return c[0]===d.cls;})[0];
 var h='<section class="card"><h2>'+(phase==="pre"?"🎉 Your result":"🏁 Your end-of-term result")+'</h2>'+(timeUp?'<p>⏱️ Time was up, so your test was submitted automatically.</p>':'')+
  '<p class="big">'+d.score+' / '+d.total+' <span class="small">('+d.pct+'%)</span></p>';
 if(phase==="post"&&pre){var a=Math.round(pre.core[0]/pre.core[1]*100),b=Math.round(d.core[0]/d.core[1]*100);
  h+='<div class="cmp"><div><b>Start of term</b><br>'+pre.core[0]+' / '+pre.core[1]+' ('+a+'%)</div><div>➜</div><div><b>End of term</b><br>'+d.core[0]+' / '+d.core[1]+' ('+b+'%)</div></div><p>'+(b>a?"🌟 You improved from <b>"+a+"%</b> to <b>"+b+"%</b>. Well done!":b===a?"You kept the same score. Keep practising!":"Your score went down a little this time. Don't worry, keep practising and ask your teacher for help.")+'</p><p class="small">This compares the same questions from the start and the end of the term.</p>';}
 h+='<table class="tk"><tbody>'+Object.keys(SK).map(function(s){var v=d.skills[s];return '<tr><th scope="row">'+SK[s]+'</th><td>'+v[0]+' / '+v[1]+'</td><td style="width:45%">'+bar(v)+'</td></tr>';}).join("")+'</tbody></table>';
 if(d.feedback)h+='<div class="dhint"><b>✍️ About your writing</b> <span class="small">(marked automatically, your teacher can change it)</span><br>'+(d.feedback.good.length?'👍 Well done: '+d.feedback.good.join(", ")+'.<br>':'')+'💡 Tip: '+d.feedback.tip+'</div>';
 if(phase==="pre"){
  h+='<div class="rule"><h3>Your starting level: '+LVN[d.level]+'</h3><p>'+(d.level==="support"?"You will start with short sentences, word banks and picture clues. That's a great way to build confidence.":d.level==="core"?"You will start at textbook level, with help when you need it.":"You are ready for longer texts, inference and extended writing.")+'</p>'+
   bands(d.core)+
   (d.weak.length?'<p>💡 We suggest <b>🟢 Support</b> for '+d.weak.map(function(s){return SK[s];}).join(" and ")+'. You will see a reminder in that part of each chapter.</p>':'')+
   '<p class="small">This is only a starting point, never a label. You can move up or down a level at any time, and your teacher can move you too.</p></div>'+
   '<p><a class="hbtn lib" href="'+C[3]+'/ch3.html">➡️ Start Term 2 for '+esc(C[1])+'</a></p>';
 } else h+='<p><a class="hbtn lib" href="'+C[3]+'/mywork.html">📁 See all my work</a></p>';
 if(phase==="pre"&&!data.post)h+='<p class="small">At the end of the term, your teacher will ask you to take the <a href="final-check.html">🏁 Final Check</a>.</p>';
 if(phase==="post")h+='<p class="small"><a href="diagnostic.html">See my Starting Check result</a></p>';
 h+='</section>';
 app.innerHTML=h;window.scrollTo(0,0);
 if(phase==="pre"&&data.post&&!wantPost){app.insertAdjacentHTML("beforeend",'<p><a href="final-check.html">See my Final Check result</a></p>');}
}
home();
})();
