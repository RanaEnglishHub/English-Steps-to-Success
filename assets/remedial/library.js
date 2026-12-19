/* Term 2 Library · English Steps to Success.
   Reads window.C3 and window.C4 (the group's Chapter 3 and 4 unit data) and window.LIB (shared shelves). */
(function(){
"use strict";
var C=[window.C3,window.C4],L=window.LIB,GROUP=C[0].groupName;
var KEY="es_t2_lib_"+C[0].key.split("_")[0];
var st={};try{st=JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(e){}
st.s=st.s||"words";st.ch=st.ch||0;st.lv=st.lv||1;st.cat=st.cat||"All";st.tick=st.tick||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function mix(a){a=a.slice();for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t;}return a;}
function speak(t){if(!("speechSynthesis" in window))return;var u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=0.8;speechSynthesis.cancel();speechSynthesis.speak(u);}
var seed=Date.now()%100000;

document.title="Term 2 Library · "+GROUP;
document.body.innerHTML='<header><div class="wrap"><div class="small"><a href="../../index.html">English Steps to Success</a> · <a href="../index.html">Stage 2 · Curriculum Support</a> · '+esc(GROUP)+'</div>'+
 '<h1>📚 Term 2 Library</h1><div class="byline">Developed and Prepared by: <b>Miss Rana Rayes</b> · English Language Teacher · Al Munaei Girls\' School – Cycle 2 &amp; 3</div><div class="small">Words, grammar, common mistakes and writing help for '+esc(GROUP)+'. Come back to it any time.</div>'+
 '<nav class="termtabs" aria-label="Stage"><a href="../../index.html">Stage 1 · Foundations <small class="tt">Term 1</small></a><a href="../index.html" aria-current="page">Stage 2 · Curriculum Support <small class="tt">Term 2</small></a></nav>'+
 '<p class="hbtns"><a class="hbtn alt" href="ch3.html">Chapter 3</a> <a class="hbtn alt" href="ch4.html">Chapter 4</a> <a class="hbtn" href="workbook.html">🖨️ Workbook</a> <a class="hbtn mock" href="mocks.html">⏱️ Mock exams</a> <a class="hbtn lib" href="mywork.html">📁 My work</a></p></div></header>'+
 '<main class="wrap"><div class="tabs shelves" role="tablist" aria-label="Library shelves">'+
 '<button role="tab" data-s="words">📖 My word bank</button><button role="tab" data-s="grammar">🧩 Grammar in a minute</button><button role="tab" data-s="mistakes">❌➡️✅ Common mistakes</button><button role="tab" data-s="writing">✍️ Writing toolkit</button></div>'+
 '<section class="card" id="shelf" aria-live="polite"></section></main>'+
 '<footer>Term 2 Library for '+esc(GROUP)+', linked to the Term 2 CCG (2026–2027). Prepared by Ms Rana Rayes, Cycle 3 English Language Teacher.</footer>';
var el=document.getElementById("shelf");

/* small quiz: qs = [{q, o:[...], a, why}] */
function quiz(box,qs,onDone){
 var got=0,done=0;
 box.innerHTML=qs.map(function(q,i){return '<div class="q" data-i="'+i+'"><div><b>'+(i+1)+'.</b> '+q.q+'</div><div class="opts">'+q.o.map(function(o,j){return '<button type="button" class="opt" data-j="'+j+'">'+esc(o)+'</button>';}).join("")+'</div><div class="fb"></div></div>';}).join("")+'<p class="score" aria-live="polite"></p>';
 box.querySelectorAll(".q").forEach(function(qb){var q=qs[+qb.dataset.i],ok=false,tries=0;
  qb.querySelectorAll(".opt").forEach(function(b){b.addEventListener("click",function(){
   if(ok)return;
   if(+b.dataset.j===q.a){ok=true;b.classList.add("ok");done++;if(!tries)got++;qb.querySelector(".fb").innerHTML="✅ Correct! "+(q.why||"");
    if(done===qs.length){box.querySelector(".score").textContent="Score: "+got+" / "+qs.length+(got===qs.length?" 🌟 Excellent!":got>=qs.length/2?" 👍 Good work!":" Keep practising. Try again!");if(onDone)onDone(got);}}
   else{tries++;b.classList.add("no");qb.querySelector(".fb").innerHTML="❌ Try again."+(q.why?" Hint: "+q.why:"");}
  });});
 });
}
function mc(q,right,wrongs,why,i){var o=mix([right].concat(wrongs),seed+i*31);return{q:q,o:o,a:o.indexOf(right),why:why};}
function pills(name,opts,cur){return '<div class="pills" role="group" aria-label="'+name+'">'+opts.map(function(o){return '<button type="button" class="pill" data-v="'+esc(o[0])+'" aria-pressed="'+(String(o[0])===String(cur))+'">'+o[1]+'</button>';}).join("")+'</div>';}

/* ---------- SHELVES ---------- */
function words(){
 var U=C[st.ch],ord={support:1,core:2,stretch:3},ws=U.words.filter(function(w){return ord[w.lv]<=st.lv;});
 el.innerHTML='<h2>📖 My word bank</h2><p>The key words from your textbook chapters. Tap a card to see the meaning, and tap 🔊 to hear it. Then write your own sentence with the word and record yourself saying it.</p>'+
  pills("Chapter",[[0,esc(C[0].title)],[1,esc(C[1].title)]],st.ch)+
  pills("Level",[[1,"⭐ First words"],[2,"⭐⭐ More words"],[3,"⭐⭐⭐ All words"]],st.lv)+
  '<div class="flash">'+ws.map(function(w,i){return '<div class="fc" tabindex="0" role="button" data-i="'+i+'"><div class="w">'+w.e+' '+esc(w.w)+'</div><div class="m hidden">'+esc(w.d)+'<br><i>'+esc(w.x)+'</i><div class="use"><label class="small" for="ls'+i+'">✏️ Use it in your own sentence:</label><input type="text" class="sent" id="ls'+i+'" autocomplete="off"><div class="small fb"></div><div class="recbox"></div></div></div><button type="button" class="ghost sp" aria-label="Listen to '+esc(w.w)+'">🔊</button></div>';}).join("")+'</div>'+
  '<h3>✔️ Test me</h3><p class="small">Choose the right meaning.</p><div id="wq"></div><button type="button" class="ghost" id="again">🔄 New questions</button>';
 el.querySelectorAll(".pills").forEach(function(p,k){p.querySelectorAll(".pill").forEach(function(b){b.addEventListener("click",function(){if(k===0)st.ch=+b.dataset.v;else st.lv=+b.dataset.v;save();words();});});});
 el.querySelectorAll(".fc").forEach(function(c){function flip(){c.querySelector(".m").classList.toggle("hidden");}
  c.addEventListener("click",function(e){if(e.target.closest(".sp,.use"))return;flip();});
  c.addEventListener("keydown",function(e){if(e.target.closest(".use"))return;if(e.key==="Enter"||e.key===" "){e.preventDefault();flip();}});
  var w=ws[+c.dataset.i],inp=c.querySelector(".sent"),fb=c.querySelector(".fb"),k=C[st.ch].key+"_"+w.w;st.sent=st.sent||{};
  function chk(){st.sent[k]=inp.value;save();var t=inp.value.trim();if(!t){fb.innerHTML="";return;}
   var stem=w.w.toLowerCase().split(/[ -]/)[0];stem=stem.length>5?stem.slice(0,-2):stem;
   fb.innerHTML=(t.toLowerCase().indexOf(stem)>-1?"✅ You used the word.":"❌ Use <b>"+esc(w.w)+"</b>.")+" "+(/^[A-Z]/.test(t)?"✅ Capital.":"❌ Capital letter.")+" "+(/[.!?]$/.test(t)?"✅ Full stop.":"❌ Full stop.");}
  inp.value=st.sent[k]||"";if(inp.value)chk();inp.addEventListener("input",chk);
  if(window.ESRec)window.ESRec.mount(c.querySelector(".recbox"),{max:20,id:"lib_"+k,group:C[0].key.split("_")[0],label:"Library · "+w.w,text:function(){return inp.value;}});
  c.querySelector(".sp").addEventListener("click",function(){speak(ws[+c.dataset.i].w);});});
 var pool=mix(ws,seed).slice(0,5);
 quiz(document.getElementById("wq"),pool.map(function(w,i){var others=mix(U.words.filter(function(x){return x!==w;}),seed+i).slice(0,2).map(function(x){return x.d;});return mc(w.e+' <b>'+esc(w.w)+'</b> means …',w.d,others,"",i);}));
 document.getElementById("again").addEventListener("click",function(){seed+=17;words();});
}
function grammar(){
 var U=C[st.ch],g=U.grammar,more=st.lv>1;
 el.innerHTML='<h2>🧩 Grammar in a minute</h2><p>One rule, one tip, five quick questions.</p>'+
  pills("Chapter",[[0,esc(C[0].title)],[1,esc(C[1].title)]],st.ch)+
  '<div class="rule"><h3>'+esc(g.title)+'</h3><p>'+g.support.rule+'</p><p class="tip">💡 '+g.support.tip+'</p></div>'+
  '<button type="button" class="ghost" id="more" aria-expanded="'+more+'">'+(more?'Hide the next step':'⭐⭐ I\'m ready for the next step')+'</button>'+
  (more?'<div class="rule"><p>'+g.core.rule+'</p><p class="tip">💡 '+g.core.tip+'</p></div>':'')+
  '<h3>✔️ Quick check</h3><div id="gq"></div>';
 el.querySelector(".pills").querySelectorAll(".pill").forEach(function(b){b.addEventListener("click",function(){st.ch=+b.dataset.v;save();grammar();});});
 document.getElementById("more").addEventListener("click",function(){st.lv=more?1:2;save();grammar();});
 var qs=(more?g.core.qs:g.support.qs).map(function(q,i){var r=q.o[q.a];return mc(esc(q.q),r,q.o.filter(function(x,j){return j!==q.a;}),esc(q.why||""),i);});
 quiz(document.getElementById("gq"),qs);
}
function mistakes(){
 var cats=["All"].concat(L.mistakes.map(function(m){return m.cat;}).filter(function(c,i,a){return a.indexOf(c)===i;}));
 var list=L.mistakes.filter(function(m){return (st.cat==="All"||m.cat===st.cat)&&(st.lv>1||m.lv===1);});
 el.innerHTML='<h2>❌➡️✅ Common mistakes</h2><p>These are mistakes many students make in writing and in exams. Read the wrong sentence, then the right one, then the tip.</p>'+
  pills("Type",cats.map(function(c){return[c,c];}),st.cat)+pills("Level",[[1,"⭐ The basics"],[2,"⭐⭐ All mistakes"]],st.lv>1?2:1)+
  '<div class="mist">'+list.map(function(m){return '<div class="mc"><div class="bad">❌ <s>'+esc(m.wrong)+'</s></div><div class="good">✅ '+esc(m.right)+'</div><div class="small">💡 '+m.tip+'</div></div>';}).join("")+'</div>'+
  '<h3>🔍 Spot the correct sentence</h3><div id="mq"></div><button type="button" class="ghost" id="again">🔄 New questions</button>';
 el.querySelectorAll(".pills").forEach(function(p,k){p.querySelectorAll(".pill").forEach(function(b){b.addEventListener("click",function(){if(k===0)st.cat=b.dataset.v;else st.lv=+b.dataset.v;save();mistakes();});});});
 quiz(document.getElementById("mq"),mix(list,seed).slice(0,6).map(function(m,i){return mc("Which sentence is correct?",m.right,[m.wrong],m.tip,i);}));
 document.getElementById("again").addEventListener("click",function(){seed+=17;mistakes();});
}
function writing(){
 var topic=C[0].words.concat(C[1].words);
 el.innerHTML='<h2>✍️ Writing toolkit</h2><p>Use this page when you write a paragraph, a summary or an essay.</p>'+
  '<h3>🔗 Linking words</h3><p class="small">Start with the simple words. When you feel ready, try the ⭐⭐ words.</p>'+
  '<table class="tk"><thead><tr><th scope="col">I want to …</th><th scope="col">⭐ Simple</th><th scope="col">⭐⭐ Better</th></tr></thead><tbody>'+
  L.linkers.map(function(r){return '<tr><th scope="row">'+r.use+'</th><td>'+r.lv1.map(esc).join(" · ")+'</td><td>'+r.lv2.map(esc).join(" · ")+'</td></tr>';}).join("")+'</tbody></table>'+
  '<h3>⬆️ Level up your words</h3><div class="up">'+L.upgrade.map(function(u){return '<div class="uc"><s>'+esc(u.weak)+'</s> ➜ <b>'+u.strong.map(esc).join(", ")+'</b></div>';}).join("")+'</div>'+
  '<h3>🧱 Sentence starters</h3><div class="starters">'+L.starters.map(function(s){return '<div class="st"><b>'+esc(s.part)+'</b><ul>'+s.lines.map(function(l){return '<li>'+esc(l)+'</li>';}).join("")+'</ul></div>';}).join("")+'</div>'+
  '<h3>🗂️ Topic words for this term</h3><p class="small">Use these words in your Term 2 writing.</p>'+
  C.map(function(U){return '<p><b>'+esc(U.title)+'</b></p><div class="bank">'+U.words.map(function(w){return '<span>'+w.e+' '+esc(w.w)+'</span>';}).join("")+'</div>';}).join("")+
  '<h3>✅ Check your writing</h3><p class="small">Tick each box after you check.</p><ul class="chk">'+L.checklist.map(function(c,i){return '<li><label><input type="checkbox" data-i="'+i+'"'+(st.tick[i]?" checked":"")+'> '+esc(c)+'</label></li>';}).join("")+'</ul><button type="button" class="ghost" id="clr">Clear the ticks</button>';
 el.querySelectorAll(".chk input").forEach(function(b){b.addEventListener("change",function(){st.tick[b.dataset.i]=b.checked;save();});});
 document.getElementById("clr").addEventListener("click",function(){st.tick={};save();writing();});
}
var SH={words:words,grammar:grammar,mistakes:mistakes,writing:writing};
function show(){document.querySelectorAll(".shelves button").forEach(function(b){b.setAttribute("aria-selected",b.dataset.s===st.s);});SH[st.s]();}
document.querySelectorAll(".shelves button").forEach(function(b){b.addEventListener("click",function(){st.s=b.dataset.s;save();show();});});
show();
})();
