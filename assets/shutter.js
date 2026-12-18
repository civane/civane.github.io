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
      <!-- Feet in profile, one slipper on the rung and one toe extended. -->
      <path d="M68 302C63 343 110 386 132 421L144 430L157 420C119 362 119 327 109 297Z"/>
      <path d="M132 417Q140 430 115 435Q104 438 103 445Q105 451 154 448Q165 448 157 420C151 429 142 433 132 417Z"/>
      <path d="M81 313C93 353 68 398 54 427L68 432C88 391 118 367 118 318Z"/>
      <path d="M55 420Q51 435 26 446Q12 455 25 457Q42 458 60 447Q80 444 69 427Q58 439 43 437Z"/>
      <path d="M46 434L54 444M130 431L135 439" stroke-width="2.4"/>
      <!-- The long hem falls past the seat in a single curve. -->
      <path d="M151 212C117 238 48 234 51 282C52 302 46 319 35 330C63 327 62 348 102 337C129 330 130 350 159 346C184 343 207 361 224 345C203 316 246 286 229 247Q225 236 210 214Z"/>
      <path d="M165 223C134 251 61 238 71 291M95 265C112 259 164 261 186 241M131 277C122 292 133 314 111 329M165 333Q143 299 163 270M201 294Q195 331 205 341" fill="none" stroke-width="2.5"/>
    </g>
    <g id="zq-upper" fill="#0b0907">
      <path id="zq-far-arm"/>
      <path d="M151 100Q165 130 143 143L178 165L203 134Q177 127 182 88Z"/>
      <path d="M151 135Q146 154 135 167Q128 179 140 189Q152 198 152 218Q183 225 212 219C201 196 230 164 209 138L189 126Q173 146 151 135Z"/>
      <path d="M151 208Q180 217 210 211M150 191L164 206" fill="none" stroke-width="2.6"/>
      <path id="zq-strap" fill="none" stroke-width="2.2"/>
      <g id="zq-head">
        <g id="zq-pony">
          <path d="M186 55C216 15 254 55 260 87C267 114 292 125 321 109C297 147 258 139 237 113C214 85 221 57 194 70Z"/>
          <path d="M207 52C244 46 233 123 297 124M204 69C218 77 213 109 246 131M264 78Q276 113 301 104" fill="none" stroke-width="2.4"/>
          <path d="M186 44Q203 45 203 66L194 69Z" fill="currentColor"/>
        </g>
        <!-- Profile, bangs and hoop earring -->
        <path d="M130 59Q119 72 121 87L115 98L122 100C126 124 144 115 156 104L172 83L160 52Z"/>
        <path d="M128 80L136 78M127 86Q131 89 136 85M124 105L130 104" stroke-width="2.1"/>
        <path d="M117 76C112 38 160 17 189 47Q214 72 182 106Q169 104 163 94C177 79 159 74 154 89Q143 84 139 65Q130 76 117 76Z"/>
        <path d="M123 67Q128 51 144 47M156 57Q162 69 177 75M185 88Q194 76 191 64M148 73Q151 85 146 95" fill="none" stroke-width="1.9"/>
        <path d="M160 94v8" stroke-width="2"/><circle cx="160" cy="104" r="2.6" fill="currentColor"/>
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
      <path d="M157 149Q156 165 172 171" fill="none" stroke-width="2"/>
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
