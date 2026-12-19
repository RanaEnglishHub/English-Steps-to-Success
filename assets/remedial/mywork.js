/* Term 2 "My work" page · English Steps to Success.
   Collects what a student has saved on this device: chapter scores and writing, sentences,
   library sentences, mock exam scores and answers, and voice recordings. Reads window.C3, C4, T2_MOCKS, MW. */
(function(){
"use strict";
var C=[window.C3,window.C4],GROUP=C[0].groupName,GRP=C[0].key.split("_")[0],MOCKS=window.T2_MOCKS||[];
function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function load(k){try{return JSON.parse(localStorage.getItem(k)||"{}")||{};}catch(e){return {};}}
var STEP={words:"① Key words",grammar:"② Grammar",reading:"③ Reading",check:"⑥ Mini-check"},LV={support:"🟢 Support",core:"🟡 Core",stretch:"🔵 Stretch"};
var units=C.map(function(U){return{U:U,d:load("es_t2_"+U.key)};}),lib=load("es_t2_lib_"+GRP),mk=load(window.MW.mockKey);
mk.best=mk.best||{};mk.drafts=mk.drafts||{};
function para(t){return esc(t).replace(/\n/g,"<br>");}
function empty(t){return '<p class="small empty">'+t+'</p>';}

document.title="My work · Term 2 · "+GROUP;
var h='<header><div class="wrap"><div class="small"><a href="../../index.html">English Steps to Success</a> · <a href="../index.html">Stage 2 · Curriculum Support</a> · '+esc(GROUP)+'</div>'+
 '<h1>📁 My work</h1><div class="byline">Developed and Prepared by: <b>Miss Rana Rayes</b> · English Language Teacher · Al Munaei Girls\' School – Cycle 2 &amp; 3</div><div class="small">Everything you have saved in Term 2: scores, writing, sentences and recordings.</div>'+
 '<nav class="termtabs" aria-label="Stage"><a href="../../index.html">Stage 1 · Foundations <small class="tt">Term 1</small></a><a href="../index.html" aria-current="page">Stage 2 · Curriculum Support <small class="tt">Term 2</small></a></nav>'+
 '<p class="hbtns"><a class="hbtn alt" href="ch3.html">Chapter 3</a> <a class="hbtn alt" href="ch4.html">Chapter 4</a> <a class="hbtn mock" href="mocks.html">⏱️ Mock exams</a> <a class="hbtn lib" href="library.html">📚 Library</a></p></div></header><main class="wrap">'+
 '<section class="card note"><p>💾 <b>Your work is saved in this browser, on this device.</b> Use the same device and browser to come back to it. If you change device or clear the browser, it will not be there, so print it or save it as a PDF to keep a copy.</p>'+
 '<p><label>Your name (for the printout): <input type="text" id="nm" autocomplete="name"></label> <button type="button" id="pr">🖨️ Print or save as PDF</button></p>'+
 '<p class="lmsnote">📤 <b>Send it to your teacher:</b> save this page as a PDF, then upload the PDF to your <b>LMS</b> (for example, your teacher\'s assignment).</p></section>';

/* scores */
h+='<section class="card"><h2>📊 My scores</h2>';
units.forEach(function(u){var sc=u.d.scores||{},ks=Object.keys(sc);
 h+='<h3>'+esc(u.U.title)+'</h3>'+(ks.length?'<table class="tk"><thead><tr><th scope="col">Activity</th><th scope="col">Level</th><th scope="col">Score</th></tr></thead><tbody>'+
  ks.map(function(k){var p=k.split("_");return '<tr><td>'+(STEP[p[0]]||esc(p[0]))+'</td><td>'+(LV[p[1]]||"")+'</td><td><b>'+esc(sc[k])+'</b></td></tr>';}).join("")+'</tbody></table>':empty("No scores yet. Open the chapter and try the quizzes."));});
var dg=load("es_t2_diag");if(dg&&dg.pre){h+='<h3>🧭 Diagnostic</h3><table class="tk"><thead><tr><th scope="col">Test</th><th scope="col">Score</th><th scope="col">Starting level</th></tr></thead><tbody><tr><td>Start of term</td><td><b>'+dg.pre.score+' / '+dg.pre.total+'</b></td><td>'+(LV[dg.pre.level]||"")+'</td></tr>'+(dg.post?'<tr><td>End of term</td><td><b>'+dg.post.score+' / '+dg.post.total+'</b></td><td>–</td></tr>':'')+'</tbody></table>';}
h+='<h3>⏱️ Mock exams</h3>';
var anyMock=MOCKS.some(function(m){return mk.best[m.id+":reading"]||mk.best[m.id+":writing"];});
h+=anyMock?'<table class="tk"><thead><tr><th scope="col">Mock</th><th scope="col">Reading paper</th><th scope="col">Writing paper</th></tr></thead><tbody>'+MOCKS.map(function(m){var r=mk.best[m.id+":reading"],w=mk.best[m.id+":writing"];
 return '<tr><td>'+esc(m.title)+'<br><span class="small">'+esc(m.level||"")+'</span></td><td>'+(r?'<b>'+r.s+' / '+r.t+'</b>':'–')+'</td><td>'+(w?'<b>'+w.s+' / '+w.t+'</b>':'–')+'</td></tr>';}).join("")+'</tbody></table><p class="small">These are your best scores.</p>':empty("No mock exams yet.");
h+='</section>';

/* writing */
h+='<section class="card"><h2>✍️ My writing</h2>';var anyW=false;
units.forEach(function(u){var w=u.d.writing||{};Object.keys(w).forEach(function(lv){if(!w[lv]||!w[lv].trim())return;anyW=true;
 var task=(u.U.write[lv]||{}).task||"";
 h+='<div class="piece"><h3>'+esc(u.U.title)+' · '+(LV[lv]||lv)+'</h3><p class="small"><b>Task:</b> '+esc(task)+'</p><div class="text">'+para(w[lv])+'</div><p class="small">'+(w[lv].trim().match(/\S+/g)||[]).length+' words</p></div>';});});
MOCKS.forEach(function(m){(m.writing&&m.writing.parts||[]).forEach(function(p,i){var t=mk.drafts[m.id+":w"+i];if(!t||!t.trim())return;anyW=true;
 h+='<div class="piece"><h3>'+esc(m.title)+' · '+esc(p.part)+': '+esc(p.title)+'</h3><p class="small"><b>Task:</b> '+esc(p.task)+'</p><div class="text">'+para(t)+'</div><p class="small">'+(t.trim().match(/\S+/g)||[]).length+' words</p></div>';});});
if(!anyW)h+=empty("No writing yet. Try step ⑤ Writing in a chapter, or a mock exam writing paper.");
h+='</section>';

/* sentences */
h+='<section class="card"><h2>💬 My sentences with new words</h2>';var anyS=false;
units.forEach(function(u){var s=u.d.sent||{},ks=Object.keys(s).filter(function(k){return s[k]&&s[k].trim();});if(!ks.length)return;anyS=true;
 h+='<h3>'+esc(u.U.title)+'</h3><ul class="sents">'+ks.map(function(k){return '<li>'+esc(s[k])+'</li>';}).join("")+'</ul>';});
var ls=lib.sent||{},lk=Object.keys(ls).filter(function(k){return ls[k]&&ls[k].trim();});
if(lk.length){anyS=true;h+='<h3>📚 From the library</h3><ul class="sents">'+lk.map(function(k){return '<li><b>'+esc(k.split("_").slice(2).join("_"))+':</b> '+esc(ls[k])+'</li>';}).join("")+'</ul>';}
if(!anyS)h+=empty("No sentences yet. In ① Key words, scroll down to ✍️🎤 Use the words.");
h+='</section>';

/* recordings */
h+='<section class="card noprint"><h2>🎤 My recordings</h2><p class="small">Listen to yourself again. Your recordings stay on this device and are never sent anywhere.</p><div id="recs">'+empty("Loading…")+'</div></section></main>'+
 '<footer>Term 2 · '+esc(GROUP)+' · English Steps to Success. Prepared by Ms Rana Rayes, Cycle 3 English Language Teacher.</footer>';
document.body.innerHTML=h;

var nm=document.getElementById("nm");try{nm.value=localStorage.getItem("es_t2_name")||"";}catch(e){}
nm.addEventListener("input",function(){try{localStorage.setItem("es_t2_name",nm.value);}catch(e){}});
document.getElementById("pr").addEventListener("click",function(){var t=document.title;document.title="My work - "+(nm.value||"Student")+" - "+GROUP;try{window.print();}catch(e){}document.title=t;});

function showRecs(){
 var box=document.getElementById("recs");
 if(!window.ESRec){box.innerHTML=empty("Recordings are not available in this browser.");return;}
 window.ESRec.list(GRP).then(function(rs){
  if(!rs.length){box.innerHTML=empty("No recordings yet. Press 🎤 Record in ④ Listen and say or ✍️🎤 Use the words.");return;}
  box.innerHTML=rs.map(function(r,i){var d=new Date(r.when);return '<div class="q recrow"><div><b>'+esc(r.label)+'</b> <span class="small">'+d.toLocaleDateString()+' '+d.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})+'</span></div>'+(r.text?'<div class="small"><i>'+esc(r.text)+'</i></div>':'')+
   '<p><button type="button" class="ghost" data-play="'+i+'">▶️ Play</button> <button type="button" class="ghost" data-del="'+i+'">🗑️ Delete</button> <span class="small" aria-live="polite"></span></p></div>';}).join("");
  var urls=rs.map(function(r){return URL.createObjectURL(r.blob);}),cur=null;
  box.querySelectorAll("[data-play]").forEach(function(b){b.addEventListener("click",function(){if(cur)cur.pause();cur=new Audio(urls[+b.dataset.play]);cur.play();});});
  box.querySelectorAll("[data-del]").forEach(function(b){var armed=false;b.addEventListener("click",function(){
   if(!armed){armed=true;b.textContent="Click again to delete";setTimeout(function(){armed=false;b.textContent="🗑️ Delete";},3000);return;}
   window.ESRec.del(rs[+b.dataset.del].id).then(showRecs);});});
 });
}
showRecs();
})();
