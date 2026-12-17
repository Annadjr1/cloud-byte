/* Cloud Byte · rolling PC showroom, standalone version for other websites. Paste embed/showroom-snippet.html. */
(()=>{
'use strict';
/* ---------- data ---------- */
const PCS=[
 {img:'img/cut-7.png',name:'Frost',type:'Showcase',year:'All-white · dual-chamber',fps:260,price:285000,col:2,c:'#38d6ff',c2:'#9fe8ff',
  desc:'An all-white dual-chamber build bathed in ice-blue light. White GPU, white RAM, white cables and an LCD pump showing live temps.',
  chips:['RTX 4080 Super AERO','LCD pump','10 ARGB fans'],
  specs:[['CPU','Ryzen 7 9800X3D'],['GPU','RTX 4080 Super AERO 16 GB'],['Memory','32 GB Corsair Vengeance DDR5-6000'],['Storage','2 TB NVMe Gen4'],['Cooling','360 mm LCD AIO · 10 ARGB fans'],['Power','1000 W 80+ Gold · white sleeved']],
  cond:['72 h burn-in passed','All-white cables','Thermals logged'],
  bench:[['Cyberpunk 2077',150],['Fortnite',330],['Call of Duty: Warzone',205]],
  hud:[['GPU','4080','S',84,-.66,-.22],['CPU','9800X3D','',82,.66,-.3],['FPS','260','HZ',92,-.6,.32],['TEMP','44','°C',36,.62,.3]]},
 {img:'img/cut-1.png',name:'Aurora',type:'Gaming',year:'Dual-chamber',fps:240,price:245000,col:0,c:'#8f6bff',c2:'#ff4fd8',
  desc:'A dual-chamber showcase wrapped in full-spectrum RGB. Every edge glows, every cable hides, and 1440p never drops below 200.',
  chips:['RTX 4080 Super','7800X3D','360 mm AIO'],
  specs:[['CPU','Ryzen 7 7800X3D'],['GPU','RTX 4080 Super 16 GB'],['Memory','32 GB DDR5-6000'],['Storage','2 TB NVMe Gen4'],['Cooling','360 mm AIO · 9 ARGB fans'],['Power','850 W 80+ Gold']],
  cond:['72 h burn-in passed','Cables sleeved','Thermals logged'],
  bench:[['Cyberpunk 2077',142],['Fortnite',310],['Call of Duty: Warzone',188]],
  hud:[['GPU','RTX 4080','S',82,-.66,-.2],['CPU','7800X3D','',76,.66,-.3],['FPS','240','HZ',90,-.6,.32],['TEMP','62','°C',48,.62,.3]]},
 {img:'img/cut-3.png',name:'Ember',type:'Gaming',year:'Mid-tower',fps:200,price:185000,col:0,c:'#ff5a3d',c2:'#ffb23d',
  desc:'Molten-orange fans and a gold-trim RTX. The sweet-spot build: high refresh at 1440p for a lot less than a flagship.',
  chips:['RTX 4070 Ti Super','9700X','LCD pump'],
  specs:[['CPU','Ryzen 7 9700X'],['GPU','RTX 4070 Ti Super 16 GB'],['Memory','32 GB DDR5-6000'],['Storage','2 TB NVMe Gen4'],['Cooling','360 mm AIO · LCD pump'],['Power','850 W 80+ Gold']],
  cond:['72 h burn-in passed','Custom fan curve','Thermals logged'],
  bench:[['Cyberpunk 2077',118],['Fortnite',265],['Call of Duty: Warzone',164]],
  hud:[['GPU','4070 Ti','S',72,-.66,-.22],['CPU','9700X','',70,.66,-.3],['FPS','200','HZ',80,-.6,.32],['TEMP','64','°C',50,.62,.3]]},
 {img:'img/cut-4.png',name:'Verdant',type:'Creator',year:'Full tower',fps:300,price:395000,col:1,c:'#2fe5a0',c2:'#e6e23a',
  desc:'Maximum airflow, an RTX 4090 and sixteen cores. The no-compromise rig for 4K gaming, AI work and anything else you throw at it.',
  chips:['RTX 4090','9950X','4K ready'],
  specs:[['CPU','Ryzen 9 9950X'],['GPU','RTX 4090 24 GB'],['Memory','64 GB DDR5-6000'],['Storage','4 TB NVMe Gen5'],['Cooling','360 mm AIO · 10 fans'],['Power','1200 W 80+ Platinum']],
  cond:['72 h burn-in passed','Zero throttling','4K-validated'],
  bench:[['Cyberpunk 2077',176],['Fortnite',360],['Call of Duty: Warzone',232]],
  hud:[['GPU','RTX 4090','',98,-.66,-.22],['CORES','16','',86,.66,-.3],['FPS','300','HZ',96,-.6,.32],['TEMP','60','°C',46,.62,.3]]},
 {img:'img/cut-5.png',name:'Nebula',type:'Showcase',year:'Glass tower',fps:180,price:175000,col:2,c:'#c25bff',c2:'#ff5bd6',
  desc:'An ultraviolet glass tower with infinity-mirror fans and a pink pump head. Built to be looked at — and fast enough to back it up.',
  chips:['RTX 4070 Super','i7-14700K','Infinity fans'],
  specs:[['CPU','Core i7-14700K'],['GPU','RTX 4070 Super 12 GB'],['Memory','32 GB DDR5-6400'],['Storage','2 TB NVMe Gen4'],['Cooling','360 mm AIO · infinity fans'],['Power','850 W 80+ Gold']],
  cond:['72 h burn-in passed','RGB synced','Thermals logged'],
  bench:[['Cyberpunk 2077',104],['Fortnite',240],['Call of Duty: Warzone',150]],
  hud:[['GPU','4070','S',66,-.66,-.22],['CPU','14700K','',78,.66,-.3],['FPS','180','HZ',74,-.6,.32],['RGB','16.8','M',100,.62,.3]]}
];
const EXTRA=[
 {name:'Glacier',type:'White mid-tower',price:155000,tag:'Reserved',col:0,img:'img/cut-9-crop.png'},
 {name:'Byte',type:'Starter gaming',price:65000,tag:null,col:0,img:'img/cut-11.png'},
 {name:'Titan W',type:'Workstation',price:540000,tag:'Waitlist',col:1,img:'img/cut-8.png'},
 {name:'Strata',type:'Showcase · white',price:199000,tag:'Sold out',col:2,img:'img/cut-10.png'}
];
const N=PCS.length;

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const fmt=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const pad2=n=>String(n).padStart(2,'0');
const ioC=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const outC=t=>1-Math.pow(1-t,3);
const upPrice=p=>Math.round((p*.08+5000)/500)*500;
const PI=Math.PI,TWO=PI*2;
const root=document.getElementById('cb-hero');if(!root)return;
/* data-base: where the PC pictures load from; data-link: where VIEW BUILD goes (it also fires a 'cb:select' event) */
const BASE=root.dataset.base||'';

const hero=$('#cb-hero'),stage=$('#cb-stage'),discC=$('#cb-disc'),ringC=$('#cb-ring');
const dctx=discC.getContext('2d'),rctx=ringC.getContext('2d');
const itemsEl=$('#cb-items'),copy=$('#cb-copy'),mark=$('#cb-mark'),fpsEl=$('#cb-fps'),hint=$('#cb-hint');


/* glows */
const GL=PCS.map(p=>{const g=document.createElement('div');g.className='glow';g.style.setProperty('--c',p.c+'50');g.style.setProperty('--c2',p.c2+'2a');$('#cb-glows').appendChild(g);return g});

/* ---------- hero items ---------- */
const ITEMS=PCS.map((p,i)=>{
  const el=document.createElement('div');el.className='item';el.style.setProperty('--c',p.c);
  el.innerHTML=`<div class="shadow"></div><div class="pcw"><img class="pc" src="${BASE+p.img}" alt="${p.name} gaming PC" draggable="false" style="${p.zoom?`transform:scale(${p.zoom});transform-origin:50% 100%`:''}"></div><div class="ret"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><i class="fc"></i></div>`;
  const huds=p.hud.map((h,j)=>{
    const d=document.createElement('div');d.className='hud';
    d.innerHTML=`<span class="k">${h[0]}</span><span class="v">${h[1]}<small>${h[2]}</small></span><span class="meter" style="--m:${h[3]}%"><i></i></span>`;
    el.appendChild(d);
    return{el:d,x:h[4],y:h[5],r:(Math.random()*2-1)*6,s:i===0?1:0,v:0,k:90-12*j,rnd:Math.random()*2-1,ph:Math.random()*TWO,str:''};
  });
  const pcw=el.querySelector('.pcw');
  el.addEventListener('click',()=>{if(suppressClick)return;interacted();if(i===active)openDrawer(i);else goTo(i)});
  pcw.addEventListener('pointerenter',()=>{hoverPc=i;updatePill()});
  pcw.addEventListener('pointerleave',()=>{hoverPc=-1;updatePill()});
  itemsEl.appendChild(el);
  return{el,pcw,huds,vis:true,op:-1,tf:''};
});
const vpill=$('#cb-vpill');
const drawerOpen=false;function closeDrawer(){}
function openDrawer(i){const p=PCS[i];root.dispatchEvent(new CustomEvent('cb:select',{detail:{index:i,name:p.name,price:p.price},bubbles:true}));const u=root.dataset.link;if(u){const t=u.replace('{name}',encodeURIComponent(p.name));if(root.dataset.newTab!=null)open(t,'_blank','noopener');else location.href=t}}let hoverPc=-1;
function updatePill(){vpill.classList.toggle('on',hoverPc>=0&&hoverPc===active&&!(drag&&drag.moved)&&!drawerOpen)}
addEventListener('pointermove',e=>{if(hoverPc>=0)vpill.style.transform=`translate(${e.clientX+18}px,${e.clientY+18}px)`},{passive:true});
const dotsEl=$('#cb-dots');
const DOTS=PCS.map((p,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',p.name);b.innerHTML='<i></i>';b.onclick=()=>{interacted();goTo(i)};dotsEl.appendChild(b);return b});

/* ---------- geometry ---------- */
let W,H,R,CX,CY,RI,IW,IH,DELTA,SEG,heroTop=0,heroH=0,mobile,DPR,ringTop,labTop=0,labH=1;
let rimG=null,scaleG=null,ringDirty=true,lastRot=NaN,lastW=0,lastH=0,acc='#8f6bff';
function layout(force){
  const w=innerWidth,h=innerHeight;
  if(!force&&w===lastW&&Math.abs(h-lastH)<140)return;
  lastW=w;lastH=h;W=w;H=h;mobile=W<860;DPR=Math.min(devicePixelRatio||1,2);
  if(!mobile){R=1.45*W;CX=.6*W;CY=.3*H+R;RI=R-.3*H;IW=Math.min(.3*W,.62*H);DELTA=.47*W/RI}
  else{R=1.5*W;CX=.5*W;CY=.47*H+R;IW=Math.min(.6*W,.36*H);RI=R-.22*H;DELTA=.92*W/RI}
  IH=IW;SEG=.8*H;ringTop=CY-R;
  hero.style.height=(H+(N-1)*SEG)+'px';stage.style.height=H+'px';
  heroTop=hero.offsetTop;heroH=hero.offsetHeight;
  for(const c of [discC,ringC]){c.width=Math.round(W*DPR);c.height=Math.round(H*DPR)}
  ITEMS.forEach(it=>{it.el.style.width=IW+'px';it.el.style.height=IH+'px';it.tf='';it.huds.forEach(h=>h.str='')});
  mark.style.left=CX+'px';mark.style.top=(ringTop-10)+'px';hint.style.left=CX+'px';
  root.style.setProperty('--gx',(CX/W*100)+'%');
  drawDisc();buildGlyphs();ringDirty=true;
}
function visRange(r){const a0=-Math.acos(clamp(-CX/r,-1,1)),a1=-Math.acos(clamp((W-CX)/r,-1,1));return[a0-.03,a1+.03]}
function drawDisc(){
  const x=dctx;x.setTransform(DPR,0,0,DPR,0,0);x.clearRect(0,0,W,H);
  x.save();x.shadowColor='rgba(140,110,255,.22)';x.shadowBlur=120*DPR;x.shadowOffsetY=-30*DPR;
  const g=x.createRadialGradient(CX,CY,0,CX,CY,R);g.addColorStop(0,'#0c0d11');g.addColorStop(1,'#121318');
  x.fillStyle=g;x.beginPath();x.arc(CX,CY,R,0,TWO);x.fill();x.restore();
  const rMin=Math.max(10,CY-H-20);let k=0;x.lineWidth=1;
  for(let r=R-18;r>rMin;r-=4.5,k++){const[a0,a1]=visRange(r);x.strokeStyle=`rgba(255,255,255,${(.016+(k%3)*.006).toFixed(3)})`;x.beginPath();x.arc(CX,CY,r,Math.max(-PI,a0),Math.min(0,a1));x.stroke()}
  /* hex mesh band */
  x.save();x.beginPath();x.arc(CX,CY,R-120,0,TWO);x.arc(CX,CY,R-150,0,TWO,true);x.clip();
  x.strokeStyle='rgba(255,255,255,.05)';const hs=9;
  for(let yy=ringTop+100;yy<Math.min(H,ringTop+R);yy+=hs*1.5)for(let xx=-hs;xx<W+hs;xx+=hs*1.732){const ox=(Math.round((yy-ringTop)/(hs*1.5))%2)*hs*.866;x.beginPath();x.arc(xx+ox,yy,hs*.55,0,TWO);x.stroke()}
  x.restore();
  x.save();x.beginPath();x.arc(CX,CY,R,0,TWO);x.clip();
  const L=x.createRadialGradient(CX,ringTop-H*.05,0,CX,ringTop-H*.05,W*.55);L.addColorStop(0,'rgba(255,255,255,.07)');L.addColorStop(.5,'rgba(255,255,255,.02)');L.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=L;x.fillRect(0,0,W,H);x.restore();
  const[ra,rb]=visRange(R);
  x.strokeStyle='rgba(255,255,255,.06)';x.beginPath();x.arc(CX,CY,R-46,ra,rb);x.stroke();
  x.beginPath();x.arc(CX,CY,R-120,ra,rb);x.stroke();x.beginPath();x.arc(CX,CY,R-150,ra,rb);x.stroke();
}
function lay(font,str,ls,space,r){
  const x=rctx;x.save();x.setTransform(1,0,0,1,0,0);x.font=font;
  const chars=[...str];const adv=chars.map(ch=>ch===' '&&space?space:x.measureText(ch).width+ls);x.restore();
  const sw=adv.reduce((a,b)=>a+b,0),circ=TWO*r,reps=Math.max(1,Math.floor(circ/sw)),k=circ/(reps*sw);
  const list=[];let s=0;
  for(let q=0;q<reps;q++)for(let j=0;j<chars.length;j++){const a=adv[j]*k;if(chars[j]!==' ')list.push({ch:chars[j],a:PI/2+(s+a/2)/r});s+=a}
  return{font,list,r};
}
function buildGlyphs(){
  const fs=Math.max(12,.0115*W);
  rimG=lay(`600 ${fs}px "Chakra Petch"`,'CLOUD BYTE · CUSTOM GAMING PCS · BUILT & BURNED IN IN KOZHIKODE · ',.4*fs,0,R-62);
  scaleG=lay(`600 ${(fs*.9).toFixed(1)}px "Chakra Petch"`,'60 · 75 · 120 · 144 · 165 · 240 · 360 HZ · 1080P · 1440P · 4K · ',.1*fs,1.3*fs,R-100);
}
function drawGlyphs(x,G,fill,rot){
  const[lo,hi]=visRange(G.r);const r=G.r;
  x.font=G.font;x.fillStyle=fill;x.textAlign='center';x.textBaseline='middle';
  for(const g of G.list){let a=g.a+rot;a=((a+PI)%TWO+TWO)%TWO-PI;if(a<lo||a>hi)continue;const c=Math.cos(a),s=Math.sin(a);x.setTransform(-s*DPR,c*DPR,-c*DPR,-s*DPR,(CX+c*r)*DPR,(CY+s*r)*DPR);x.fillText(g.ch,0,0)}
  x.setTransform(DPR,0,0,DPR,0,0);
}
const hexA=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${(n>>8)&255},${n&255},${a})`};
function drawRing(rot){
  const x=rctx;x.setTransform(DPR,0,0,DPR,0,0);x.clearRect(0,Math.max(0,ringTop-20),W,H);
  const[lo,hi]=visRange(R);
  /* RGB rim (conic, turns with ring) */
  if(x.createConicGradient){
    const cg=x.createConicGradient(rot*2,CX,CY);
    ['#ff3d6e','#ffb23d','#e6e23a','#2fe5a0','#3d7bff','#8f6bff','#ff4fd8','#ff3d6e'].forEach((c,k,a)=>cg.addColorStop(k/(a.length-1),c));
    x.strokeStyle=cg;x.globalAlpha=.16;x.lineWidth=14;x.beginPath();x.arc(CX,CY,R-3,lo,hi);x.stroke();
    x.globalAlpha=.95;x.lineWidth=2.2;x.beginPath();x.arc(CX,CY,R-1.5,lo,hi);x.stroke();x.globalAlpha=1;
  }
  /* vent slots */
  const dk=7/R;let k0=Math.ceil((lo-rot)/dk),k1=Math.floor((hi-rot)/dk);
  x.beginPath();
  for(let k=k0;k<=k1;k++){const a=rot+k*dk,c=Math.cos(a),s=Math.sin(a);x.moveTo(CX+c*(R-8),CY+s*(R-8));x.lineTo(CX+c*(R-19),CY+s*(R-19))}
  x.strokeStyle='#22242b';x.lineWidth=3;x.lineCap='round';x.stroke();x.lineCap='butt';
  /* ticks */
  const d1=PI/180;k0=Math.ceil((lo-rot)/d1);k1=Math.floor((hi-rot)/d1);
  const sh=new Path2D(),lg=new Path2D();
  for(let k=k0;k<=k1;k++){const a=rot+k*d1,c=Math.cos(a),s=Math.sin(a),L=((k%5)+5)%5===0,p=L?lg:sh;p.moveTo(CX+c*(R-26),CY+s*(R-26));p.lineTo(CX+c*(R-(L?40:32)),CY+s*(R-(L?40:32)))}
  x.lineWidth=1;x.strokeStyle='rgba(255,255,255,.18)';x.stroke(sh);
  x.lineWidth=1.4;x.strokeStyle=hexA(acc,.7);x.stroke(lg);
  drawGlyphs(x,rimG,'rgba(255,255,255,.24)',rot);
  drawGlyphs(x,scaleG,hexA(acc,.45),rot);
}

/* ---------- hero copy ---------- */
const cTitle=$('#cb-cTitle'),cSub=$('#cb-cSub'),cDesc=$('#cb-cDesc'),cChips=$('#cb-cChips'),cPrice=$('#cb-cPrice'),ixCur=$('#cb-ixCur'),ixFill=$('#cb-ixFill');
[...copy.querySelectorAll('.f')].forEach((el,k)=>el.style.transitionDelay=(k+1)*70+'ms');
function fillCopy(i){const p=PCS[i];cTitle.textContent=p.name.toUpperCase();cSub.textContent=`${p.type} · ${p.year}`;cDesc.textContent=p.desc;cChips.innerHTML=p.chips.map(t=>`<span class="chip">${t}</span>`).join('');cPrice.textContent=fmt(p.price)}
let active=0,swapT=0,scrT=0;
function applyColor(i){const p=PCS[i];acc=p.c;root.style.setProperty('--acc',p.c);root.style.setProperty('--acc2',p.c2);ringDirty=true}
function setActive(i){
  if(i===active)return;active=i;
  ixCur.textContent=pad2(i+1);ixFill.style.transform=`scaleX(${(i+1)/N})`;
  DOTS.forEach((d,k)=>d.classList.toggle('on',k===i));
  ITEMS.forEach((it,k)=>it.el.classList.toggle('active',k===i));
  applyColor(i);updatePill();
  copy.classList.add('out');clearTimeout(swapT);
  swapT=setTimeout(()=>{fillCopy(active);copy.classList.add('snap');copy.classList.remove('out');void copy.offsetWidth;copy.classList.remove('snap')},300);
  scramble(PCS[i].fps+' FPS');
}
function scramble(target){
  clearInterval(scrT);const ch='0123456789#%/×';const t0=performance.now();
  scrT=setInterval(()=>{if(performance.now()-t0>300){fpsEl.textContent=target;clearInterval(scrT);return}let s='';for(let k=0;k<target.length;k++)s+=target[k]===' '?' ':ch[(Math.random()*ch.length)|0];fpsEl.textContent=s},40);
}
fillCopy(0);applyColor(0);DOTS[0].classList.add('on');ITEMS[0].el.classList.add('active');ixFill.style.transform=`scaleX(${1/N})`;
$('#cb-cBuy').onclick=()=>openDrawer(active);

/* ---------- scroll tween & input ---------- */
let tw=null;
function tweenScroll(to,dur,ease=ioC,idx=null){tw={from:scrollY,to,t0:performance.now(),dur,ease,idx}}
function stepTween(now){if(!tw)return;if(tw.set!=null&&Math.abs(scrollY-tw.set)>3){tw=null;return}   // someone else scrolled (scrollbar, link, script): give way
  const p=Math.min(1,(now-tw.t0)/tw.dur),y=tw.from+(tw.to-tw.from)*tw.ease(p);scrollTo(0,y);tw.set=Math.round(Math.max(0,Math.min(y,document.documentElement.scrollHeight-innerHeight)));if(p>=1)tw=null}
function goTo(i){i=clamp(i,0,N-1);const to=heroTop+i*SEG,d=Math.abs(to-scrollY)/SEG;tweenScroll(to,Math.round(Math.min(760,320+d*620)),ioC,i)}
const inHero=()=>{const sy=scrollY;return sy>=heroTop-2&&sy<=heroTop+(N-1)*SEG+2};
let hinted=false;function interacted(){if(hinted)return;hinted=true;hint.classList.add('gone')}
/* the showroom turns freely with the scroll; when the scrolling stops it glides to the nearest PC */
addEventListener('wheel',e=>{
  if(drawerOpen)return;tw=null;if(!inHero())return;interacted();
  if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();scrollBy(0,e.deltaX)}   // sideways trackpad swipes spin it too
},{passive:false});
let drag=null,suppressClick=false;
stage.addEventListener('pointerdown',e=>{if(e.button!==0||drawerOpen||e.target.closest('.copy,.dots')||!inHero())return;drag={x0:e.clientX,p0:pos,moved:false,lt:performance.now(),v:0,p:pos,id:e.pointerId}});
addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x0;
  if(!drag.moved){if(Math.abs(dx)<6)return;drag.moved=true;tw=null;stage.classList.add('dragging');interacted();updatePill();try{stage.setPointerCapture(e.pointerId)}catch(_){}}
  const p=clamp(drag.p0-dx/(RI*DELTA),0,N-1),now=performance.now(),dt=Math.max(1,now-drag.lt)/1000;drag.v+=((p-drag.p)/dt-drag.v)*.35;drag.p=p;drag.lt=now;
  scrollTo(0,heroTop+p*SEG);
});
function endDrag(e){if(!drag||(e&&e.pointerId!==drag.id))return;if(drag.moved){if(performance.now()-drag.lt>90)drag.v=0;goTo(Math.round(drag.p+clamp(drag.v*.22,-1.2,1.2)));suppressClick=true;setTimeout(()=>suppressClick=false,30);stage.classList.remove('dragging')}drag=null;updatePill()}
addEventListener('pointerup',endDrag);
addEventListener('pointercancel',()=>{if(drag){stage.classList.remove('dragging');drag=null}});
const hdr={classList:{toggle(){}}};let snapT=0,touching=false;
function scheduleSnap(){clearTimeout(snapT);snapT=setTimeout(()=>{if(tw||drag||drawerOpen||touching)return;const sy=scrollY;if(sy>heroTop+1&&sy<heroTop+(N-1)*SEG-1){const p=(sy-heroTop)/SEG,r=scrollDir>0?Math.ceil(p-.12):scrollDir<0?Math.floor(p+.12):Math.round(p);if(Math.abs(p-r)>.002)goTo(r)}},260)}
let scrollDir=0,lastSY=scrollY;
addEventListener('scroll',()=>{if(!tw){const d=scrollY-lastSY;if(Math.abs(d)>1)scrollDir=Math.sign(d)}lastSY=scrollY;hdr.classList.toggle('scrolled',scrollY>40);if(scrollY>40)interacted();scheduleSnap()},{passive:true});
addEventListener('touchstart',()=>{touching=true;tw=null},{passive:true});
addEventListener('touchend',()=>{touching=false;scheduleSnap()},{passive:true});
/* phones: inside the showroom one swipe turns exactly one PC (a flick used to fly past several);
   past the last PC, or back above the first, the page scrolls normally */
let sw=null;
addEventListener('touchstart',e=>{if(drawerOpen||e.touches.length>1||!inHero()){sw=null;return}const t=e.touches[0];sw={x:t.clientX,y:t.clientY,cur:tw&&tw.idx!=null?tw.idx:Math.round((scrollY-heroTop)/SEG),done:false,own:null}},{passive:true});
addEventListener('touchmove',e=>{
  if(!sw||drawerOpen)return;const t=e.touches[0],dx=t.clientX-sw.x,dy=t.clientY-sw.y;
  if(sw.own===null){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;
    const v=Math.abs(dy)>=Math.abs(dx),fwd=dy<0;
    sw.own=v&&!(fwd&&sw.cur>=N-1)&&!(!fwd&&sw.cur<=0)&&inHero()}
  if(!sw.own)return;e.preventDefault();
  if(!sw.done&&Math.abs(dy)>36){sw.done=true;interacted();goTo(sw.cur+(dy<0?1:-1))}
},{passive:false});
addEventListener('touchend',()=>{if(sw&&sw.own&&!sw.done)goTo(sw.cur);sw=null},{passive:true});
addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(drawerOpen)closeDrawer();return}
  if(drawerOpen)return;const t=e.target.tagName;if(t==='INPUT'||t==='SELECT'||t==='TEXTAREA')return;
  if(scrollY>heroTop+(N-1)*SEG+H*.4)return;
  const cur=tw&&tw.idx!=null?tw.idx:active;
  if(e.key==='ArrowRight'){e.preventDefault();interacted();goTo(cur+1)}
  else if(e.key==='ArrowLeft'){e.preventDefault();interacted();goTo(cur-1)}
  else if(e.key==='Enter'&&t!=='BUTTON'&&t!=='A'){e.preventDefault();openDrawer(active)}
});

/* ---------- autoplay: after 3 s with no input while the showroom is on screen, turn to the next PC ---------- */
let autoT=0;const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
function armAuto(wait=3000){clearTimeout(autoT);if(!reduceMotion)autoT=setTimeout(autoNext,wait)}
function autoNext(){
  if(document.hidden||drawerOpen||drag||touching||tw||!inHero()){armAuto();return}
  const cur=Math.round(pos);
  if(cur>=N-1)tweenScroll(heroTop,1500,ioC,0);else goTo(cur+1);      // after the last PC it spins back to the first
  armAuto(cur>=N-1?4500:3800)}
['wheel','pointerdown','touchstart','keydown'].forEach(ev=>addEventListener(ev,()=>armAuto(),{passive:true}));
armAuto();

/* ---------- main loop ---------- */
let pos=0,posS=0,prevS=0,velS=0,blurQ=-1,last=performance.now();
function frame(now){
  const dt=Math.min(.05,(now-last)/1000)||.016;last=now;
  stepTween(now);
  const sy=scrollY;
  if(sy<heroTop+heroH){
    pos=clamp((sy-heroTop)/SEG,0,N-1);
    posS+=(pos-posS)*(1-Math.exp(-dt*11));if(Math.abs(pos-posS)<1e-4)posS=pos;
    const moving=posS!==prevS,v=(posS-prevS)/dt;velS+=(v-velS)*.4;if(!moving&&Math.abs(velS)<.01)velS=0;prevS=posS;
    const rot=-posS*DELTA;
    if(ringDirty||rot!==lastRot){drawRing(rot);lastRot=rot;ringDirty=false}
    const q=Math.round(Math.min(7,Math.abs(velS)*2.6)*2)/2,blurChanged=q!==blurQ;blurQ=q;
    const filt=q>0?`blur(${q}px)`:'';const t=now/1000;
    for(let i=0;i<N;i++){
      const it=ITEMS[i],d=i-posS,ad=Math.abs(d);
      if(ad>1.9){if(it.vis){it.el.style.visibility='hidden';it.vis=false;it.huds.forEach(h=>{h.s=0;h.v=0})}GL[i].style.opacity=0;continue}
      if(!it.vis){it.el.style.visibility='';it.vis=true}
      const a=-PI/2+d*DELTA,x=CX+RI*Math.cos(a),y=CY+RI*Math.sin(a);
      const tf=`translate3d(${(x-IW/2).toFixed(2)}px,${(y-IH/2).toFixed(2)}px,0) rotate(${(d*DELTA*180/PI).toFixed(3)}deg)`;
      if(tf!==it.tf){it.el.style.transform=tf;it.tf=tf}
      const op=+(1-Math.min(.62,ad*.5)).toFixed(3);if(op!==it.op){it.el.style.opacity=op;it.op=op}
      GL[i].style.opacity=Math.max(0,1-ad*1.3).toFixed(3);
      if(blurChanged)it.pcw.style.filter=filt;
      const target=Math.max(0,1-ad*1.15);
      for(const h of it.huds){
        const f=h.k*(target-h.s)-13*h.v;h.v+=f*dt;h.s+=h.v*dt;
        if(Math.abs(target-h.s)<.0005&&Math.abs(h.v)<.001){h.s=target;h.v=0}
        const s=h.s;
        if(s<=.002&&target===0){if(h.str!=='h'){h.el.style.opacity=0;h.str='h'}continue}
        const sp=1+(1-s)*.9,sw=Math.sin(t*1.1+h.ph);
        const str=`translate(${(h.x*IW*sp*(mobile?.74:1)+sw*2).toFixed(1)}px,${(h.y*IW*sp+Math.cos(t*.8+h.ph)*2.5).toFixed(1)}px) translate(-50%,-50%) rotate(${(h.r*(1-s)+(1-s)*70*h.rnd+sw*.8).toFixed(2)}deg) scale(${(.7+.3*Math.min(1,s)).toFixed(3)})`;
        if(str!==h.str){h.el.style.transform=str;h.el.style.opacity=Math.min(1,Math.max(0,s*1.4)).toFixed(3);h.str=str}
      }
    }
    setActive(clamp(Math.round(posS),0,N-1));
  }
  requestAnimationFrame(frame);
}

/* init */
layout(true);
addEventListener('resize',()=>layout(false));
addEventListener('load',()=>{heroTop=hero.offsetTop;heroH=hero.offsetHeight});
if(document.fonts)document.fonts.load('600 16px "Chakra Petch"').then(()=>{buildGlyphs();ringDirty=true}).catch(()=>{});
pos=posS=prevS=clamp((scrollY-heroTop)/SEG,0,N-1);
requestAnimationFrame(frame);
})();
