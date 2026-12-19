(function(){
"use strict";
var U=window.UNIT;
var WORDS=U.words,GRAMMAR=U.grammar,READING=U.reading,SAY=U.say,SPEAK=U.speak,WRITE=U.write,CHECK=U.check;
var KEY="es_t2_"+U.key;
var GRP=U.key.split("_")[0],CHN=U.title.split(":")[0];

var state={};try{state=JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch(e){}
var DG=window.ES_DIAG||null;state.lv=state.lv||(DG&&DG.level)||"support"; state.s=state.s||"words"; state.scores=state.scores||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var LVNAME={support:"🟢 Support",core:"🟡 Core",stretch:"🔵 Stretch"};
function badge(){return '<span class="badge b-'+state.lv+'">'+LVNAME[state.lv]+'</span>';}
document.title="Term 2 Remedial · "+U.groupName+" · "+U.title;
document.body.innerHTML='<header><div class="wrap"><div class="small"><a href="../../index.html">English Steps to Success</a> · <a href="../index.html">Stage 2 · Curriculum Support</a> · '+esc(U.groupName)+'</div>'+
 '<h1>'+U.icon+' '+esc(U.title)+'</h1><div class="byline">Developed and Prepared by: <b>Miss Rana Rayes</b> · English Language Teacher · Al Munaei Girls\' School – Cycle 2 &amp; 3</div><div class="small">'+esc(U.topics)+'</div>'+
 '<nav class="termtabs" aria-label="Stage"><a href="../../index.html">Stage 1 · Foundations <small class="tt">Term 1</small></a><a href="../index.html" aria-current="page">Stage 2 · Curriculum Support <small class="tt">Term 2</small></a></nav>'+'<p class="hbtns"><a class="hbtn" href="workbook.html">🖨️ Printable Support Workbook</a>'+' <a class="hbtn mock" href="mocks.html">⏱️ Mock exams</a> <a class="hbtn lib" href="library.html">📚 Library</a> <a class="hbtn lib" href="mywork.html">📁 My work</a>'+(U.other?' <a class="hbtn alt" href="'+U.other.href+'">'+esc(U.other.label)+' →</a>':'')+'</p></div></header>'+
 '<main class="wrap"><section class="card" aria-labelledby="pick"><h2 id="pick">1. Choose your level</h2><p>Everyone works on the same topic. Start where you feel comfortable. You can change level at any time.</p>'+
 '<div class="levels" role="group" aria-label="Level"><button class="lv" data-lv="support" type="button"><b>🟢 Support</b>Short sentences, word bank and picture clues.</button><button class="lv" data-lv="core" type="button"><b>🟡 Core</b>Textbook level with help when you need it.</button><button class="lv" data-lv="stretch" type="button"><b>🔵 Stretch</b>Longer text, thinking questions and more writing.</button></div>'+
 '<div class="tabs" role="tablist" aria-label="Steps"><button role="tab" data-s="words">① Words</button><button role="tab" data-s="grammar">② Grammar</button><button role="tab" data-s="reading">③ Reading</button><button role="tab" data-s="say">④ Listen &amp; say</button><button role="tab" data-s="write">⑤ Writing</button><button role="tab" data-s="check">⑥ Mini-check</button></div></section>'+
 ['words','grammar','reading','say','write','check'].map(function(s){return '<section class="card section" id="s-'+s+'"></section>';}).join("")+'</main>'+
 '<footer>Original practice written from the Term 2 CCG (2026–2027), '+esc(U.groupName)+', '+esc(U.title)+'. Prepared by Ms Rana Rayes, Cycle 3 English Language Teacher.</footer>';
function wordsFor(){var order={support:1,core:2,stretch:3};return WORDS.filter(function(w){return order[w.lv]<=order[state.lv];});}
/* ---------- QUIZ HELPER ---------- */
function shuffle(q,i){var n=q.o.length,ord=[],x=(i+1)*7919+q.q.length;for(var k=0;k<n;k++)ord.push(k);for(k=n-1;k>0;k--){x=(x*1103515245+12345)%2147483648;var j=x%(k+1),t=ord[k];ord[k]=ord[j];ord[j]=t;}return{q:q.q,why:q.why,o:ord.map(function(k){return q.o[k];}),a:ord.indexOf(q.a)};}
function quiz(el,id,qs){
 qs=qs.map(function(q,i){return /^True or false/.test(q.q)?q:shuffle(q,i);});
 var got=0,done=0;
 el.insertAdjacentHTML("beforeend",qs.map(function(q,i){
  return '<div class="q" data-i="'+i+'"><div><b>'+(i+1)+'.</b> '+esc(q.q)+'</div><div class="opts">'+
   q.o.map(function(o,j){return '<button type="button" class="opt" data-j="'+j+'">'+esc(o)+'</button>';}).join("")+
   '</div><div class="fb" aria-live="polite"></div></div>';}).join("")+'<p class="score" aria-live="polite"></p>');
 el.querySelectorAll(".q").forEach(function(box){
  var q=qs[+box.dataset.i],answered=false;
  box.querySelectorAll(".opt").forEach(function(b){
   b.addEventListener("click",function(){
    if(answered)return; var j=+b.dataset.j;
    if(j===q.a){b.classList.add("ok");answered=true;done++;got+=box.dataset.tries?0:1;
     box.querySelector(".fb").innerHTML="✅ Correct! "+(q.why?esc(q.why):"");}
    else{b.classList.add("no");box.dataset.tries=1;
     box.querySelector(".fb").innerHTML="❌ Try again. "+(state.lv==="support"&&q.why?"Hint: "+esc(q.why):"");}
    if(done===qs.length){var s=el.querySelector(".score");s.textContent="Score: "+got+" / "+qs.length+(got===qs.length?" 🌟 Excellent!":got>=qs.length/2?" 👍 Good work!":" Keep practising. Try again!");
     state.scores[id+"_"+state.lv]=got+"/"+qs.length;save();}
   });
  });
 });
}


/* ---------- USE THE WORDS IN A SENTENCE ---------- */
function hasWord(t,w){t=t.toLowerCase();w=w.toLowerCase();if(w.indexOf(" ")>-1||w.indexOf("-")>-1)return t.indexOf(w.split(/[ -]/)[0])>-1&&t.indexOf(w.split(/[ -]/).pop())>-1;var stem=w.length>5?w.slice(0,w.length-2):w.replace(/e$/,"");return new RegExp("\\b"+stem).test(t);}
function checkSentence(t,targets,need){
 t=t.trim();if(!t)return "";
 var used=targets.filter(function(w){return hasWord(t,w);}),out=[];
 out.push(used.length>=need?"✅ You used <b>"+used.map(esc).join(", ")+"</b>.":"❌ Use the word"+(need>1?"s":"")+" <b>"+targets.map(esc).join(" + ")+"</b>"+(need>1&&used.length?" (you used "+used.length+")":"")+".");
 out.push(/^[A-Z"']/.test(t)?"✅ Capital letter.":"❌ Start with a capital letter.");
 out.push(/[.!?]["']?$/.test(t)?"✅ Full stop.":"❌ End with a full stop.");
 out.push((t.match(/\S+/g)||[]).length>=(need>1?7:4)?"✅ Good length.":"❌ Make it a little longer.");
 return out.join(" ");
}
function starter(w){var x=w.x,i=x.toLowerCase().indexOf(w.w.toLowerCase().slice(0,Math.max(3,w.w.length-2)));if(i<0)return x.split(" ").slice(0,3).join(" ")+" …";var end=x.indexOf(" ",i);return (end<0?x:x.slice(0,end))+" …";}
function useWords(el,ws){
 var lv=state.lv,pick=ws.slice(-3),saved=(state.sent=state.sent||{}),items;
 if(lv==="stretch")items=[[pick[0],pick[1]],[pick[1],pick[2]]].map(function(p){return{ws:p,need:2,help:"Write one sentence with <b>"+esc(p[0].w)+"</b> and <b>"+esc(p[1].w)+"</b>."};});
 else items=pick.map(function(w){return{ws:[w],need:1,help:lv==="support"?"Finish the sentence: <i>"+esc(starter(w))+"</i> Write the whole sentence, then change it to talk about you.":"Write your own sentence with <b>"+esc(w.w)+"</b>. <details><summary>Need help?</summary>Example: <i>"+esc(w.x)+"</i></details>"};});
 el.insertAdjacentHTML("beforeend",'<h3>✍️🎤 Use the words</h3><p>Write a sentence about <b>your</b> life. Then press 🎤 and say it aloud.</p>'+
  items.map(function(it,i){var id="u_"+U.key+"_"+lv+"_"+i;return '<div class="q use"><div>'+it.ws.map(function(w){return w.e;}).join(" ")+' '+it.help+'</div><label class="small" for="'+id+'">Your sentence:</label><input type="text" class="sent" id="'+id+'" data-i="'+i+'" autocomplete="off"><div class="fb"></div><div class="recbox"></div></div>';}).join(""));
 el.querySelectorAll(".use").forEach(function(b){var inp=b.querySelector(".sent"),it=items[+inp.dataset.i],fb=b.querySelector(".fb");
  inp.value=saved[inp.id]||"";
  function go(){saved[inp.id]=inp.value;save();fb.innerHTML=checkSentence(inp.value,it.ws.map(function(w){return w.w;}),it.need);}
  inp.addEventListener("input",go);if(inp.value)go();
  window.ESRec.mount(b.querySelector(".recbox"),{max:20,id:inp.id,group:GRP,label:CHN+" · Use the words",text:function(){return inp.value;}});});
}
/* ---------- RENDER ---------- */
function speak(t){if(!("speechSynthesis" in window))return alertNoVoice();var u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=state.lv==="support"?0.75:0.9;speechSynthesis.cancel();speechSynthesis.speak(u);}
function alertNoVoice(){var n=document.getElementById("novoice");if(n)n.classList.remove("hidden");}

function render(){
 document.querySelectorAll(".lv").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.lv===state.lv);});
 document.querySelectorAll(".tabs button").forEach(function(b){b.setAttribute("aria-selected",b.dataset.s===state.s);});
 document.querySelectorAll(".section").forEach(function(s){s.classList.toggle("hidden",s.id!=="s-"+state.s);});
 var el=document.getElementById("s-"+state.s); var lv=state.lv;
 if(state.s==="words"){
  el.innerHTML='<h2>① Key words '+badge()+'</h2><p>Tap a card to see the meaning. Tap 🔊 to hear the word.</p><div class="flash">'+
   wordsFor().map(function(w,i){return '<div class="fc" tabindex="0" role="button" data-i="'+i+'"><div class="w">'+w.e+' '+esc(w.w)+'</div><div class="m hidden">'+esc(w.d)+'<br><i>'+esc(w.x)+'</i></div><button type="button" class="ghost sp" aria-label="Listen to '+esc(w.w)+'" style="margin-top:6px;padding:4px 10px">🔊</button></div>';}).join("")+
   '</div><h3>Quick match</h3>';
  var ws=wordsFor(); el.querySelectorAll(".fc").forEach(function(c){
   var w=ws[+c.dataset.i];
   function flip(){c.querySelector(".m").classList.toggle("hidden");}
   c.addEventListener("click",function(e){if(e.target.classList.contains("sp")){speak(w.w);return;}flip();});
   c.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();flip();}});
  });
  var pick=ws.slice(0,lv==="support"?4:6);
  quiz(el,"words",pick.map(function(w,i){var others=ws.filter(function(x){return x!==w;});var o=[w.w,others[(i+1)%others.length].w,others[(i+3)%others.length].w];var r=i%3;var t=o[0];o[0]=o[r];o[r]=t;return{q:"Which word means: \""+w.d+"\"?",o:o,a:r};}));
  useWords(el,ws);
 }
 if(state.s==="grammar"){
  var g=GRAMMAR[lv];
  el.innerHTML='<h2>② '+esc(GRAMMAR.title)+' '+badge()+'</h2><div class="text">'+g.rule+'</div><p>💡 '+g.tip+'</p>';
  quiz(el,"grammar",g.qs);
 }
 if(state.s==="reading"){
  var r=READING[lv];
  el.innerHTML='<h2>③ Reading: '+esc(r.title)+' '+badge()+'</h2><p>Useful words:</p><div class="bank">'+r.bank.map(function(b){return '<span>'+esc(b)+'</span>';}).join("")+'</div><div class="text" id="rtext">'+esc(r.text)+'</div><p><button type="button" class="ghost" id="readit">🔊 Listen to the text</button></p><h3>Questions</h3>';
  document.getElementById("readit").onclick=function(){speak(r.text);};
  quiz(el,"reading",r.qs);
 }
 if(state.s==="say"){
  el.innerHTML='<h2>④ Listen and say '+badge()+'</h2><p id="novoice" class="hidden">Your browser cannot read aloud. Ask your teacher to read the sentences.</p><p>Listen, then repeat. Copy the stress and the rhythm.</p>'+
   '<p class="small">🔊 Listen → 🎤 Record yourself → ▶️ Play it back and compare. Your voice stays on this device only.</p>'+
   SAY[lv].map(function(s,i){return '<div class="q"><div><b>'+(i+1)+'.</b> '+esc(s)+'</div><div class="recbox" data-i="'+i+'"></div></div>';}).join("")+
   '<h3>Your turn to speak</h3><div class="frame">'+SPEAK[lv]+'</div><p><button type="button" id="timer">⏱️ Start 30-second planning time</button> <span id="tleft" aria-live="polite"></span></p><p><b>🎤 Record your answer:</b></p><div id="freerec"></div>';
  el.querySelectorAll(".recbox").forEach(function(b){window.ESRec.mount(b,{model:SAY[lv][+b.dataset.i],max:20,id:U.key+"_say_"+lv+"_"+b.dataset.i,group:GRP,label:CHN+" · Listen and say"});});
  window.ESRec.mount(document.getElementById("freerec"),{max:lv==="stretch"?90:60,id:U.key+"_speak_"+lv,group:GRP,label:CHN+" · Your turn to speak",text:SPEAK[lv].replace(/<[^>]+>/g,"")});
  document.getElementById("timer").onclick=function(){var t=30,s=document.getElementById("tleft");s.textContent=t+"s";var h=setInterval(function(){t--;s.textContent=t>0?t+"s":"Time to speak! 🎤";if(t<=0)clearInterval(h);},1000);};
 }
 if(state.s==="write"){
  var w=WRITE[lv];
  el.innerHTML='<h2>⑤ Writing '+badge()+'</h2><p><b>Task:</b> '+esc(w.task)+'</p><div class="frame"><b>Use this frame:</b><ol>'+w.frame.map(function(f){return '<li>'+esc(f)+'</li>';}).join("")+'</ol></div>'+
   '<p><label for="wr"><b>Write here:</b></label></p><textarea id="wr"></textarea><p class="small" id="wc" aria-live="polite"></p>'+
   '<div class="frame"><b>Check your writing ✔</b><ul><li><label><input type="checkbox"> Capital letter at the start of every sentence</label></li><li><label><input type="checkbox"> Full stop at the end of every sentence</label></li><li><label><input type="checkbox"> -s with he / she (he <i>lives</i>)</label></li><li><label><input type="checkbox"> I used at least 3 new words</label></li>'+(lv!=="support"?'<li><label><input type="checkbox"> I used linking words (and, but, because, also, however)</label></li>':'')+'</ul></div><p><button type="button" onclick="window.print()">🖨️ Print for my teacher</button></p>';
  var ta=document.getElementById("wr"); ta.value=(state.writing||{})[lv]||"";
  function count(){var n=(ta.value.trim().match(/\S+/g)||[]).length;document.getElementById("wc").textContent=n+" words"+(n>=w.min?" ✅":" (aim for "+w.min+"+)");state.writing=state.writing||{};state.writing[lv]=ta.value;save();}
  ta.addEventListener("input",count);count();
 }
 if(state.s==="check"){
  el.innerHTML='<h2>⑥ Mini-check (exam style)</h2><p>'+CHECK.length+' quick questions on the whole chapter. Same for every level.</p>';
  quiz(el,"check",CHECK);
  var sc=Object.keys(state.scores); if(sc.length) el.insertAdjacentHTML("beforeend",'<p class="small">Your saved scores: '+sc.map(function(k){return esc(k)+" "+esc(state.scores[k]);}).join(" · ")+'</p>');
 }
}
function diagHint(){if(!DG||!DG.weak||!DG.weak.length)return;var map={words:"vocab",grammar:"grammar",reading:"reading",write:"writing"},nm={vocab:"vocabulary",grammar:"grammar",reading:"reading",writing:"writing"},sk=map[state.s];
 if(!sk||DG.weak.indexOf(sk)<0||state.lv==="support")return;var el=document.getElementById("s-"+state.s);
 el.insertAdjacentHTML("afterbegin",'<p class="dhint">💡 Your Starting Check suggests <b>🟢 Support</b> for '+nm[sk]+'. <button type="button" class="ghost" id="tosup">Switch to Support</button> You can change level any time.</p>');
 document.getElementById("tosup").onclick=function(){state.lv="support";save();render();};}
var _render=render;render=function(){_render();diagHint();};
document.querySelectorAll(".lv").forEach(function(b){b.onclick=function(){state.lv=b.dataset.lv;save();render();};});
document.querySelectorAll(".tabs button").forEach(function(b){b.onclick=function(){state.s=b.dataset.s;save();render();};});
render();
})();
