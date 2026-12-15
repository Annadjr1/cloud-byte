/* Cloud Byte · "The Build" — the build video scrubs frame by frame with the scroll, the step text follows it */
(()=>{
const sec=document.getElementById('assembly');if(!sec)return;
const $=id=>document.getElementById(id);
/* data-base lets another website load the frames from this site: <section id="assembly" data-base="https://…/cloud-byte/"> */
const BASE=sec.dataset.base||'';
const P=BASE+'img/parts/';
/* at: the second in the video where each step begins */
const STEPS=[
  {at:0,  k:'Motherboard',t:'Every build starts here.',d:'We inspect the board, flash the latest BIOS and lay it out on the bench.',s:'ROG Strix · AM5 · Wi-Fi 7',th:P+'mobo.png'},
  {at:1,  k:'Processor',t:'Drop in the brain.',d:'The Ryzen 9 9950X3D seats into the AM5 socket, pins aligned by hand.',s:'16 cores · 32 threads · 3D V-Cache',th:P+'cpu.png'},
  {at:2.4,k:'Memory',t:'Click. Click.',d:'Two sticks of T-Force Delta RGB DDR5 lock into the dual-channel slots.',s:'DDR5 RGB · white',th:P+'ram.png'},
  {at:2.9,k:'Storage',t:'Room for everything.',d:'The Crucial T705 Gen5 NVMe goes into the M.2 slot.',s:'PCIe Gen5 · up to 14,500 MB/s',th:P+'ssd.png'},
  {at:3.9,k:'Cooling',t:'Keep it cold.',d:'The Thermalright LCD pump head locks onto the CPU. Live temps, right on the screen.',s:'360 mm AIO · LCD pump',th:P+'cooler.png'},
  {at:5.3,k:'Graphics',t:'The heavy lifter.',d:'The ROG Strix white graphics card drops into the reinforced PCIe slot.',s:'ROG Strix GeForce RTX · white',th:P+'gpu.png'},
  {at:5.9,k:'Case',t:'Into the case.',d:'The finished board mounts into the panoramic dual-chamber case.',s:'Dual-chamber · panoramic glass',th:P+'case.png'},
  {at:6.4,k:'Power & airflow',t:'Power & airflow.',d:'The 360 mm radiator goes up top and the ROG Strix Gold PSU powers it all.',s:'80+ Gold · 360 mm radiator',th:P+'psu.png'},
  {at:7.4,k:'Power on',t:'Light it up.',d:'Cables done, glass on, power on. 72 hours of burn-in later, it is ready to go home with you.',s:'Built & tested in Kozhikode'},
];
const END=9.99,N=STEPS.length,TRAY=8;
const video=$('asmVideo'),tray=$('asmTray');
const elN=$('asmN'),elK=$('asmK'),elT=$('asmT'),elD=$('asmD'),elS=$('asmS'),copy=$('asmCopy'),cta=$('asmCta');

/* the clip as 240 still frames painted on a canvas: no seeking delay, and in-between scroll positions
   blend two neighbouring frames, so slow scrolling stays fluid instead of stepping at 24 fps */
const FPS=24,COUNT=240,HI=innerWidth>=760&&innerWidth*(devicePixelRatio||1)>=1400,DIR=BASE+(HI?'video/f1440/':'video/f720/');
if(HI){video.width=2560;video.height=1440}                              // 2K frames on laptops and big screens, 720p on phones
const ctx=video.getContext('2d');ctx.setTransform(video.width/1280,0,0,video.height/720,0,0);ctx.imageSmoothingQuality='high';   // everything below still draws in 1280x720 units
const frames=new Array(COUNT),loaded=new Uint8Array(COUNT);
const order=[];for(let step=32;step>=1;step>>=1)for(let i=0;i<COUNT;i+=step)if(!order.includes(i))order.push(i);   // coarse first, then fill in
let qi=0;function loadNext(){if(qi>=order.length)return;const i=order[qi++],im=new Image();im.decoding='async';
  im.onload=()=>{frames[i]=im;loaded[i]=1;if(i===0||Math.abs(i-want*FPS)<2)dirty=true;loadNext()};im.onerror=loadNext;im.src=DIR+String(i+1).padStart(3,'0')+'.jpg?7'}
for(let k=0;k<6;k++)loadNext();
const near=i=>{for(let d=0;d<COUNT;d++){if(i-d>=0&&loaded[i-d])return i-d;if(i+d<COUNT&&loaded[i+d])return i+d}return -1};
let drawn=-1,dirty=true;
/* "AI-rendered preview" badge, painted with the frames. Gemini marks its videos with a small sparkle at about (1160,600);
   when that corner is on screen the badge sits over it, otherwise it sits in a visible corner, so the note always shows */
const MARK={x:1160,y:600,r:30};
const logo=new Image();logo.onload=()=>dirty=true;logo.src=BASE+'img/logo.png';
addEventListener('resize',()=>dirty=true);
function badge(){
  const cw=video.clientWidth,ch=video.clientHeight;if(!cw||!ch||!logo.naturalWidth)return;
  const sc=Math.max(cw/1280,ch/720),vx0=(1280-cw/sc)/2,vx1=1280-vx0,vy0=(720-ch/sc)/2,vy1=720-vy0,mob=innerWidth<760;
  const covers=vx1>MARK.x-MARK.r&&vy1>MARK.y+MARK.r;
  const d=covers?Math.max(70,30/sc):30/sc;                     // round logo disc, big enough to hide the sparkle when it is on screen
  let cx,cy;
  if(covers){cx=Math.min(MARK.x,vx1-d/2-4/sc);cy=MARK.y}
  else{cx=vx1-16/sc-d/2;cy=mob?vy1-(vy1-vy0)*.27-d/2:vy0+100/sc+d/2}
  ctx.save();ctx.globalAlpha=1;
  ctx.beginPath();ctx.arc(cx,cy,d/2,0,Math.PI*2);ctx.fillStyle='rgba(7,8,11,.86)';ctx.fill();
  ctx.lineWidth=Math.max(1,1.2/sc);ctx.strokeStyle='rgba(56,214,255,.5)';ctx.stroke();
  const lg=d*.62;ctx.drawImage(logo,cx-lg/2,cy-lg/2,lg,lg);
  ctx.restore();
}
const CUTS=new Set([23,54,71,95,123,143,182]);   // frame index right before each camera cut
function paint(f){
  const i0=Math.floor(f),a=f-i0,j0=near(i0);if(j0<0)return;
  if(!dirty&&Math.abs(f-drawn)<.01)return;drawn=f;dirty=false;
  const i1=Math.min(COUNT-1,i0+1);
  /* hard camera cuts: switch shots cleanly instead of cross-fading two different scenes (that showed two logos at once) */
  if(CUTS.has(i0)&&j0===i0){ctx.globalAlpha=1;ctx.drawImage(frames[a>=.5&&loaded[i1]?i1:i0],0,0,1280,720);badge();lcd();return}
  ctx.globalAlpha=1;ctx.drawImage(frames[j0],0,0,1280,720);
  if(a>.02&&j0===i0&&loaded[i1]){ctx.globalAlpha=a;ctx.drawImage(frames[i1],0,0,1280,720);ctx.globalAlpha=1}
  badge();lcd();
}
/* Cloud Byte logo on the pump screen. Frames 114-123, 130-132 and 144-153 (camera moving, or the card and cables passing
   in front) have the logo baked into the JPEGs; the still stretches below are drawn here. Measured and tracked on the frames (1280x720 units):
   shot A, frames 154-182 (unlit case): the screen sits still at 588.8,309.6; before 154 the card and cables slide over it, so no logo there.
   graphics card shot, frames 124-129: still at 652.9,228.8, seen at an angle; the card slides over the screen at 130, so it fades out there.
   shot B, frames 183-239 (lit case, then the final look): still at 580,317.5. */
const LCDS=[];   // every logo frame is baked into the JPEGs now, so scroll blends between frames always match
function lcd(){
  if(!logo.naturalWidth)return;const n=Math.round(drawn),L=LCDS.find(o=>n>=o.a&&n<=o.b);if(!L)return;
  const k=(L.fin?Math.min(1,Math.max(0,(drawn-L.a+.5)/L.fin)):1)*(L.fout?Math.min(1,Math.max(0,(L.b+.2-drawn)/L.fout)):1);if(k<=0)return;
  const m=Math.min(L.rx,L.ry);
  ctx.save();ctx.globalAlpha=k;
  ctx.beginPath();ctx.ellipse(L.x,L.y,L.rx,L.ry,0,0,Math.PI*2);ctx.save();ctx.clip();
  const g=ctx.createRadialGradient(L.x,L.y-L.ry*.15,1,L.x,L.y,L.ry);g.addColorStop(0,'#0c3b4e');g.addColorStop(.7,'#04141c');g.addColorStop(1,'#01080d');
  ctx.fillStyle=g;ctx.fillRect(L.x-L.rx,L.y-L.ry,L.rx*2,L.ry*2);
  const zw=L.rx*1.2,zh=m*1.2;ctx.shadowColor='rgba(56,214,255,.9)';ctx.shadowBlur=m*.25;ctx.drawImage(logo,L.x-zw/2,L.y-zh/2-L.ry*.04,zw,zh);
  ctx.restore();
  ctx.lineWidth=m*.09;ctx.strokeStyle='rgba(56,214,255,.75)';ctx.shadowColor='rgba(56,214,255,.8)';ctx.shadowBlur=m*.3;
  ctx.beginPath();ctx.ellipse(L.x,L.y,L.rx-m*.07,L.ry-m*.07,0,0,Math.PI*2);ctx.stroke();
  ctx.restore();
}
tray.innerHTML=STEPS.slice(0,TRAY).map((s,i)=>`<li data-i="${i}" title="${s.k}"><img src="${s.th}" alt=""><span>${String(i+1).padStart(2,'0')}</span></li>`).join('');
const slots=[...tray.children];
slots.forEach(li=>li.onclick=()=>scrollTo({top:sec.offsetTop+(+li.dataset.i+.35)*innerHeight,behavior:'smooth'}));

let shown=-1;
function showStep(i){if(i===shown)return;const first=shown<0;shown=i;const s=STEPS[i];
  const put=()=>{elN.textContent=`${String(i+1).padStart(2,'0')} / ${String(N).padStart(2,'0')}`;elK.textContent=s.k;elT.textContent=s.t;elD.textContent=s.d;elS.textContent=s.s;
    cta.classList.toggle('on',i===N-1);sec.classList.toggle('final',i===N-1);copy.classList.remove('out')};
  if(first){put();return}copy.classList.add('out');clearTimeout(showStep.t);showStep.t=setTimeout(put,220)}
showStep(0);

let vis=false;new IntersectionObserver(e=>{vis=e[0].isIntersecting},{rootMargin:'400px'}).observe(sec);

/* one screen of scrolling per step, then the section is 3 screens taller so the finished PC holds for 3 more scrolls; inside a step the video moves from that step's time to the next one's */
const videoTime=x=>{const i=Math.min(N-1,Math.floor(x)),f=x-i,a=STEPS[i].at,b=i<N-1?STEPS[i+1].at:END;return a+(b-a)*f};
let ts=0,last=performance.now();var want=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(!vis)return;
  const raw=(scrollY-sec.offsetTop)/innerHeight,t=Math.min(N-.001,Math.max(0,raw));
  ts+=(t-ts)*(1-Math.exp(-dt*6));if(Math.abs(t-ts)<1e-4)ts=t;
  showStep(Math.min(N-1,Math.floor(ts+.15)));
  want=Math.min(END,videoTime(ts));
  paint(Math.min(COUNT-1,want*FPS));
  slots.forEach((li,i)=>{const got=ts>i+.25;if(got!==li.classList.contains('got')){li.classList.toggle('got',got);if(got){li.classList.add('pop');setTimeout(()=>li.classList.remove('pop'),520)}}});
}
requestAnimationFrame(frame);
})();
