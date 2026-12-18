/* ===== Editable content ===== */
const LOC="Jakarta Selatan, ID";
const CONTACT={email:"hello@example.com",linkedin:"",github:"",cv:""};
const PROJECTS=[
 {t:"Checkout flow study",cat:"Web application testing",y:"Sample",o:"A sample study of a login and checkout flow.",scope:"Functional, regression, exploratory",tools:"Browser DevTools, spreadsheet"},
 {t:"REST endpoint checks",cat:"API testing",y:"Sample",o:"A sample set of request and response validations.",scope:"Status codes, payloads, errors",tools:"Postman"},
 {t:"Smoke test script",cat:"Automation testing",y:"Sample",o:"A sample script for a critical user path.",scope:"Smoke and regression",tools:"Playwright"},
 {t:"Mobile app review",cat:"Mobile application testing",y:"Sample",o:"A sample test pass on a mobile app’s main screens.",scope:"Usability, compatibility",tools:"Real device, emulator"}];
const STEPS=[["Observe","Watch how the product is used and where people hesitate."],["Analyze","Work out what could go wrong and what matters most."],["Test","Design scenarios and run them, expected and unexpected."],["Report","Write clear, reproducible findings."],["Improve","Retest fixes and feed lessons back."]];
const EXP=[["2026","QA Analyst intern, AWMI (Jan–Mar): functional test cases, manual testing, bug reports"],["Now","Sistem dan Teknologi Informasi student, Cakrawala University"]];
const SKILLS=[["Manual testing",["Functional testing","Regression testing","Exploratory testing","Test scenario design","Test case creation"]],["API testing",["Request validation","Response validation","HTTP status codes","Postman"]],["Automation testing",["Playwright","Selenium","Test scripts"]],["Quality documentation",["Test plan","Test cases","Bug reports","Execution reports"]]];
const CASES=[["TC-001","Login with valid credentials","Account exists","1. Open /login 2. Enter valid email and password 3. Submit","User lands on dashboard","Demo: as expected","Pass"],["TC-002","Login with wrong password","Account exists","1. Open /login 2. Enter wrong password 3. Submit","Clear error message shown","Demo: generic error shown","Fail"]];
const BUGS=[["BUG-101","Error message clipped on small screens","Chrome 120, 390px","1. Open /login at 390px 2. Submit empty form","Error visible","Error clipped","Medium","High","Open"],["BUG-102","Cart total ignores coupon","Firefox, desktop","1. Add item 2. Apply coupon","Total reduced","Total unchanged","High","High","In progress"],["BUG-103","Typo on checkout button","Safari iOS","Open checkout","“Place order”","“Place oder”","Low","Low","Resolved"]];
const VALUES=[
 {name:"Mapalus",tag:"Collaboration",desc:"Working together rather than pointing fingers. QA shares findings early so teams fix issues together.",quote:"Quality is a team habit, not a final gate."},
 {name:"Teliti",tag:"Detail",desc:"Checking negative paths, awkward screen sizes, and tiny wording glitches users notice right away.",quote:"Small slips add up to lost trust."},
 {name:"Empati",tag:"User focus",desc:"Testing like someone in a hurry on a slow connection, not just following the happy path.",quote:"If it confuses a tester, it will confuse a user."}];
const HINTS={
 work:"scroll ↓ · testing voyage",
 about:"scroll ↓ · roots & field notes",
 playground:"scroll ↓ · mini bug hunt",
 contact:"scroll ↓ · pre-send checklist"};
const BUG_HUNT_INFO={
 M1:"Copy typo: “Emial” should be “Email” (Low).",
 M2:"Button typo: “Sign inn” should be “Sign in” (Low).",
 M3:"Clipped error: text overflows container at narrow width (Medium)."};
const TRIAGE_MAP={
 "High-High":["Ship blocker","Critical impact and urgent fix — pause release and resolve immediately."],
 "High-Med":["Important fix","Severe impact on a less-common path — schedule near the top of the sprint."],
 "High-Low":["Plan carefully","Bad crash in a rare edge case — track and fix before broad rollout."],
 "Med-High":["User-facing urgency","Moderate defect visible to many users — prioritize for the next patch."],
 "Med-Med":["Standard backlog","Balanced impact and urgency — slot into normal sprint planning."],
 "Med-Low":["Queue for later","Noticeable minor flow friction — pick up when core tasks stabilize."],
 "Low-High":["Quick visible polish","Tiny glitch like a homepage typo — fast win that protects credibility."],
 "Low-Med":["Routine polish","Low technical risk with visible value — bundle into UI cleanup."],
 "Low-Low":["Nice to have","Minor cosmetic issue on an edge screen — fix opportunistically."]};

/* ===== Core refs ===== */
const $=id=>document.getElementById(id),root=document.documentElement;
const views=[...document.querySelectorAll(".view")],links=[...document.querySelectorAll(".top nav a")];
const ls=$("ls"),mn=$("mn"),mobSlot=$("mob-ls-slot");
const lsecs={work:$("ls-work"),about:$("ls-about"),playground:$("ls-play"),contact:$("ls-contact")};
const sea=$("sea"),lit=$("lit"),route=$("route"),boat=$("boat"),stopEls=[...document.querySelectorAll(".stop")];
const pathLen=sea.getTotalLength()||1000;
const abSpine=$("ab-spine"),abFill=$("ab-fill"),abNodes=[...document.querySelectorAll(".ab-node")];
const mqMob=matchMedia("(max-width:768px)");
const mqRed=matchMedia("(prefers-reduced-motion:reduce)");
const mqFine=matchMedia("(hover:hover) and (pointer:fine)");

/* ===== Progress & circular text ===== */
function onPage(){
  const e=mqMob.matches?document.scrollingElement:mn;
  const max=e.scrollHeight-e.clientHeight;
  $("prog").style.transform=`scaleX(${max>0?e.scrollTop/max:0})`;
  if(document.body.dataset.v==="about")$("tp").setAttribute("startOffset",String(60-e.scrollTop*.9));
}

/* ===== Left scroll stories: Work voyage & About spine ===== */
let goal=0,now=0,raf=0;
function paintVoy(v){
  const pt=sea.getPointAtLength(v*pathLen);
  boat.style.left=pt.x+"%";
  boat.style.top=pt.y/10+"%";
  lit.style.clipPath=`inset(0 0 ${100-pt.y/10}% 0)`;
  stopEls.forEach(e=>e.classList.toggle("done",v>0&&pt.y/1000*route.offsetHeight>=e.offsetTop+e.offsetHeight/2-4));
}
function sail(){
  now+=(goal-now)*(root.dataset.motion==="off"?1:.12);
  if(Math.abs(goal-now)<.001)now=goal;
  paintVoy(now);
  raf=now===goal?0:requestAnimationFrame(sail);
}
function resetVoy(){
  cancelAnimationFrame(raf);raf=0;goal=0;now=0;paintVoy(0);
}
function updateVoy(){
  if(document.body.dataset.v!=="work")return;
  const b=route.getBoundingClientRect();
  if(!b.height)return;
  goal=Math.min(1,Math.max(0,(innerHeight*.62-b.top)/b.height));
  if(!raf)raf=requestAnimationFrame(sail);
}
function updateAboutSpine(){
  if(document.body.dataset.v!=="about")return;
  const b=abSpine.getBoundingClientRect();
  if(!b.height)return;
  const p=Math.min(1,Math.max(0,(innerHeight*.72-b.top)/b.height));
  abFill.style.transform=`scaleY(${p})`;
  abNodes.forEach((n,i)=>n.classList.toggle("lit",p>=(i+0.15)/abNodes.length||p>0.95));
}
function updateLeftScroll(){
  updateVoy();
  updateAboutSpine();
}

/* ===== Sync active extra panel into mobile slot ===== */
function syncMobExtras(){
  const vid=document.body.dataset.v||"work";
  Object.values(lsecs).forEach(el=>ls.append(el));
  if(mqMob.matches&&vid!=="work"&&lsecs[vid])mobSlot.append(lsecs[vid]);
  updateLeftScroll();
  onPage();
}
mqMob.addEventListener("change",syncMobExtras);

/* ===== Routing ===== */
function show(){
  const id=(location.hash||"#work").slice(1),v=views.find(x=>x.id===id)||views[0];
  document.body.dataset.v=v.id;
  views.forEach(x=>x.classList.toggle("on",x===v));
  links.forEach(a=>a.hash==="#"+v.id?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  $("hint-tx").textContent=HINTS[v.id]||"scroll ↓";
  scrollTo(0,0);mn.scrollTop=0;ls.scrollTop=0;
  resetVoy();
  abFill.style.transform="scaleY(0)";abNodes.forEach(n=>n.classList.remove("lit"));armRv();
  syncMobExtras();
  document.title=v.getAttribute("aria-label")+" — Qonita Putri Amalia Firdausah";
  onPage();
}

/* ===== Original cycling transitions (all 6 restored as default) ===== */
let run=0,k=0,box=null,lx=innerWidth/2,ly=innerHeight/2;
addEventListener("pointerdown",e=>{lx=e.clientX;ly=e.clientY});

const T=(a,b)=>[{transform:a},{transform:b}],C=(a,b)=>[{clipPath:a},{clipPath:b}],full=()=>"inset:0";
const FX={
  iris:{n:1,css:full,inn:()=>C(`circle(0% at ${lx}px ${ly}px)`,`circle(150% at ${lx}px ${ly}px)`),out:()=>C("circle(150% at 50% 50%)","circle(0% at 50% 50%)"),wait:()=>0},
  blinds:{n:9,css:i=>`left:${i*100/9}%;top:0;width:${100/9+.2}%;height:100%;transform-origin:${i%2?"bottom":"top"}`,inn:()=>T("scaleY(0)","scaleY(1)"),out:()=>T("scaleY(1)","scaleY(0)"),wait:i=>i*40},
  tiles:{n:48,css:i=>`left:${i%8*12.5}%;top:${(i/8|0)*100/6}%;width:12.7%;height:16.9%`,inn:()=>T("scale(0) rotate(90deg)","scale(1) rotate(0deg)"),out:()=>T("scale(1) rotate(0deg)","scale(0) rotate(-90deg)"),wait:i=>(i%8+(i/8|0))*28},
  scan:{n:1,css:full,inn:()=>T("translateY(-105%)","translateY(0)"),out:()=>C("inset(0 0 0 0)","inset(100% 0 0 0)"),wait:()=>0},
  rabbit:{n:1,css:()=>"",inn:()=>T("translateY(110%)","translateY(0)"),out:()=>T("translateY(0)","translateY(110%)"),wait:()=>120}
};
const ORDER=["rabbit","plane","iris","blinds","tiles","scan"];

function bunny(prop){
  const K='stroke="#4a322c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const item={
    lens:`<circle cx="94" cy="100" r="13" fill="#bfe6f5" ${K}/><path d="M103 110l11 12" ${K}/>`,
    carrot:`<path d="M84 96l28 6-24 18q-10 0-4-24Z" fill="#ff8a3d" ${K}/><path d="M86 96q-6-14 4-14 2 6 0 12 8-10 12-2-4 6-12 6" fill="#7fc36b" ${K}/>`,
    flower:`<g fill="#ffd45c" ${K}><circle cx="94" cy="94" r="7"/><circle cx="104" cy="102" r="7"/><circle cx="90" cy="106" r="7"/></g><circle cx="96" cy="101" r="5" style="fill:var(--acc)"/>`
  }[prop];
  return `<svg viewBox="0 0 120 140" width="1.15em" style="display:block;overflow:visible">
    <g class="ear" style="transform-origin:45px 52px"><ellipse cx="40" cy="28" rx="12" ry="30" fill="#fffaf5" ${K}/><ellipse cx="40" cy="30" rx="5" ry="20" fill="#ffb8c2"/></g>
    <g class="ear" style="transform-origin:75px 52px"><path d="M68 52Q66 4 86 6T108 36Q96 36 92 24 88 40 84 54Z" fill="#fffaf5" ${K}/></g>
    <circle cx="24" cy="112" r="10" fill="#fff" ${K}/><ellipse cx="60" cy="112" rx="30" ry="23" fill="#fffaf5" ${K}/>
    <ellipse cx="44" cy="134" rx="13" ry="7" fill="#fff" ${K}/><ellipse cx="76" cy="134" rx="13" ry="7" fill="#fff" ${K}/>
    <ellipse cx="60" cy="74" rx="43" ry="35" fill="#fffaf5" ${K}/>
    <g fill="#3a2622"><ellipse cx="42" cy="73" rx="7" ry="9"/><ellipse cx="78" cy="73" rx="7" ry="9"/></g>
    <g fill="#fff"><circle cx="45" cy="69" r="3"/><circle cx="81" cy="69" r="3"/><circle cx="40" cy="77" r="1.5"/><circle cx="76" cy="77" r="1.5"/></g>
    <g fill="#ff9fae" opacity=".7"><ellipse cx="29" cy="87" rx="9" ry="5"/><ellipse cx="91" cy="87" rx="9" ry="5"/></g>
    <path d="M57 83h6l-3 4ZM52 89q4 6 8-1 4 7 8 1" fill="none" ${K}/>
    <path d="M36 104q24 12 48 0l-4 9q-20 8-40 0Z" style="fill:var(--acc)" ${K}/>${item}</svg>`;
}

async function goPlane(){
  const n=++run,c=$("curtain"),[a,b,p]=c.children,t=b.firstElementChild,E="cubic-bezier(.76,0,.24,1)";
  [a,b,p].forEach(l=>l.getAnimations().forEach(x=>x.cancel()));
  views.forEach(v=>v.classList.remove("enter"));
  if(root.dataset.motion==="off"){c.classList.remove("run");show();return}
  const id=location.hash.slice(1)||"work",next=Math.max(0,views.findIndex(v=>v.id===id)),prev=views.findIndex(v=>v.id===document.body.dataset.v);
  const flip=next<prev?"scaleX(-1)":"none";c.style.transform=flip;t.style.display="block";t.style.transform=flip;
  t.textContent=views[next].getAttribute("aria-label");c.classList.add("run");
  const move=(el,from,to,delay)=>el.animate([{transform:`translateX(${from})`},{transform:`translateX(${to})`}],{duration:760,delay,easing:E,fill:"both"}).finished;
  const fly=(y,tilt,delay)=>p.animate([{transform:`translate(-170px,${y}) rotate(${tilt}deg)`},{transform:`translate(calc(50vw - 75px),0) rotate(0deg)`},{transform:`translate(calc(100vw + 30px),${y}) rotate(${-tilt}deg)`}],{duration:760,delay,easing:E,fill:"both"}).finished;
  try{
    p.style.top="40%";
    await Promise.all([move(a,"-101%","0",0),move(b,"-101%","0",90),fly("40px",-9,0)]);
    if(n!==run)return;
    show();document.querySelector(".view.on").classList.add("enter");
    p.getAnimations().forEach(x=>x.cancel());p.style.top="68%";
    await Promise.all([move(b,"0","101%",180),move(a,"0","101%",270),fly("-40px",9,180)]);
  }catch(e){}
  finally{if(n===run)c.classList.remove("run")}
}

async function goFx(){
  const name=ORDER[k++%ORDER.length];
  box&&box.remove();box=null;
  if(root.dataset.motion==="off"||name==="plane")return goPlane();
  const n=++run,c=$("curtain"),f=FX[name],id=location.hash.slice(1)||"work",v=views.find(x=>x.id===id)||views[0];
  c.classList.remove("run");[...c.children].forEach(l=>l.getAnimations().forEach(x=>x.cancel()));
  views.forEach(x=>x.classList.remove("enter"));
  const el=box=document.createElement("div");el.className="box "+name;el.setAttribute("aria-hidden","true");
  const bits=[...Array(f.n)].map((_,i)=>{const p=document.createElement("i");p.style.cssText=f.css(i);if((i%8+(i/8|0))%2)p.className="alt";el.append(p);return p});
  const label=document.createElement("div");label.textContent=v.getAttribute("aria-label");el.append(label);
  if(name==="scan"){
    label.insertAdjacentHTML("beforeend","<small>✓ PASS</small>");
    el.insertAdjacentHTML("beforeend","<b>🐞</b>");
    el.lastChild.animate(T("translateX(-60px) rotate(90deg)","translateX(105vw) rotate(90deg)"),{duration:1250,fill:"both"});
  }
  if(name==="rabbit"){
    label.insertAdjacentHTML("beforeend","<small>♡ hop hop · cek bae-bae ♡</small>");
    [[61,0,1,"lens"],[65,240,.7,"carrot"],[66,440,.62,"flower"]].forEach(([top,delay,size,prop])=>{
      const r=document.createElement("b"),q=document.createElement("span");
      q.innerHTML=bunny(prop);r.append(q);r.style.top=top+"%";el.append(r);
      r.animate(T(`translateX(-180px) scale(${size})`,`translateX(105vw) scale(${size})`),{duration:1550,delay,easing:"linear",fill:"both"});
      const o={duration:310,delay,iterations:5};
      q.animate([{transform:"translateY(0) scale(1.1,.9)"},{transform:"translateY(-55px) scale(.95,1.06) rotate(-6deg)",offset:.5},{transform:"translateY(0) scale(1.1,.9)"}],{...o,easing:"ease-in-out"});
      q.querySelectorAll(".ear").forEach((ear,i)=>ear.animate([{rotate:"0deg"},{rotate:(i?14:-14)+"deg",offset:.65},{rotate:"0deg"}],o));
    });
    for(let i=0;i<7;i++){
      const h=document.createElement("span");h.className="love";h.textContent="♥";
      h.style.cssText=`left:${10+i*13}%;top:${64+(i%2)*9}%`;el.append(h);
      h.animate([{opacity:0,transform:"translateY(10px) scale(.3)"},{opacity:1,transform:"translateY(-18px) scale(1.2)",offset:.4},{opacity:0,transform:"translateY(-55px) scale(.9)"}],{duration:800,delay:250+i*150,fill:"both"});
    }
  }
  document.body.append(el);
  const run1=(kf,extra)=>Promise.all(bits.map((p,i)=>p.animate(kf,{duration:560,delay:extra+f.wait(i),easing:"cubic-bezier(.76,0,.24,1)",fill:"both"}).finished));
  const fade=(a,b,delay)=>label.animate([{opacity:a,translate:a?"0 0":"0 24px"},{opacity:b,translate:b?"0 0":"0 -24px"}],{duration:340,delay,easing:"cubic-bezier(.22,1,.36,1)",fill:"both"});
  try{
    fade(0,1,340);await run1(f.inn(),0);
    if(n!==run)return;
    show();v.classList.add("enter");
    const bun=name==="rabbit";
    fade(1,0,bun?520:200);await run1(f.out(),bun?660:320);
  }catch(e){}
  finally{if(el.isConnected)el.remove();if(box===el)box=null}
}
addEventListener("hashchange",goFx);

/* ===== Keyboard & playful interactions (restored) ===== */
addEventListener("keydown",e=>{
  const d={ArrowRight:1,ArrowLeft:-1}[e.key];
  if(!d||e.altKey||e.ctrlKey||e.metaKey||document.querySelector("dialog[open]")||e.target.closest("input,textarea,select,[contenteditable]"))return;
  const i=views.findIndex(v=>v.id===document.body.dataset.v);
  location.hash=views[(i+d+views.length)%views.length].id;
});

const side=document.querySelector(".side"),cw=document.querySelector(".cw");
side.addEventListener("pointermove",e=>{
  if(root.dataset.motion==="off"||mqMob.matches)return;
  const r=side.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  cw.style.transform=`perspective(700px) rotateY(${x*24}deg) rotateX(${-y*24}deg)`;
});
side.addEventListener("pointerleave",()=>cw.style.transform="");

addEventListener("click",e=>{
  if(root.dataset.motion==="off"||!e.detail||e.target.closest("a,button,summary,details,dialog,input,label"))return;
  const g=document.createElementNS("http://www.w3.org/2000/svg","svg");
  g.setAttribute("viewBox","0 0 120 100");g.setAttribute("class","paper");
  g.innerHTML=`<path d="M118 50C118 45 108 44 98 44H70L42 4H30L46 44H22L10 30H3L10 50L3 70H10L22 56H46L30 96H42L70 56H98C108 56 118 55 118 50Z"/>`;
  g.style.left=e.clientX+"px";g.style.top=e.clientY+"px";document.body.append(g);
  const dx=220+Math.random()*200,dy=-(120+Math.random()*180),deg=Math.atan2(dy,dx)*180/Math.PI;
  g.animate([{transform:`translate(0,0) rotate(${deg}deg) scale(.4)`,opacity:1},{transform:`translate(${dx}px,${dy}px) rotate(${deg}deg) scale(1.2)`,opacity:0}],{duration:900,easing:"ease-out"}).onfinish=()=>g.remove();
});

/* ===== Toggles ===== */
$("inv").onclick=()=>{
  const l=root.dataset.theme==="dark";
  root.dataset.theme=l?"light":"dark";
  $("inv").setAttribute("aria-pressed",String(l));
  $("meta-theme").setAttribute("content",l?"#F7F4FB":"#121016");
};
let mo=!mqRed.matches;
function setMo(){
  root.dataset.motion=mo?"on":"off";
  $("mot").textContent="Motion: "+(mo?"on":"off");
  $("mot").setAttribute("aria-pressed",String(mo));
}
$("mot").onclick=()=>{mo=!mo;setMo()};
mqRed.addEventListener("change",e=>{mo=!e.matches;setMo()});
setMo();

/* ===== Cursor square ===== */
const sq=$("sq");let mx=0,my=0,sx=0,sy=0,seen=false;
addEventListener("pointermove",e=>{
  if(e.pointerType!=="mouse")return;
  mx=e.clientX;my=e.clientY;
  if(!seen){seen=true;sx=mx;sy=my;sq.style.opacity=1}
});
if(mqFine.matches)(function f(){sx+=(mx-sx)*.18;sy+=(my-sy)*.18;sq.style.transform=`translate(${sx-7}px,${sy-7}px)`;requestAnimationFrame(f)})();

/* ===== Clock (shared with Contact live WIB timecard) ===== */
let h="";
for(let i=0;i<60;i++){
  const a=(i*6-90)*Math.PI/180,c=Math.cos(a),n=Math.sin(a),m=i%5===0,
    p=r=>`${(210+c*r).toFixed(1)} ${(210+n*r).toFixed(1)}`,
    [x1,y1]=p(m?160:170).split(" "),[x2,y2]=p(182).split(" ");
  h+=`<line id="L${i}" class="${m?"mj":""}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  if(m){const [x,y]=p(202).split(" ");h+=`<text id="T${i}" x="${x}" y="${y}">${String(i).padStart(2,"0")}</text>`}
}
$("cl").innerHTML=h;
const p2=v=>String(v).padStart(2,"0");
function tick(){
  const d=new Date(),s=d.getSeconds(),hm=p2(d.getHours())+":"+p2(d.getMinutes()),ss=p2(s);
  $("digi").textContent=hm;$("sec").textContent=ss;
  $("mob-time").textContent=hm;$("mob-sec").textContent=ss;
  $("date").textContent=d.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
  try{
    const wibTime=d.toLocaleTimeString("en-GB",{timeZone:"Asia/Jakarta",hour:"2-digit",minute:"2-digit",hour12:false});
    const wibSec=d.toLocaleTimeString("en-GB",{timeZone:"Asia/Jakarta",second:"2-digit",hour12:false});
    const wibDay=d.toLocaleDateString("en-GB",{timeZone:"Asia/Jakarta",weekday:"long",day:"numeric",month:"short"});
    $("ct-hm").textContent=wibTime;$("ct-ss").textContent=p2(wibSec);
    $("ct-day").textContent=wibDay+" · "+LOC;
  }catch(e){
    $("ct-hm").textContent=hm;$("ct-ss").textContent=ss;$("ct-day").textContent=LOC;
  }
  for(let i=0;i<60;i++){
    const l=$("L"+i),back=(s-i+60)%60,trail=back>0&&back<10;
    l.classList.toggle("on",back===0);
    l.style.stroke=trail?"var(--acc)":"";
    l.style.strokeOpacity=trail?1-back*.1:"";
  }
  for(let i=0;i<60;i+=5)$("T"+i).classList.toggle("on",i===s-s%5);
}
$("loc").textContent=LOC;$("mob-loc").textContent=LOC;
tick();setInterval(tick,1000);

/* ===== Work: project picker ===== */
let cur=0;const dlg=$("dlg");
$("bds").innerHTML=PROJECTS.map((_,i)=>`<div class="bd b${i}"></div>`).join("");
$("rows").innerHTML=PROJECTS.map((p,i)=>`<button class="r" type="button" data-i="${i}"><span class="c">${p.cat}</span><i></i><span class="n">${p.t}</span></button>`).join("");
function pick(n){
  cur=Math.max(0,Math.min(PROJECTS.length-1,n));
  document.querySelectorAll(".r").forEach((b,i)=>{
    const o=i-cur;
    b.style.transform=`translateY(calc(-50% + ${o*50}px))`;
    b.style.opacity=o===0?1:Math.max(0,.6-Math.abs(o)*.2);
    b.classList.toggle("sel",o===0);
    o===0?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current");
  });
  document.querySelectorAll(".bd").forEach((b,i)=>b.classList.toggle("on",i===cur));
  $("idx").textContent=String(cur+1).padStart(2,"0")+" / "+String(PROJECTS.length).padStart(2,"0");
  $("yr").textContent=PROJECTS[cur].y;
}
$("rows").onclick=e=>{
  const b=e.target.closest(".r");if(!b)return;
  const i=+b.dataset.i;if(i!==cur)return pick(i);
  const p=PROJECTS[i];
  $("dbody").innerHTML=`<p class="mono">${p.cat} · ${p.y}</p><h3 id="dt">${p.t}</h3><p style="color:var(--tx2)">${p.o}</p><dl><dt>Testing scope</dt><dd>${p.scope}</dd><dt>Tools</dt><dd>${p.tools}</dd></dl><span class="note">Sample placeholder, not a real project.</span>`;
  dlg.showModal();
};
$("dlgx").onclick=()=>dlg.close();
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});

let wheelAcc=0,wheelTimer=0,wheelLock=0,wheelDir=0;
$("work").addEventListener("wheel",e=>{
  e.preventDefault();
  let dy=e.deltaY;
  if(e.deltaMode===1)dy*=32;else if(e.deltaMode===2)dy*=innerHeight;
  if(!dy)return;
  const dir=Math.sign(dy),t=Date.now();
  if(dir!==wheelDir){wheelAcc=0;wheelDir=dir}
  clearTimeout(wheelTimer);
  wheelTimer=setTimeout(()=>{wheelAcc=0;wheelDir=0},160);
  if(t<wheelLock)return;
  wheelAcc+=dy;
  if(Math.abs(wheelAcc)>=50){pick(cur+dir);wheelAcc=0;wheelLock=t+340}
},{passive:false});

addEventListener("keydown",e=>{
  if(document.body.dataset.v!=="work"||dlg.open)return;
  if(e.key==="ArrowDown"){e.preventDefault();pick(cur+1)}
  if(e.key==="ArrowUp"){e.preventDefault();pick(cur-1)}
});
let ty=0;
$("work").addEventListener("touchstart",e=>{ty=e.touches[0].clientY},{passive:true});
$("work").addEventListener("touchend",e=>{const d=ty-e.changedTouches[0].clientY;if(Math.abs(d)>40)pick(cur+(d>0?1:-1))});
pick(0);

/* ===== About ===== */
let st=0;
function flow(){
  $("flow").innerHTML=STEPS.map((s,i)=>`<button type="button" aria-pressed="${i===st}" data-i="${i}">${s[0]}</button>`).join("");
  $("fn").textContent=STEPS[st][1];
}
$("flow").onclick=e=>{
  const b=e.target.closest("button");
  if(b){st=+b.dataset.i;flow();$("flow").querySelector(`[data-i="${st}"]`).focus()}
};
flow();
$("xp").innerHTML=EXP.map(x=>`<b>${x[0]}</b><span>${x[1]}</span>`).join("");
$("sk").innerHTML=SKILLS.map(s=>`<div><h3>${s[0]}</h3><ul>${s[1].map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("");
$("st-steps").textContent=STEPS.length;
$("st-areas").textContent=SKILLS.length;

/* About left-scroll value cards */
let openVal=0;
function renderValues(){
  $("val-list").innerHTML=VALUES.map((v,i)=>`<button type="button" class="val-card" data-vi="${i}" aria-expanded="${i===openVal}"><div class="val-top"><b>${v.name}</b><span>${v.tag}</span></div><div class="val-body">${v.desc}<div class="val-quote">“${v.quote}”</div></div></button>`).join("");
}
$("val-list").onclick=e=>{
  const b=e.target.closest(".val-card");if(!b)return;
  const i=+b.dataset.vi;openVal=openVal===i?-1:i;renderValues();
  if(openVal>=0)$("val-list").querySelector(`[data-vi="${openVal}"]`).focus();
};
renderValues();

/* ===== Playground ===== */
const sc=s=>({Pass:"s-pass",Fail:"s-fail",Open:"s-open","In progress":"s-prog",Resolved:"s-res",Closed:"s-closed"}[s]);
$("cases").innerHTML=CASES.map(c=>`<details><summary><span class="mono">${c[0]}</span><span>${c[1]}</span><span class="st ${sc(c[6])}">${c[6]}</span></summary><div class="bdy"><b>Preconditions</b>${c[2]}<b>Steps</b>${c[3]}<b>Expected result</b>${c[4]}<b>Actual result</b>${c[5]}</div></details>`).join("");
$("bugs").innerHTML=BUGS.map(c=>`<details><summary><span class="mono">${c[0]}</span><span>${c[1]}</span><span class="st ${sc(c[8])}">${c[8]}</span></summary><div class="bdy"><b>Environment</b>${c[2]}<b>Steps to reproduce</b>${c[3]}<b>Expected</b>${c[4]}<b>Actual</b>${c[5]}<b>Severity / priority</b>${c[6]} / ${c[7]}</div></details>`).join("");
$("count").textContent=CASES.length+BUGS.length+5;

/* Playground left-scroll: Mini bug hunt */
const foundBugs=new Set();
function renderHunt(){
  const n=foundBugs.size;
  $("hunt-cnt").textContent=n===3?"3 / 3 · All caught!":`${n} / 3 found`;
  $("bug-empty").style.display=n?"none":"block";
  $("bug-log-list").innerHTML=[...foundBugs].map(id=>`<li><b>✓ ${id}</b> — ${BUG_HUNT_INFO[id]}</li>`).join("");
}
document.querySelectorAll("[data-bug]").forEach(btn=>{
  btn.onclick=()=>{
    const id=btn.dataset.bug;
    foundBugs.add(id);
    btn.classList.add("found");
    btn.setAttribute("aria-pressed","true");
    renderHunt();
  };
});
$("hunt-reset").onclick=()=>{
  foundBugs.clear();
  document.querySelectorAll("[data-bug]").forEach(btn=>{
    btn.classList.remove("found");
    btn.setAttribute("aria-pressed","false");
  });
  renderHunt();
};
renderHunt();

/* Playground left-scroll: Severity × Priority matrix */
let sev="High",pri="Med";
function renderTriage(){
  const [title,desc]=TRIAGE_MAP[`${sev}-${pri}`];
  $("tr-out").innerHTML=`<b>${title}</b>${desc}`;
}
document.querySelectorAll(".tr-pills").forEach(grp=>{
  grp.onclick=e=>{
    const b=e.target.closest("button");if(!b)return;
    const g=grp.dataset.group,val=b.dataset.val;
    if(g==="sev")sev=val;else pri=val;
    grp.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
    renderTriage();
  };
});
renderTriage();

/* ===== Contact ===== */
$("mail").href="mailto:"+CONTACT.email;$("mail").textContent=CONTACT.email;
$("em").href="mailto:"+CONTACT.email;$("em").textContent=CONTACT.email+" ↗";
$("ct-mailto").href="mailto:"+CONTACT.email;
document.querySelectorAll("[data-k]").forEach(a=>{
  const u=CONTACT[a.dataset.k];
  if(u){a.href=u;a.target="_blank";a.rel="noopener"}
  else{a.setAttribute("aria-disabled","true");a.title="Add your link in CONTACT";a.onclick=e=>e.preventDefault()}
});

/* Contact left-scroll: Copy email */
let copyT=0;
$("copy-mail").onclick=async()=>{
  const btn=$("copy-mail");
  let ok=false;
  try{if(navigator.clipboard&&isSecureContext){await navigator.clipboard.writeText(CONTACT.email);ok=true}}catch(e){}
  if(!ok){
    const ta=document.createElement("textarea");ta.value=CONTACT.email;ta.style.position="fixed";ta.style.opacity="0";
    document.body.append(ta);ta.select();try{ok=document.execCommand("copy")}catch(e){}ta.remove();
  }
  btn.textContent=ok?"✓ Copied!":CONTACT.email;
  clearTimeout(copyT);copyT=setTimeout(()=>{btn.textContent="Copy email"},1800);
};

/* Contact left-scroll: Brief checklist */
const chkEls=[...document.querySelectorAll(".ct-chk")];
function updateChecklist(){
  const n=chkEls.filter(c=>c.checked).length;
  $("chk-cnt").textContent=`${n} / ${chkEls.length}`;
  $("chk-fill").style.transform=`scaleX(${n/chkEls.length})`;
  const note=$("chk-note");
  if(n===chkEls.length){note.textContent="All set — clear context makes replies much faster.";note.classList.add("ready")}
  else if(n>0){note.textContent=`${chkEls.length-n} more item(s) to go (all optional).`;note.classList.remove("ready")}
  else{note.textContent="Check off items as you prepare your message.";note.classList.remove("ready")}
}
chkEls.forEach(c=>c.addEventListener("change",updateChecklist));
updateChecklist();

/* ===== Scroll & observer wiring ===== */
ls.addEventListener("scroll",updateLeftScroll,{passive:true});
mn.addEventListener("scroll",onPage,{passive:true});
addEventListener("scroll",()=>{onPage();if(mqMob.matches)updateLeftScroll()},{passive:true});
addEventListener("resize",()=>{onPage();updateLeftScroll()},{passive:true});

const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)e.target.classList.remove("seen");
  else if(e.intersectionRatio>=.15)e.target.classList.add("seen");
}),{threshold:[0,.15]});
document.querySelectorAll(".rw,.tile").forEach(e=>io.observe(e));

const pupil=document.querySelector(".pupil");
function lookAt(e){
  const b=pupil.ownerSVGElement.getBoundingClientRect();
  if(!b.width)return;
  const dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2,d=Math.hypot(dx,dy)||1;
  pupil.style.translate=`${dx/d*7}px ${dy/d*7}px`;
}
addEventListener("pointermove",lookAt,{passive:true});
addEventListener("pointerdown",lookAt,{passive:true});


/* ===== Left panel life: reveal, tilt, count-up, confetti ===== */
function burst(x,y,n=16,set=["🐞","✨","💜","⭐","🎉"]){
  if(root.dataset.motion==="off")return;
  for(let i=0;i<n;i++){
    const el=document.createElement("span"),a=Math.random()*6.283,d=60+Math.random()*110,cx=Math.cos(a)*d,cy=Math.sin(a)*d;
    el.textContent=set[i%set.length];
    el.style.cssText=`position:fixed;left:${x}px;top:${y}px;z-index:70;pointer-events:none;font-size:${12+Math.random()*14}px`;
    document.body.append(el);
    el.animate([{transform:"translate(-50%,-50%) scale(.3)",opacity:1},
      {transform:`translate(calc(-50% + ${cx}px),calc(-50% + ${cy-40}px)) rotate(${Math.random()*360}deg) scale(1)`,opacity:1,offset:.6},
      {transform:`translate(calc(-50% + ${cx*1.1}px),calc(-50% + ${cy+50}px)) scale(.8)`,opacity:0}],
      {duration:900+Math.random()*400,easing:"cubic-bezier(.2,.8,.3,1)"}).onfinish=()=>el.remove();
  }
}
const mid=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function countUp(box){
  box.querySelectorAll("b").forEach(b=>{
    const t=b.dataset.t||(b.dataset.t=b.textContent),to=+t;if(!to)return;
    if(root.dataset.motion==="off"){b.textContent=t;return}
    const t0=performance.now();
    (function f(n){const p=Math.min(1,(n-t0)/1100);b.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0);
  });
}
const rvs=[...document.querySelectorAll(".l-about>*,.l-play>*,.l-contact>*")];
const io2=new IntersectionObserver(es=>es.forEach(e=>{
  const t=e.target;
  if(e.isIntersecting&&e.intersectionRatio>=.12){if(!t.classList.contains("in")){t.classList.add("in");if(t.classList.contains("ab-stats"))countUp(t)}}
  else if(!e.isIntersecting)t.classList.remove("in");
}),{threshold:[0,.12]});
rvs.forEach((el,i)=>{el.classList.add("rv");el.style.transitionDelay=(i%3)*70+"ms";io2.observe(el)});
function armRv(){rvs.forEach(el=>el.classList.remove("in"))}

/* tilt on cards */
[".ct-card",".mock-card",".postcard",".triage",".chk-box"].forEach(q=>{
  const el=document.querySelector(q);if(!el)return;el.classList.add("tilt");
  el.addEventListener("pointermove",e=>{
    if(root.dataset.motion==="off"||!mqFine.matches)return;
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.setProperty("--ry",x*9+"deg");el.style.setProperty("--rx",-y*9+"deg");
  });
  el.addEventListener("pointerleave",()=>{el.style.setProperty("--ry","0deg");el.style.setProperty("--rx","0deg")});
});

/* About: boat dot sails along the postcard skyline */
document.querySelector(".postcard svg").insertAdjacentHTML("beforeend",'<circle class="pc-dot" r="3"/>');

/* Playground: wandering bug, hit feedback, confetti */
const mockCard=document.querySelector(".mock-card");
mockCard.insertAdjacentHTML("beforeend",'<span class="walker" aria-hidden="true">🐞</span>');
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-bug]");if(!b)return;
  setTimeout(()=>{
    if(!b.classList.contains("found"))return;
    const[x,y]=mid(b);burst(x,y,10);
    mockCard.classList.remove("hit");void mockCard.offsetWidth;mockCard.classList.add("hit");
    if($("hunt-cnt").textContent.startsWith("3")){mockCard.classList.add("win");const[cx,cy]=mid(mockCard);burst(cx,cy,36)}
  });
});
$("hunt-reset").addEventListener("click",()=>mockCard.classList.remove("win"));
new MutationObserver(()=>{const o=$("tr-out");o.classList.remove("flash");void o.offsetWidth;o.classList.add("flash")}).observe($("tr-out"),{childList:true});

/* Contact: ticking seconds, copy confetti, checklist celebration */
new MutationObserver(()=>{const t=$("ct-ss");t.classList.remove("tk");void t.offsetWidth;t.classList.add("tk")}).observe($("ct-ss"),{childList:true});
$("copy-mail").addEventListener("click",()=>{const[x,y]=mid($("copy-mail"));burst(x,y,14,["💌","✨","💜"])});
chkEls.forEach(c=>c.addEventListener("change",()=>{
  if(!chkEls.every(x=>x.checked))return;
  const st=document.querySelector(".ct-stamp");st.classList.remove("hit");void st.offsetWidth;st.classList.add("hit");
  const[x,y]=mid(document.querySelector(".chk-box"));burst(x,y,30);
}));

if(!mqFine.matches){const p=document.querySelector("#ls-play .lsec-hd p");if(p)p.textContent=p.textContent.replace(/click/i,"tap")}
/* ===== Init ===== */
show();