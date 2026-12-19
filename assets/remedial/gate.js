/* Term 2 gate · English Steps to Success.
   Students must finish the start-of-term diagnostic (es_t2_diag.pre) before Term 2 pages open.
   Teachers and visitors (join box group "visitor", or es_t2_role = "visitor") can browse everything. */
(function(){
"use strict";
function get(k){try{return JSON.parse(localStorage.getItem(k)||"null");}catch(e){return null;}}
function visitor(){var p=get("english_steps_student_v3")||{};if(p.group==="visitor")return true;try{return localStorage.getItem("es_t2_role")==="visitor";}catch(e){return false;}}
var d=get("es_t2_diag");
window.ES_DIAG=d&&d.pre?d.pre:null;
if(window.ES_DIAG||visitor())return;
function show(){
 var g=document.createElement("div");g.className="dgate";g.setAttribute("role","dialog");g.setAttribute("aria-modal","true");g.setAttribute("aria-labelledby","dgt");
 g.innerHTML='<div class="card"><h2 id="dgt">🧭 First, take the Starting Check</h2><p>Before you start Term 2, take a short 30-minute test. It finds the best level for you: 🟢 Support, 🟡 Core or 🔵 Stretch.</p>'+
  '<p><a class="hbtn lib" href="../diagnostic.html" id="dgo">▶️ Take the Starting Check</a></p>'+
  '<p class="small">Teacher or visitor? <button type="button" class="ghost" id="dvis">I\'m a teacher or visitor</button></p></div>';
 document.body.appendChild(g);
 Array.prototype.forEach.call(document.body.children,function(c){if(c!==g&&c.id!=="es-join"){c.setAttribute("inert","");c.setAttribute("aria-hidden","true");}});
 document.getElementById("dgo").focus();
 var iv=setInterval(function(){var dd=get("es_t2_diag");if(visitor()||(dd&&dd.pre)){clearInterval(iv);g.remove();Array.prototype.forEach.call(document.body.children,function(c){c.removeAttribute("inert");c.removeAttribute("aria-hidden");});}},800);   // e.g. chose "teacher / visitor" in the join box
 document.getElementById("dvis").onclick=function(){try{localStorage.setItem("es_t2_role","visitor");}catch(e){}location.reload();};
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",show);else show();
})();
