/* English site: analytics (asks first in Europe), film sound, link tags, inquiry form */
(function(){
"use strict";
var L=/^(127\.0\.0\.1|localhost)$/.test(location.hostname),q=new URLSearchParams(location.search),RE=/^[A-Za-z0-9_-]{1,40}$/;
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
var from=q.get("from");if(from&&RE.test(from))store("vec-from",from);else{from=store("vec-from");if(!RE.test(from||""))from=null;}
window.enTrack=function(n,p){if(window.gtag)gtag("event",n,p||{});};
// 같은 꼬리표 규칙: 한국어 페이지의 gaCamp와 동일
function camp(){try{var f=q.get("from");if(!f||!RE.test(f)||q.get("utm_source"))return;var M={v:["youtube","video"],yt:["youtube","video"],nv:["naver","cpc"],meta:["meta","paid_social"],ig:["instagram","social"],dm:["direct_message","dm"]},m=M[f.split("_")[0]]||["from_link","link"],u=new URLSearchParams(location.search);u.set("utm_source",m[0]);u.set("utm_medium",m[1]);u.set("utm_campaign",f);history.replaceState(history.state,"",location.pathname+"?"+u+location.hash);}catch(e){}}
function analytics(){if(L)return;var d=document,s=d.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=G-ST0T6DT1GY";d.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag("js",new Date());camp();gtag("config","G-ST0T6DT1GY");
  window.clarity=window.clarity||function(){(clarity.q=clarity.q||[]).push(arguments);};var c=d.createElement("script");c.async=true;c.src="https://www.clarity.ms/tag/zpbz5207y0";d.head.appendChild(c);}
var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"";}catch(e){}
var eu=/^(Europe\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Asia\/Nicosia)/.test(tz)||(L&&q.get("eu")==="1"),ok=store("en-cookies");
if(!eu||ok==="yes")analytics();
else if(ok!=="no"){var b=document.createElement("div");b.className="eu";b.setAttribute("role","region");b.setAttribute("aria-label","Cookies");
  b.innerHTML='We use analytics cookies to see how visitors use this site. See our <a href="/en/privacy.html">privacy notice</a>.<div><button class="btn line" data-c="no">Decline</button><button class="btn line" data-c="yes">Accept</button></div>';
  b.addEventListener("click",function(e){var c=e.target.getAttribute("data-c");if(!c)return;store("en-cookies",c);b.remove();if(c==="yes")analytics();});document.body.appendChild(b);}
// films
var still=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll(".film").forEach(function(f){var v=f.querySelector("video"),s=f.querySelector(".sound");if(still){v.removeAttribute("autoplay");v.pause();if(s)s.textContent="Play with sound";}
  if(s)s.onclick=function(){v.loop=false;v.muted=false;v.currentTime=0;v.controls=true;s.hidden=true;v.play();enTrack("video_sound",{place:"en"});};});
var mv=[].slice.call(document.querySelectorAll("video[data-move]"));mv.forEach(function(v){v.addEventListener("play",function(){mv.forEach(function(o){if(o!==v)o.pause();});enTrack("move_play",{move:v.dataset.move});});});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-ev]");if(a)enTrack(a.dataset.ev,{place:a.dataset.place||"en"});});
// inquiry
var F=document.getElementById("inq");if(!F)return;
var $=function(i){return document.getElementById(i);},p=q.get("product"),lay=null;
if(p==="vector"||p==="reformer"||p==="both")$("i-product").value=p;
try{lay=sessionStorage.getItem("en-layout");}catch(e){}
if(!/^https?:\/\/[^\s"<>]+\/en\/planner\/[^\s"<>]*$/.test(lay||"")||lay.length>4000)lay=null;
if(lay){$("i-lay").hidden=false;$("i-lay-a").href=lay;$("i-lay-x").onclick=function(){lay=null;try{sessionStorage.removeItem("en-layout");}catch(e){}$("i-lay").hidden=true;};}
var SB="https://oxeyqqdzflwqoxoktees.supabase.co/rest/v1/export_inquiries",KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im94ZXlxcWR6Zmx3cW94b2t0ZWVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIzMTM2MzYsImV4cCI6MjEwNzg4OTYzNn0.LFaO2N8xsntW6Q9zpuybzUumUxfQr4PgFEcG7LK-Ths";
F.addEventListener("submit",function(e){e.preventDefault();
  var v=function(i){return $(i).value.trim();},bad=[],need=[["i-name","your name"],["i-company","company"],["i-country","country"],["i-email","a valid email address"],["i-type","business type"],["i-product","product"]];
  need.forEach(function(n){var x=!v(n[0])||(n[0]==="i-email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v(n[0])));$(n[0]).setAttribute("aria-invalid",x);if(x)bad.push(n);});
  if(!$("i-ok").checked)bad.push(["i-ok","your consent to the privacy notice"]);
  if(bad.length){$("i-err").textContent="Please add: "+bad.map(function(n){return n[1];}).join(", ")+".";$(bad[0][0]).focus();return;}
  $("i-err").textContent="";
  var now=new Date().toISOString(),row={name:v("i-name"),company:v("i-company"),country:v("i-country"),email:v("i-email"),phone:v("i-phone")||null,buyer_type:v("i-type"),product:v("i-product"),quantity:v("i-qty")||null,message:v("i-msg")||null,layout_url:lay,from_tag:from,privacy_agreed_at:now,privacy_version:"2026-12-26-en",marketing_agreed_at:$("i-news").checked?now:null};
  var btn=$("i-send");btn.disabled=true;btn.textContent="Sending…";
  var done=function(){enTrack("generate_lead",{form:"export",product:row.product});F.innerHTML='<div class="full" id="i-done" tabindex="-1"><h3>Thank you. We have received your inquiry.</h3><p class="muted" style="margin-top:8px">We will check the product, destination and quantity, then reply to the email address you gave us.</p></div>';$("i-done").focus();};
  if(L){window.__lastRow=row;done();return;}
  var c=new AbortController(),t=setTimeout(function(){c.abort();},12000);
  fetch(SB,{method:"POST",signal:c.signal,headers:{apikey:KEY,Authorization:"Bearer "+KEY,"Content-Type":"application/json","Content-Profile":"calc",Prefer:"return=minimal"},body:JSON.stringify(row)}).then(function(r){clearTimeout(t);if(!r.ok)throw r.status;done();}).catch(function(){btn.disabled=false;btn.textContent="Send inquiry";$("i-err").textContent="Your inquiry could not be sent. Please try again in a moment, or message us on WhatsApp at +82-10-3649-0224.";});
});
})();
