// A three-exposure introduction. The real page is the image behind the shutter.
(() => {
  const body=document.body;
  if (body.classList.contains('is-revealed')) return;
  const main=document.querySelector('main');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const ring=document.getElementById('call-ring');
  const controller=new AbortController();
  const {signal}=controller;
  let frame, start, shotStart;
  const stage=document.createElement('div');
  let clicks;
  function enter(event) {
    if (body.classList.contains('is-revealed')) return;
    clicks?.pause();
    cancelAnimationFrame(frame);
    controller.abort();
    stage.remove();
    main.inert=false;
    main.style.removeProperty('--nav-opacity');
    body.classList.add('is-revealed');
    body.dataset.enteredPortrait='1';
    body.dispatchEvent(new Event('portrait-enter'));
    if (!location.hash) document.getElementById('door-answer').focus({preventScroll:true});
    if (event?.isTrusted && !ring.dataset.status) {
      ring.dataset.status='ringing';
      ring.play().catch(()=>{ if(ring.dataset.status==='ringing') delete ring.dataset.status; });
    }
  }
  window.addEventListener('pagehide',()=>{ring.pause();ring.currentTime=0;});
  if (motion.matches || location.hash) {enter();return;}
  // Start on the user's gesture. The three shutter releases peak at 0.87s, 2.75s and 4.63s.
  // Canon EOS R10 by justamudkip (CC0), edited for the three flashes: https://freesound.org/s/853598/
  clicks=new Audio('assets/shutter.mp3?v=r10');
  clicks.preload='auto';
  clicks.addEventListener('playing',()=>{
    // A late download should skip missed clicks instead of replaying the intro.
    const elapsed=(performance.now()-shotStart)/1000;
    if (elapsed-clicks.currentTime>.5) clicks.currentTime=Math.min(elapsed,clicks.duration);
  },{signal});
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) clicks.pause();
    else if (shotStart!==undefined) {
      const time=(performance.now()-shotStart)/1000;
      if (time<clicks.duration) {
        clicks.currentTime=time;
        clicks.play().catch(()=>{});
      }
    }
  },{signal});
  stage.id='shutter';
  stage.setAttribute('role','dialog');
  stage.setAttribute('aria-modal','true');
  stage.setAttribute('aria-label','Zhangxizi Qiu — camera intro');
  stage.innerHTML=`
  <div class="curtain" aria-hidden="true">
    <div class="grain-film"></div><canvas class="dust"></canvas>
    <svg class="constellation" viewBox="0 0 400 240">
      <defs>
        <radialGradient id="zq-halo"><stop stop-color="#ffd684" stop-opacity=".46"/><stop offset=".2" stop-color="#f2b85c" stop-opacity=".16"/><stop offset="1" stop-color="#dd903c" stop-opacity="0"/></radialGradient>
        <path id="zq-star" fill="currentColor" d="M0-26C1-3 3-2 19 0C3 1 1 4 0 26C-1 3-3 2-19 0C-3-2-1-3 0-26Z"/>
      </defs>
      <g transform="translate(201 123)">
        <circle r="104" fill="url(#zq-halo)"/>
        <use href="#zq-star" class="gleam"/>
        <path d="M-30-20V-30H-20M20-30H30V-20M-30 20V30H-20M20 30H30V20" stroke="currentColor" stroke-width=".9" opacity=".65" fill="none"/>
      </g>
      <g transform="translate(50 68) scale(.37)"><use class="gleam" href="#zq-star" style="animation-delay:-1s"/></g>
      <g transform="translate(331 173) scale(.45)"><use class="gleam" href="#zq-star" style="animation-delay:-2s"/></g>
      <g transform="translate(292 40) scale(.22)"><use class="gleam" href="#zq-star" style="animation-delay:-.5s"/></g>
    </svg>
  </div>
  <svg class="photographer" aria-hidden="true" viewBox="0 0 320 790" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient id="zq-floor"><stop stop-color="currentColor" stop-opacity="0"/><stop offset=".5" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient>
    </defs>
    <path d="M-68 765H393" stroke="url(#zq-floor)" stroke-width="2.4"/>
    <!-- Folding step ladder. The near shoe rests on the second rung. -->
    <g stroke="#dcb36d" stroke-width="3.3" fill="#0b0907">
      <path d="M224 288L309 764H321L236 288Z"/>
      <path d="M167 288L232 751H242L177 288Z" opacity=".48"/>
      <path d="M186 517L274 523M185 517L262 460" fill="none" stroke-width="3"/>
      <path d="M148 290L12 764H24L160 290ZM226 290L126 764H138L238 290Z"/>
      <path d="M136 366H210L208 375H133Z M112 449H192L191 458H109Z
               M89 528H176L174 537H87Z M66 608H159L157 617H64Z M43 688H142L140 697H41Z"/>
      <rect x="138" y="277" width="108" height="15" rx="4"/>
    </g>
    <g fill="#0b0907">
      <!-- Far leg tucked onto the ladder, near leg extended. -->
      <path d="M154 219L79 249Q56 257 63 280L108 385L109 396L145 390L141 376L124 296L199 274Z"/>
      <path d="M108 390L142 383L152 423L159 439L159 448H89Q83 441 92 435L110 424L117 412Z"/>
      <path d="M88 440H157M113 400L126 397M116 408L129 405M114 417L124 416M107 425L113 431M99 371L139 364" stroke-width="2.6"/>
      <path d="M146 209Q141 220 119 224L56 237Q30 244 31 271L23 370L19 380L56 394L65 380L94 293L184 291Q236 290 227 253L212 215Z"/>
      <path d="M136 232Q123 248 91 252L63 259M50 269L74 281M88 284L69 301M35 350L57 365M24 368L62 382M194 233Q194 251 216 254" stroke-width="2.7" fill="none"/>
      <path d="M103 243L158 235L162 270L111 280ZM105 254L134 256L159 246" fill="#19150e" stroke-width="3.1"/>
      <path d="M132 259L134 267" stroke-width="4.5"/>
      <path d="M23 382L54 394L40 438L34 449L-17 466Q-30 466 -28 455Q-27 448 -12 442L11 420Z"/>
      <path d="M-28 458Q-18 461 40 439M17 395L30 401M15 405L26 410M10 414L21 420M0 431L9 436M37 432L44 411" stroke-width="2.8"/>
    </g>
    <g id="zq-upper" fill="#0b0907">
      <path id="zq-far-arm"/>
      <path d="M151 100Q165 130 143 143L178 165L203 134Q177 127 182 88Z"/>
      <!-- A field vest over a rolled-sleeve tee. -->
      <path d="M153 127L178 140L193 119L213 132Q227 143 220 180L225 219L218 230L138 224L141 192Q126 176 143 155Z" fill="#211a0f"/>
      <path d="M150 132L157 146L163 126L190 115L200 127L169 157L154 147L145 210M139 215L224 221" stroke-width="3.2"/>
      <path d="M158 177L188 174L192 209L159 211ZM159 188L174 191L189 185M200 171L219 169L222 207L203 208ZM202 181L221 179" stroke-width="3"/>
      <path d="M193 169Q214 154 204 138M176 192V198" fill="none" stroke-width="3"/>
      <path id="zq-strap" fill="none" stroke-width="2.2"/>
      <g id="zq-head">
        <g id="zq-pony">
          <path d="M186 55C216 15 254 55 260 87C274 130 302 127 332 103C311 146 260 152 237 113C214 85 221 57 194 70Z"/>
          <path d="M207 52C244 46 233 123 297 124M204 69C218 77 213 109 246 131M253 71Q276 113 301 104" fill="none" stroke-width="2.4"/>
          <path d="M186 44Q203 45 203 66L194 69Z" fill="currentColor"/>
        </g>
        <!-- Profile, bangs and hoop earring -->
        <path d="M130 59Q119 72 121 87L115 98L122 100C126 124 144 115 156 104L172 83L160 52Z"/>
        <path d="M128 80L136 78M127 86Q131 89 136 85M124 105L130 104" stroke-width="2.1"/>
        <path d="M117 76C112 38 160 17 189 47Q214 72 182 106Q169 104 163 94C177 79 159 74 154 89Q143 84 139 65Q130 76 117 76Z"/>
        <path d="M123 67Q128 51 144 47M156 57Q162 69 177 75M185 88Q194 76 191 64M148 73Q151 85 146 95" fill="none" stroke-width="1.9"/>
        <ellipse cx="162" cy="100" rx="5" ry="7" stroke-width="2.8" fill="none"/>
        <!-- Backwards cap, ponytail through the opening. -->
        <path d="M113 66Q110 24 157 21Q194 21 202 56L235 51Q238 59 211 65L187 69Q155 55 113 66Z" fill="#16120e"/>
        <path d="M115 58Q147 47 189 61M157 22Q136 30 133 54M188 68L192 54L201 55" fill="none" stroke-width="2.7"/>
        <path d="M123 41L129 40" stroke-width="4"/>
        <!-- Camera seen from the side -->
        <path d="M81 74L87 65H96L99 58H113L116 65H123V105H83Z"/>
        <path d="M90 68H119M99 76H110M103 59V56" stroke-width="2"/>
        <path d="M34 66L61 66L70 72H88V101H70L61 106H34Z"/>
        <ellipse cx="34" cy="86" rx="6.5" ry="20"/>
        <path d="M45 67Q52 85 45 105M58 67Q64 85 58 105M72 73V100M78 73V100" stroke-width="2"/>
        <path d="M49 108Q49 103 57 105L69 106L79 102Q85 101 81 108L71 119H55Z"/>
        <path d="M95 115L84 102Q81 97 87 97L90 99Q86 91 93 92Q88 85 96 86L101 91L98 78Q97 72 104 75Q119 88 116 113L114 118Z"/>
        <path d="M93 92L98 97M89 98L94 103" stroke-width="1.9"/>
        <g id="zq-flash" transform="translate(32 86)" stroke="none" fill="#fff4cf">
          <path d="M-88 0Q-6 -4 -5 -6L-2 -60Q3 -4 9 -4L48 0Q4 3 4 7L0 57Q-3 4 -9 4Z"/>
          <path d="M-25 -26L0 -6L26 -27L6 0L25 26L0 6L-26 26L-6 0Z"/>
        </g>
      </g>
      <path id="zq-sleeve"/>
      <path id="zq-cuff" stroke-width="2"/>
      <path d="M165 149L176 171M157 151L168 174" fill="none" stroke-width="3"/>
    </g>
  </svg>
  <div class="exposure" aria-hidden="true"></div>
  <div class="finder" aria-hidden="true">
    <i class="bracket"></i><i class="bracket"></i><i class="bracket"></i><i class="bracket"></i>
  </div>
  <button class="capture" type="button">Click to capture</button>
  <button class="skip" type="button">Skip intro</button>`;
  const find = sel => stage.querySelector(sel);
  const parts = Object.fromEntries([...stage.querySelectorAll('[id^="zq-"]')].map(el=>[el.id.slice(3),el]));
  const transform = (name,value) => parts[name].setAttribute('transform',value);
  const path = (name,value) => parts[name].setAttribute('d',value);
  const curtain=find('.curtain'), exposure=find('.exposure'), finder=find('.finder');
  const figure=find('.photographer');
  const capture=find('.capture'), skip=find('.skip');
  const clamp=n=>Math.min(1,Math.max(0,n));
  const smooth=n=>{const x=clamp(n);return x*x*(3-2*x);};
  const pulse=(t,on,peak,end)=> smooth((t-on)/(peak-on))*(1-smooth((t-peak)/(end-peak)));
  const narrow=matchMedia('(max-width:620px)');
  let targets;
  function measureTargets(){
    targets=['#home h1','#static-hero-portrait'].map(selector=>{
      const box=main.querySelector(selector).getBoundingClientRect();
      return `${box.left+box.width/2}px ${box.top+box.height/2}px`;
    });
  }
  const stars=find('.constellation');
  let offsetX,offsetY,unit,tilt;
  function resize(){
    measureTargets();
    const rect=figure.getBoundingClientRect();
    unit=rect.width/320;
    offsetX=rect.left;
    offsetY=rect.top;
    // Sight the star along the optical axis, even in a portrait viewport.
    const target=stars.getBoundingClientRect();
    const reach=offsetX+unit*170-target.left-target.width/2;
    const rise=offsetY+unit*135-target.top-target.height/2;
    const angle=Math.atan2(rise,reach)-Math.asin(Math.min(1,49*unit/Math.hypot(reach,rise)));
    tilt=Math.max(15,Math.min(37,angle*180/Math.PI));
    const dust=find('.dust');
    const w=stage.clientWidth,h=stage.clientHeight;
    dust.width=w;dust.height=h;
    const ctx=dust.getContext('2d');
    if(!ctx)return;
    let seed=131;
    const rand=()=>(seed=seed*16807%2147483647)/2147483647;
    for(let i=0;i<Math.min(1100,w*h/1500);i++){
      const x=rand()*w,y=rand()*h;
      ctx.fillStyle='rgba(255,214,144,'+(.06+rand()**3*.56)+')';
      ctx.beginPath();ctx.arc(x,y,rand()**3*1.3+.3,0,7);ctx.fill();
    }
  }
  // The lens, hands and eye move as one. The hands anchor both sleeves.
  function pose(t,lift,aim,kick){
    const breath=Math.sin(t*1.36);
    const angle=tilt+breath*.8+lift*(aim*6+2)-kick*.8;
    const sway=breath*.75+kick*.65;
    transform('upper',`rotate(${sway} 181 216)`);
    transform('head',`rotate(${angle} 170 135)`);
    transform('pony',`rotate(${(18-angle)*.7+Math.sin(t*1.36-.55)*3} 194 54)`);
    function rotate(x,y,cx,cy,deg){
      const a=deg*Math.PI/180, c=Math.cos(a), s=Math.sin(a);
      return [cx+c*(x-cx)-s*(y-cy),cy+s*(x-cx)+c*(y-cy)];
    }
    const point=(x,y)=>rotate(x,y,170,135,angle);
    const [l,a]=point(55,116),[r,b]=point(71,117);
    path('far-arm',`M${l} ${a} Q64 ${187-angle*.52} 88 ${180-angle*.45} L157 152L150 137L97 ${157-angle*.4} L${r} ${b}Z`);
    const [x,y]=point(94,113),[u,v]=point(114,112);
    path('sleeve',`M197 150Q190 136 174 145L131 157L${u} ${v}L${x} ${y}Q94 187 114 187Q139 184 195 162`);
    path('cuff',`M${x} ${y}L${u} ${v}L${u+(141-u)*.17} ${v+(151-v)*.17}L${x+(92-x)*.13} ${y+(177-y)*.13}Z`);
    const [sx,sy]=point(88,100);
    path('strap',`M${sx} ${sy} C${sx-34} 241 155 224 153 134`);
    if(shotStart===undefined) return;
    const [fx,fy]=point(32,86);
    const [dx,dy]=rotate(fx,fy,181,216,sway);
    exposure.style.setProperty('--fx',offsetX+unit*dx+'px');
    exposure.style.setProperty('--fy',offsetY+unit*dy+'px');
    exposure.style.setProperty('--tilt',(angle+sway)+'deg');
  }
  function tick(now){
    start??=now;
    const t=(now-start)/1000;
    // Follow the actual shutter playback clock. Keep animating if audio is unavailable or over.
    if (shotStart!==undefined && !clicks.paused && clicks.readyState>=3 && clicks.currentTime>0) {
      shotStart=now-clicks.currentTime*1000;
    }
    const elapsed=shotStart===undefined?0:Math.max(0,(now-shotStart)/1000);
    // Each exposure has a short rise, a readable pause and a slow fade.
    const interval=1.88;
    const shot=Math.min(2,Math.floor(elapsed/interval));
    const phase=elapsed-shot*interval;
    const last=shot===2;
    const lift=smooth(elapsed/.74);
    const turn=smooth(phase/.82);
    const aim=last ? 1-turn : shot===0 ? -turn : -1+2*turn;
    const flash=pulse(phase,.53,.87,1.68);
    const kick=pulse(phase,.76,.94,1.24);
    const reveal=last ? smooth((phase-.78)/1.18) : 0;
    pose(t,lift,aim,kick);
    parts.flash.style.opacity=flash;
    parts.flash.setAttribute('transform',`translate(32 86) scale(${.4+flash*.95})`);

    if(shotStart!==undefined) {
      // Expose the name first, then the portrait; the last exposure holds.
      const light=smooth((phase-.60)/.42)*(last ? 1 : 1-smooth((phase-1.22)/.66));
      const center=last?'50% 50%':targets[shot];
      const spread=last?'72% 90%':narrow.matches?'94% 34%':'48% 78%';
      const mask=`radial-gradient(ellipse ${spread} at ${center},rgba(0,0,0,${1-light*.95}) 20%, #000 90%)`;
      if(last) main.style.setProperty('--nav-opacity',smooth((reveal-.45)/.55));
      curtain.style.maskImage=mask;
      curtain.style.webkitMaskImage=mask;
      curtain.style.opacity=1-reveal;
      stars.style.opacity=1-smooth(elapsed/.48);

      finder.style.opacity=1-smooth(reveal/.45);
      exposure.style.opacity=flash*.72;
      figure.style.opacity=(1-smooth(reveal/.8))*(1-light*(narrow.matches ? .68 : .38));
      if(reveal===1){enter(trigger);return;}
    }
    frame=requestAnimationFrame(tick);
  }
  let trigger;
  function takePhoto(event){
    if(shotStart!==undefined || skip.contains(event.target)){enter(event);return;}
    measureTargets();
    shotStart=performance.now();
    clicks.play().catch(()=>{});
    trigger=event;
    stage.classList.add('exposing');
    capture.hidden=true;
    if(event.type==='keydown') skip.focus({preventScroll:true});
  }
  stage.addEventListener('click',takePhoto,{signal});
  window.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();enter(event);}
    else if((event.key==='Enter'||event.key===' ') && !event.repeat){
      event.preventDefault();takePhoto(event);
    }
  },{signal});
  window.addEventListener('resize',resize,{signal});
  window.addEventListener('hashchange',()=>enter(),{signal});
  motion.addEventListener('change',()=>enter(),{signal});
  body.prepend(stage);
  resize();
  main.inert=true;
  tick(performance.now());
})();
