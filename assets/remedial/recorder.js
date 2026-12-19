/* English Steps to Success · tiny voice recorder.
   The latest recording for each task is kept on this device only (in the browser's IndexedDB).
   Nothing is uploaded. Students can listen again on the "My work" page and delete recordings. */
(function(){
"use strict";
var active=null,dbp=null;
function ok(){return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);}
function db(){
 if(dbp)return dbp;
 dbp=new Promise(function(res,rej){
  if(!window.indexedDB)return rej();
  try{var r=indexedDB.open("es_t2_rec",1);
   r.onupgradeneeded=function(){r.result.createObjectStore("rec",{keyPath:"id"});};
   r.onsuccess=function(){res(r.result);};r.onerror=function(){rej();};}catch(e){rej();}
 });
 dbp.catch(function(){});
 return dbp;
}
function tx(mode,fn){return db().then(function(d){return new Promise(function(res,rej){var t=d.transaction("rec",mode),s=t.objectStore("rec"),out=fn(s);t.oncomplete=function(){res(out&&out.result);};t.onerror=function(){rej();};});});}
function put(o){return tx("readwrite",function(s){s.put(o);}).catch(function(){});}
function get(id){return tx("readonly",function(s){return s.get(id);}).catch(function(){return null;});}
function list(group){return tx("readonly",function(s){return s.getAll();}).then(function(a){return (a||[]).filter(function(r){return !group||r.group===group;}).sort(function(x,y){return x.when-y.when;});}).catch(function(){return [];});}
function del(id){return tx("readwrite",function(s){s.delete(id);}).catch(function(){});}

function mount(box,opts){
 opts=opts||{};
 box.classList.add("rec");
 box.innerHTML='<button type="button" class="recb" aria-pressed="false">🎤 Record</button> <button type="button" class="ghost playb" disabled>▶️ Play me</button>'+(opts.model?' <button type="button" class="ghost modelb">🔊 Model</button>':'')+' <span class="small recs" aria-live="polite"></span>';
 var rb=box.querySelector(".recb"),pb=box.querySelector(".playb"),s=box.querySelector(".recs"),url=null,audio=null,mr=null,stream=null,timer=null;
 var mb=box.querySelector(".modelb");
 function load(blob){if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);audio=new Audio(url);pb.disabled=false;rb.textContent="🎤 Record again";}
 if(opts.id)get(opts.id).then(function(r){if(r&&r.blob&&!audio){load(r.blob);s.textContent="💾 Saved on this device.";}});
 if(mb)mb.addEventListener("click",function(){if(window.speechSynthesis){var u=new SpeechSynthesisUtterance(opts.model);u.lang="en-GB";u.rate=0.85;speechSynthesis.cancel();speechSynthesis.speak(u);}});
 function stop(){if(mr&&mr.state!=="inactive")mr.stop();}
 rb.addEventListener("click",function(){
  if(mr&&mr.state==="recording"){stop();return;}
  if(!ok()){s.textContent="Recording does not work in this browser. Say it aloud to a partner instead.";return;}
  if(active&&active!==stop)active();
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
   stream=st;var chunks=[];mr=new MediaRecorder(st);active=stop;
   mr.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data);};
   mr.onstop=function(){clearTimeout(timer);stream.getTracks().forEach(function(t){t.stop();});
    var blob=new Blob(chunks,{type:mr.mimeType||"audio/webm"});load(blob);
    rb.setAttribute("aria-pressed","false");rb.classList.remove("on");
    s.textContent="✅ Done! Press ▶️ to listen to yourself"+(opts.model?", then 🔊 to compare.":".");active=null;
    if(opts.id)put({id:opts.id,group:opts.group||"",label:opts.label||"",text:(typeof opts.text==="function"?opts.text():opts.text)||opts.model||"",blob:blob,when:Date.now()}).then(function(){s.textContent+=" 💾 Saved in My work.";});
    if(opts.onDone)opts.onDone();};
   mr.start();rb.textContent="⏹️ Stop";rb.setAttribute("aria-pressed","true");rb.classList.add("on");s.textContent="🔴 Recording… speak now.";
   timer=setTimeout(stop,(opts.max||30)*1000);
  }).catch(function(){s.textContent="Please allow the microphone, then try again. Or say it aloud to a partner.";});
 });
 pb.addEventListener("click",function(){if(audio){audio.currentTime=0;audio.play();}});
}
window.ESRec={mount:mount,list:list,del:del};
})();
