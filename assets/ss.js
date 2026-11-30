(function(){
const D = window.SS, $ = (s, r=document) => r.querySelector(s), $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt = n => "₹" + n.toLocaleString("en-IN");
const course = id => D.courses.find(c => c.id === id);
const layerName = id => D.layers.find(l => l.id === id).name;
window.dataLayer = window.dataLayer || [];
function track(event, data={}){ const e = Object.assign({event, page: location.pathname.split("/").pop()||"index.html", t: Date.now()}, data);
  window.dataLayer.push(e); try{ const l = JSON.parse(localStorage.getItem("ss_events")||"[]"); l.push(e); localStorage.setItem("ss_events", JSON.stringify(l.slice(-200))); }catch(x){} }
function collect(email, what){
  const rec = {email, what, page: location.pathname.split("/").pop()||"index.html", t: new Date().toISOString()};
  try{ const l = JSON.parse(localStorage.getItem("ss_emails")||"[]"); l.push(rec); localStorage.setItem("ss_emails", JSON.stringify(l.slice(-50))); }catch(x){}
  const C = D.collect || {}; if(!C.form || !C.email) return;
  try{ const b = new URLSearchParams(); b.append(C.email, email); if(C.what) b.append(C.what, what); if(C.page) b.append(C.page, rec.page);
    fetch(C.form.replace(/\/viewform.*$/,"").replace(/\/$/,"") + "/formResponse", {method:"POST", mode:"no-cors", body:b}).catch(()=>{}); }catch(x){}
}
const hubNode = id => (D.hub||[]).find(n => n.id === id);

let ac;
function bell(vol=.18){ try{ ac = ac || new (window.AudioContext||window.webkitAudioContext)();
  [528, 792].forEach((f,i)=>{ const o=ac.createOscillator(), g=ac.createGain(); o.type="sine"; o.frequency.value=f;
    g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime(vol/(i+1), ac.currentTime+.02);
    g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime+4); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime+4); }); }catch(e){} }

function chrome(active){
  const nav = [["index.html","Home","home"],["free.html","Free","free"],["membership.html","Membership","membership"],["courses.html","Courses","courses"],["workshops.html","Workshops","workshops"],["retreats.html","Retreats","retreats"],["hub.html","Know more","hub"]];
  document.body.insertAdjacentHTML("afterbegin",
   `${/mysoulstudio\.in$|github\.io$/.test(location.hostname) ? "" : `<div class="draft">Draft v3 · not published · copy awaiting audit · videos not recorded yet · TagMango links are placeholders</div>`}
    <header><div class="wrap"><a href="index.html" aria-label="Soul Studio home"><img src="assets/logo-horizontal.png" alt="Soul Studio™ — Peace Within"></a>
    <nav>${nav.map(([h,t,k])=>`<a href="${h}" class="${k===active?"on":""}">${t}</a>`).join("")}</nav>
    <button class="menu-btn" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button></div></header>
    <div class="msheet" id="msheet" aria-hidden="true"><button class="mclose" aria-label="Close menu">Close ✕</button>
      ${nav.map(([h,t,k])=>`<a href="${h}" class="${k===active?"on":""}">${t}</a>`).join("")}<p class="msub">Breathe in. Breathe out.</p></div>`);
  document.body.insertAdjacentHTML("beforeend",
   `${active!=="free"?`<div class="mbar"><a class="btn" href="free.html">Start free</a><span>Ten minutes. No card.</span></div>`:""}
    <div class="breathe-strip"><i></i>Breathe in. Breathe out. Peace Within.<i></i></div>
    <footer><div class="wrap"><img src="assets/logo-horizontal.png" alt="Soul Studio™ — Peace Within"><span>Soul Studio™ · Bangalore · Every price includes GST · Peace Within</span></div></footer>
    <div class="modal" id="modal" role="dialog" aria-modal="true"><div class="box"><button class="x" aria-label="Close">Close ✕</button><div id="mbody"></div></div></div>`);
  const sh=$("#msheet"), mb=$(".menu-btn"), setM=o=>{ sh.classList.toggle("on",o); document.body.classList.toggle("locked",o); mb.setAttribute("aria-expanded",o); sh.setAttribute("aria-hidden",!o); };
  mb.onclick=()=>setM(true); $(".mclose").onclick=()=>setM(false); sh.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setM(false)));
  if($(".mbar")) document.body.classList.add("has-mbar");
  $("#modal .x").onclick = closeModal; $("#modal").addEventListener("click", e => { if(e.target.id==="modal") closeModal(); });
  document.addEventListener("keydown", e => { if(e.key==="Escape") closeModal(); });
}
function closeModal(){ $("#modal").classList.remove("on"); document.body.classList.remove("locked"); $("#mbody").innerHTML=""; stopTools(); }

function reveal(){ const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }), {threshold:.12});
  $$(".rv").forEach(el => io.observe(el)); }

const AUD = "assets/audio/";
let VO = null;
function unlockVoice(){ try{ VO = VO || new Audio(); VO.preload="auto"; VO.src = AUD+"be-breathless.mp3"; VO.muted = true;
  const p = VO.play(); if(p) p.then(()=>{ VO.pause(); VO.currentTime=0; VO.muted=false; }).catch(()=>{ VO.muted=false; }); else VO.muted=false;
  ["inhale","hold","long-exhale"].forEach(n=>{ const a=new Audio(); a.preload="auto"; a.src=AUD+n+".mp3"; }); }catch(e){} }
function gate(){
  try{ if(sessionStorage.getItem("ss_gate")) return; }catch(e){}
  document.body.classList.add("locked");
  document.body.insertAdjacentHTML("afterbegin", `<div id="gate" aria-label="Breathing gate">
    <button class="skip">Enter without breathing →</button>
    <div class="g" id="g1"><h1>Restless?</h1><button class="tap">Tap to breathe</button><div class="shimmer">let's breathe</div></div>
    <div class="g" id="g2" style="display:none"><div class="cue" id="cue"></div></div>
    <div class="g" id="g3" style="display:none"><div class="orb" id="orb"></div><div class="phase" id="ph"></div><div class="sub" id="sb"></div><div class="count" id="ct"></div></div></div>`);
  const G = $("#gate"); const t = (ms,f) => new Promise(r => setTimeout(()=>{f&&f(); r();}, ms));
  t(600, ()=>$("#g1 h1").classList.add("show")); t(1800, ()=>$("#g1 .tap").classList.add("show")); t(2800, ()=>$("#g1 .shimmer").classList.add("show"));
  let stop=false; const voice = n => { try{ const a = VO || new Audio(); a.muted=false; a.src=AUD+n+".mp3"; a.volume=.9; a.play().catch(()=>{}); }catch(e){} };
  const done = () => { if(!stop) track(G.dataset.full?"gate_completed":"gate_skipped"); stop=true; try{ sessionStorage.setItem("ss_gate","1"); }catch(e){} G.classList.add("out"); document.body.classList.remove("locked"); setTimeout(()=>G.remove(),1700); };
  $(".skip",G).onclick = done;
  $(".tap",G).onclick = async () => {
    unlockVoice(); bell(.12); const g1=$("#g1"), g2=$("#g2"), g3=$("#g3"), cue=$("#cue"); $$("#g1 > *").forEach(e=>e.classList.remove("show")); await t(1400); if(stop) return; g1.style.display="none"; g2.style.display="flex";
    for(const c of ["Put on your headset.","Set everything aside for two minutes.","You're about to breathe with intention."]){
      if(stop) return; cue.textContent=c; cue.style.opacity=1; await t(2600); cue.style.opacity=0; await t(1200); }
    if(stop) return; g2.style.display="none"; g3.style.display="flex"; bell(.2);
    const ph=$("#ph"), sb=$("#sb"), orb=$("#orb"), ct=$("#ct");
    const cyc=[["be breathless","for a moment",3,.6,"be-breathless"],["inhale","fill your belly",5,1.25,"inhale"],["hold","retain your breath",3,1.25,"hold"],["long exhale","release & let go",8,.6,"long-exhale"]];
    for(let i=1;i<=3;i++){ for(const [p,s,sec,sc,v] of cyc){ if(stop) return;
        ct.textContent=`breath ${i} of 3`; ph.textContent=p; sb.textContent=s; orb.style.transitionDuration=sec+"s"; orb.style.transform=`scale(${sc})`; voice(v); await t(sec*1000); } }
    if(stop) return; G.dataset.full="1"; bell(.2); ph.textContent="Peace Within"; sb.textContent="Welcome."; ct.textContent=""; await t(2600); done();
  };
}

let timers=[];
function stopTools(){ timers.forEach(clearInterval); timers.forEach(clearTimeout); timers=[]; }
function toolHTML(kind){
  if(kind==="breath") return `<div class="tool" data-tool="breath"><div class="pacer"></div><div class="lab">Ready</div>
    <div class="row"><button class="chip on" data-p="4,6">Settle · in 4, out 6</button><button class="chip" data-p="4,8">Switch off · in 4, out 8</button><button class="chip" data-p="6,4">Wake · in 6, out 4</button></div>
    <button class="btn sm go">Breathe with this</button><span class="ctx">Follow the circle. Two minutes is enough.</span></div>`;
  const mins = kind==="stillness" ? [5,10,15] : [2,5,10];
  return `<div class="tool" data-tool="timer"><div class="clock">${mins[0]}:00</div><div class="lab">${kind==="stillness"?"Sit, and let the bell find you":"Hold, breathe, feel"}</div>
    <div class="row">${mins.map((m,i)=>`<button class="chip ${i?"":"on"}" data-m="${m}">${m} min</button>`).join("")}</div>
    <button class="btn sm go">Start</button><span class="ctx">A soft bell starts and ends it.</span></div>`;
}
function wireTool(root){
  const tl = $(".tool", root); if(!tl) return;
  $$(".chip", tl).forEach(c => c.onclick = () => { $$(".chip", tl).forEach(x=>x.classList.toggle("on", x===c));
    if(c.dataset.m){ $(".clock",tl).textContent = c.dataset.m+":00"; } });
  $(".go", tl).onclick = () => { stopTools(); bell(); track("tool_used",{tool:tl.dataset.tool});
    if(tl.dataset.tool==="breath"){ const [i,o] = $(".chip.on",tl).dataset.p.split(",").map(Number), pc=$(".pacer",tl), lab=$(".lab",tl); let end=Date.now()+120000;
      const run = () => { if(Date.now()>end){ lab.textContent="Peace Within"; bell(); return; }
        lab.textContent="Breathe in"; pc.style.transition=`transform ${i}s ease-in-out`; pc.style.transform="scale(1)";
        timers.push(setTimeout(()=>{ lab.textContent="Breathe out"; pc.style.transition=`transform ${o}s ease-in-out`; pc.style.transform="scale(.55)";
          timers.push(setTimeout(run, o*1000)); }, i*1000)); };
      run();
    } else { let s = +$(".chip.on",tl).dataset.m*60; const ck=$(".clock",tl);
      const iv=setInterval(()=>{ s--; ck.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; if(s<=0){ clearInterval(iv); bell(); $(".lab",tl).textContent="Peace Within"; } },1000); timers.push(iv); }
  };
}

function videoBlock(el, v, o={}){
  const id = "v"+Math.random().toString(36).slice(2,7);
  const next = o.next || {href:"free.html", label:"Join free", ctx:"A ten-minute practice and one live class a week."};
  el.innerHTML = `<div class="vb" id="${id}">
    <div class="player" tabindex="0" role="button" aria-label="Play ${esc(v.title)}">
      ${v.src?`<video preload="none" playsinline src="${v.src}"></video>`:""}<div class="play"></div><span class="pfree">Free</span><span class="pmeta">${esc(v.len)}${o.ep?" · "+esc(o.ep):""}</span>
      <div class="soon"><p>This video is being recorded.</p><span>Leave your email below and it reaches you first.</span></div></div>
    <div class="vhead"><h3>${esc(v.title)}</h3><p>${esc(v.hook||"")}</p></div>
    <button class="vmore" type="button">Notes, practice tool and card</button>
    <div class="tabs">${["In this video","Feel for","Try it now","Practice card","Transcript","Why we did this"].map((t,i)=>`<button class="${i?"":"on"}" data-i="${i}">${t}</button>`).join("")}</div>
    <div class="pane on"><ol>${v.keynotes.map(k=>`<li>${esc(k)}</li>`).join("")}</ol></div>
    <div class="pane"><ul>${v.feel.map(k=>`<li>${esc(k)}</li>`).join("")}</ul><p class="ctx">Each practice names something you can feel. If you feel it, it is working.</p></div>
    <div class="pane">${toolHTML(v.tool||"breath")}</div>
    <div class="pane"><div class="pcard"><p class="tag">Soul Studio™ · Practice card</p><h4>${esc(v.title)}</h4>
        <ol>${v.feel.map(k=>`<li>${esc(k)}</li>`).join("")}</ol><p class="lad">Body first. Breath next. Stillness follows.</p></div>
        <div class="vcta" style="padding:16px 0 0"><button class="btn ghost sm pr">Print or save as PDF</button><span class="ctx" style="margin:0">Keep it where you practise.</span></div></div>
    <div class="pane"><p class="tr">“${esc(v.transcript||v.keynotes[0])}”</p><p class="ctx">Full transcript with the video.</p></div>
    <div class="pane"><p>Every video ends with a minute on why we practise it this way. Go deeper here:</p>
      <div class="whyl">${(D.why&&D.why[v.id]||[]).map(hubNode).filter(Boolean).map(n=>`<a class="whyn" data-n="${n.id}" href="hub.html?n=${n.id}"><b>${esc(n.q)}</b><span>${esc(n.t)}</span></a>`).join("")||"<span class='ctx'>Notes for this video are being written.</span>"}</div></div>
    <div class="vcta"><a class="btn" href="${next.href}">${esc(next.label)}</a>
      <a class="btn ghost sm" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("A calm ten minutes: "+v.title+" — Soul Studio, Peace Within")}">Send to someone</a>
      <span class="ctx" style="flex-basis:100%;margin:0">${esc(next.ctx)}</span></div>
    <div class="capture"><strong>Want the next one?</strong> One practice a week, in your inbox. <form><input type="email" required placeholder="Your email" aria-label="Your email"><button class="btn sm">Send me one</button></form></div>
  </div>`;
  const root = $("#"+id), pl = $(".player", root);
  $(".vmore", root).onclick = () => root.classList.add("open");
  $$(".tabs button", root).forEach(b => b.onclick = () => { $$(".tabs button",root).forEach(x=>x.classList.toggle("on",x===b)); $$(".pane",root).forEach((p,i)=>p.classList.toggle("on", i==+b.dataset.i)); });
  $$(".whyn", root).forEach(a => a.addEventListener("click", () => track("endcard_clicked",{video:v.id, node:a.dataset.n})));
  $(".capture form", root).addEventListener("submit", e => { e.preventDefault(); const f=e.currentTarget; collect($("input",f).value.trim(), "weekly:"+v.id);
    track("email_captured",{from:"video", video:v.id}); f.innerHTML="<em>Received. Peace Within.</em>"; });
  const play = () => { track("free_video_played",{video:v.id}); const vid=$("video",pl); if(vid){ vid.controls=true; vid.play(); vid.ontimeupdate=()=>{ if(vid.currentTime/vid.duration>.8) $(".capture",root).classList.add("on"); }; $(".play",pl).style.display="none"; }
    else { $(".soon",pl).classList.add("on"); $(".capture",root).classList.add("on"); } };
  pl.onclick = play; pl.onkeydown = e => { if(e.key==="Enter"||e.key===" "){ e.preventDefault(); play(); } };
  $(".pr", root).onclick = () => { const c=$(".pcard",root); c.classList.add("printing"); window.print(); c.classList.remove("printing"); };
  wireTool(root);
}

function epCard(c){ return `<button class="ep rv" data-c="${c.id}"><div class="th" data-l="${c.layer}"><div class="play"></div><b>${esc(c.title)}</b></div>
  <div class="bd"><small>${layerName(c.layer)} · Episode 1 free · ${esc(c.ep1.len)}</small><p>${esc(c.ep1.title.replace(/^Episode 1 · /,""))}</p></div></button>`; }
function library(el, mode="rail", filter=null){
  const list = D.courses.filter(c => !filter || c.layer===filter || (typeof filter==="number" && c.states.includes(filter)));
  el.innerHTML = `<div class="${mode}">${list.map(epCard).join("")}</div>`;
  $$(".ep", el).forEach(b => b.onclick = () => openEpisode(b.dataset.c)); reveal();
}
function courseVideo(c){ return { id:c.id, title:c.ep1.title, len:c.ep1.len, src:"", tool:c.tool, hook:`${c.title}: ${c.sub}`, keynotes:c.keynotes, feel:c.feel,
  transcript:`Welcome to day one of ${c.title}. Today we do one thing, and we do it slowly.` }; }
function openEpisode(id){ const c=course(id); $("#mbody").innerHTML=`<div id="mv"></div>`;
  videoBlock($("#mv"), courseVideo(c), {ep:`${layerName(c.layer)} · 21 or 48 days`, next:{href:`course.html?c=${c.id}`, label:"See the full course", ctx:`21 days ₹5,001 · 48 days ₹10,001 · ₹100 back for every day in a row.`}});
  $("#modal").classList.add("on"); document.body.classList.add("locked"); }

function reward(el, start=21){
  el.innerHTML = `<div class="calc" aria-live="polite"><div class="seg"><button data-len="21" data-p="5001">21 days</button><button data-len="48" data-p="10001">48 days</button></div>
    <label>Days in a row you practise: <strong class="dv"></strong></label><input type="range" min="0">
    <div class="dots"></div><div class="rows"><div><span>You pay</span><span class="py"></span></div><div><span>Back to you</span><span class="bk"></span></div>
    <div class="eff"><span>Your course costs</span><span class="ef"></span></div></div></div>`;
  const r=$("input",el); let L,P;
  const set = b => { $$(".seg button",el).forEach(x=>x.classList.toggle("on",x===b)); L=+b.dataset.len; P=+b.dataset.p; r.max=L; r.value=L; calc(); };
  const calc = () => { const d=+r.value; $(".dv",el).textContent=d; $(".py",el).textContent=fmt(P); $(".bk",el).textContent=fmt(d*100); $(".ef",el).textContent=fmt(P-d*100);
    $(".dots",el).innerHTML=Array.from({length:L},(_,i)=>`<i class="${i<d?"on":""}"></i>`).join(""); };
  $$(".seg button",el).forEach(b=>b.onclick=()=>set(b)); r.oninput=calc; set($(`.seg button[data-len="${start}"]`,el));
}

function interest(el, what, label="Tell me first"){
  el.innerHTML = `<form class="intf"><input type="email" required placeholder="Your email" aria-label="Your email"><button class="btn sm">${esc(label)}</button></form><span class="ctx">One email when it opens. Nothing else.</span>`;
  $("form", el).onsubmit = e => { e.preventDefault(); collect($("input",e.currentTarget).value.trim(), what); track("interest_registered",{what}); el.innerHTML = `<p style="font-family:var(--serif);font-size:20px">Noted. You will hear first. Peace Within.</p>`; };
}
window.SSUI = { track, hubNode, interest, chrome, reveal, gate, videoBlock, library, openEpisode, reward, course, courseVideo, layerName, esc, fmt, $, $$ };
})();
