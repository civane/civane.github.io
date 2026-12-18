(() => {
  const source = document.querySelector('#profile .note-pages');
  if (!source) return;
  const paths = {
    briefcase:'M3 7h18v13H3z M8 7V4h8v3 M3 11l7 2h4l7-2M11 12v3h2v-3',
    degree:'M1 9l11-5 11 5-11 5z M5 11v6q7 5 14 0v-6 M22 10v7',
    battery:'M2 7h18v10H2z M5 10v4m3-4v4m3-4v4m3-4v4m3-4v4 M22 11v2',
    back:'M8 5l-5 5 5 5M3 10h12a5 5 0 010 10h-5',
    right:'M9 6l6 6-6 6',
    up:'M6 15l6-6 6 6', down:'M6 9l6 6 6-6', left:'M15 6l-6 6 6 6'
  };
  const icon = id => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[id]}"/></svg>`;
  // Miniatures of each location, drawn at viewfinder scale.
  const landmarks = {
    Shenzhen:'M3 44h74M7 44V33h9V21l4-6 4 6v23m-8-11v11M28 44l2-24 4-12 4 12 2 24M34 8V3m0 15v24M43 44V26h9v18M46 30h3m-3 4h3m-3 4h3M56 44V25l4-9 4 9v19m-4-28v-4M64 31h7v13M11 37v3m9-16v13M6 48h58m4 0h5',
    Shanghai:'M3 44h74M6 44V34h8v10m3 0 3-12m8 12-3-12M21 22V12m3 10V12m-1.5-5V1m0 33v10M17 28a5.5 5.5 0 1 0 11 0 5.5 5.5 0 1 0-11 0M19 10a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M32 44V29h7v15m3 0V14h9v30M44 17h5l-2.5 6zM55 44q8-15 2-34l8-4q6 24 4 38M59 13l7-3M60 20l7-3M60 27l8-3M59 34l9-3M9 48h27m4 0h24',
    'Hong Kong':'M2 44h76M5 44V25l30-9v7l-24 7v14M12 33h20M12 38h14M75 44V25l-30-9v7l24 7v14M68 33H48M68 38H54M29 44l11-10 11 10M40 33l9-29-14 21 5 8M24 27q9-8 31 1-9 6-31-1M9 48h62',
    'Xi’an':'M3 44h74M9 44V29h62v15M6 29h68M12 29v-7h56v7M7 22Q26 21 40 8Q54 21 73 22ZM40 8V4M20 22L40 8l20 14M19 23v6m8-6v6m8-6v6m10-6v6m8-6v6m8-6v6M33 44v-5a7 7 0 0 1 14 0v5M15 35h11m28 0h11M13 48h54'
  };
  const etching = city => `<svg class="z-etch" aria-hidden="true" viewBox="0 0 80 52"><path d="${landmarks[city]}"/></svg>`;
  const tabs = ['Experience','Education'];
  const pages = [...source.querySelectorAll('section')].map(page =>
    [...page.querySelectorAll('li')].map(item => {
      const [role, city] = item.querySelector('.note-role').textContent.split(' · ');
      return {name:item.querySelector('h3').textContent, role, city, date:item.querySelector('.note-date').textContent};
    })
  );
  const notes = [
    [
      'At vivo, I developed SEA-Mem to recover evidence from long conversations and HeGZO to reduce memory use when fine-tuning diffusion models.',
      'I led a five-person team building on-device diffusion super-resolution for the Pura 90 Pro. I also developed staggered HDR for Snapshot across the Pura 70 series and worked on cloud camera algorithms.',
      'I built mobile fitness features in Java and C++, then moved into product management to design Blue Planet Journey, a walking game for Huawei Sports & Health.'
    ],[
      'At the Hong Kong University of Science and Technology, I studied how to keep a subject’s appearance consistent across video frames using one reference photo and test-time training.',
      'I earned my bachelor’s degree in Intelligent Science and Technology at Xidian University. My graduation project received the Outstanding Graduate Thesis award.'
    ]
  ];
  const cam = document.createElement('div');
  cam.className = 'z-camera';
  cam.setAttribute('role','group');
  cam.setAttribute('aria-label','Profile camera');
  cam.innerHTML = `
    <div class="z-housing" aria-hidden="true">
      <i class="z-knurl"></i><i class="z-knurl"></i>
      <div class="z-cap">
        <i class="z-viewfinder"><i></i></i><i class="z-meter"></i>
        <img src="assets/zq-wordmark.svg" alt="">
        <i class="z-slot"></i><i class="z-roller"></i>
      </div>
      <i class="z-lug"></i><i class="z-lug"></i>
    </div>
    <div class="z-bezel">
      <div class="z-screen">
        <div class="z-tabs" role="group" aria-label="Profile category">
          ${tabs.map((t,i)=>`<button type="button" data-tab="${i}">${icon(i?'degree':'briefcase')}${t}</button>`).join('')}
          <i class="z-underline" aria-hidden="true"></i>${icon('battery')}
        </div>
        <div class="z-track"></div>
        <div class="z-bar"><span class="z-count"></span><input class="z-meterline" type="range" min="0" step="1" aria-label="Select entry"><button type="button" class="z-help" data-cmd="info"></button></div>
      </div>
    </div>
    <div class="z-controls">
      <div class="z-keys">
        <button type="button" data-cmd="menu" aria-label="Back to list or switch category">MENU</button>
        <button type="button" data-cmd="info" aria-label="Toggle details">INFO</button>
      </div>
      <div class="z-wheel">
        <i aria-hidden="true"></i>
        ${['up','right','down','left'].map((cmd,i)=>`<button type="button" data-cmd="${cmd}" aria-label="${['Previous entry','Next category','Next entry','Previous category'][i]}">${icon(cmd)}</button>`).join('')}
        <button type="button" class="z-set" data-cmd="info" aria-label="Toggle selected entry details">SET</button>
      </div>
      <div class="z-base" aria-hidden="true"><i></i><i></i></div>
    </div>
    <span class="z-sr" aria-live="polite"></span>`;
  const screen=cam.querySelector('.z-screen');
  const track=cam.querySelector('.z-track');
  const wheel=cam.querySelector('.z-wheel');
  const meter=cam.querySelector('.z-meterline');
  const tabsUI=[...cam.querySelectorAll('[data-tab]')];
  const underline=cam.querySelector('.z-underline');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const byTab=[0,0];
  let tab=0, detail=false, rotation=0;
  // A spring-loaded detent: light contact, a firmer stop, then a short rebound.
  const soundToggle=document.getElementById('call-sound');
  const audible=()=>!document.hidden && (!soundToggle || soundToggle.hidden || soundToggle.dataset.playing==='true');
  let audio, tick, nextTick=0;
  function prepareDial(){
    const Context=window.AudioContext||window.webkitAudioContext;
    if(!Context || !audible())return;
    try {
      if(!audio){
        audio=new Context({latencyHint:'interactive'});
        tick=audio.createBuffer(1,Math.ceil(audio.sampleRate*.052),audio.sampleRate);
        const samples=tick.getChannelData(0);
        for(const [delay,level,pitch] of [[0,.43,1.2],[.006,1,1],[.014,.23,1.09]]){
          let previous=0;
          for(let i=Math.round(delay*audio.sampleRate);i<samples.length;i++){
            const t=i/audio.sampleRate-delay, phase=Math.PI*2*pitch*t;
            const noise=Math.random()-.5;
            const click=(noise-previous)*Math.exp(-t*540);
            previous=noise;
            const body=(.46*Math.sin(840*phase)+.35*Math.sin(1560*phase)+.19*Math.sin(3410*phase))*Math.exp(-t*225);
            samples[i]+=.16*level*(1-Math.exp(-t*6500))*(click+body);
          }
        }
      }
      if(audio.state==='suspended')audio.resume().catch(()=>{});
    }catch{audio=null;}
  }
  for(const event of ['pointerdown','pointerup','keydown'])cam.addEventListener(event,prepareDial,true);
  function detent(){
    if(!audible())return;
    // A trackpad may reach the menu before a pointer or key event does.
    if(!audio && navigator.userActivation?.hasBeenActive)prepareDial();
    if(!audio || !tick)return;
    if(audio.state==='suspended'){
      const requested=performance.now();
      audio.resume().then(()=>{
        if(audio.state==='running' && performance.now()-requested<120)detent();
      }).catch(()=>{});
      return;
    }
    const now=audio.currentTime;
    if(nextTick-now>.065)return;
    const sound=audio.createBufferSource();
    sound.buffer=tick;
    sound.playbackRate.value=.95+Math.random()*.1;
    sound.connect(audio.destination);
    sound.start(Math.max(now,nextTick));
    nextTick=Math.max(now,nextTick)+.035;
  }
  let previousSelection;
  const label = e => `<span class="z-caption"><strong>${e.name}</strong><span>${e.role}</span></span>
    <span class="z-meta"><span>${e.date}</span><span>${e.city}</span></span>`;
  const panels=pages.map((entries,i)=>{
    const panel=document.createElement('div');
    panel.className='z-pane';
    panel.innerHTML=entries.map((e,j)=>`<button type="button" class="z-row" data-row="${j}" aria-current="${j===0}">
      ${etching(e.city)}${label(e)}${icon('right')}</button>`).join('');
    track.append(panel);
    return panel;
  });
  const pane=()=>panels[tab];
  const clamp=n=>Math.min(1,Math.max(0,n));
  // The two lists share a track, so even a partial swipe reveals the other category.
  function slide(progress){
    track.style.transform='translate3d('+(-100*progress)+'%,0,0)';
    const [a,b]=tabsUI;
    underline.style.transform='translateX('+(a.offsetLeft+(b.offsetLeft-a.offsetLeft)*progress)+'px)';
    underline.style.width=a.offsetWidth+(b.offsetWidth-a.offsetWidth)*progress+'px';
  }
  function draw() {
    const index=byTab[tab], entries=pages[tab], active=entries[index];
    if(previousSelection && previousSelection!==active)detent();
    previousSelection=active;
    const focusRow=track.contains(document.activeElement);
    const panel=pane();
    const previous=panel.querySelector('[aria-current=true]');
    const selected=panel.querySelectorAll('.z-row')[index];
    const distance=previous.offsetTop-selected.offsetTop;
    tabsUI.forEach((b,i)=>{
      b.setAttribute('aria-pressed',i===tab);
      panels[i].inert=i!==tab;
    });
    previous.setAttribute('aria-current','false');
    selected.setAttribute('aria-current','true');
    const info=track.querySelector('.z-info');
    if(info)info.remove();
    if(detail){
      panel.insertAdjacentHTML('beforeend',`<article class="z-info"><button type="button" data-cmd="menu">${icon('back')} Back to ${tabs[tab].toLowerCase()}</button>
        <div class="z-summary">${etching(active.city)}${label(active)}</div><p>${notes[tab][index]}</p></article>`);
    }
    if(!reduced.matches){
      const options={duration:230,easing:'cubic-bezier(.2,.7,.3,1)'};
      if(detail) panel.lastElementChild.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],options);
      else if(distance && !info){
        selected.animate([{transform:'translateY('+distance+'px)'},{transform:'none'}],{...options,pseudoElement:'::after'});
      }
    }
    if(focusRow) (detail?panel.querySelector('.z-info button'):selected).focus({preventScroll:true});
    cam.querySelector('.z-count').textContent=[index+1,entries.length].map(n=>String(n).padStart(2,'0')).join(' / ');
    meter.max=entries.length-1;
    meter.value=index;
    meter.setAttribute('aria-valuetext',active.name+', '+active.city);
    cam.querySelector('.z-help').innerHTML=detail?'<b>MENU</b> Back':'<b>SET</b> Details';
    cam.querySelector('.z-sr').textContent=[tabs[tab],active.name,active.role,active.city,detail?notes[tab][index]:''].join('. ');
    wheel.style.setProperty('--angle',rotation+'deg');
    slide(tab);
  }
  function select(index){
    rotation+=(index-byTab[tab])*30;
    byTab[tab]=index;
    draw();
  }
  meter.addEventListener('input',()=>select(meter.valueAsNumber));
  function move(cmd) {
    const step=cmd==='up'||cmd==='left'?-1:1;
    if(cmd==='info') detail=!detail;
    else if(cmd==='menu' && detail) detail=false;
    else if(cmd==='left'||cmd==='right'||cmd==='menu') {tab=1-tab;detail=false;rotation+=step*45;}
    else {
      const n=pages[tab].length;
      byTab[tab]=(byTab[tab]+step+n)%n;
      rotation+=step*30;
    }
    draw();
  }

  // Leave vertical touch gestures to the page, and never turn a drag into a row click.
  let swipe, suppressClick=false;
  screen.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0)return;
    suppressClick=false;
    if(e.target.closest('.z-bar'))return;
    swipe={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp};
  });
  screen.addEventListener('pointermove',e=>{
    if(swipe?.id!==e.pointerId)return;
    const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
    if(!swipe.axis){
      if(Math.max(Math.abs(dx),Math.abs(dy))<7)return;
      swipe.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
      if(swipe.axis==='y' && e.pointerType!=='mouse'){swipe=null;return;}
      suppressClick=true;
      screen.setPointerCapture(e.pointerId);
      screen.classList.add('z-dragging');
    }
    if(swipe.axis==='x'){
      if(!reduced.matches)slide(clamp(tab-dx/track.clientWidth));
    }else if(!detail){
      const list=[...pane().querySelectorAll('.z-row')];
      const at=list.findIndex(row=>e.clientY<row.getBoundingClientRect().bottom);
      const index=at<0?list.length-1:at;
      if(index!==byTab[tab])select(index);
    }
  });
  function finishSwipe(e){
    if(swipe?.id!==e.pointerId)return;
    // Touch starts with implicit capture on the row, then moves to the screen.
    if(e.type==='lostpointercapture' && e.target!==screen)return;
    const {x,axis,time}=swipe;
    swipe=null;
    screen.classList.remove('z-dragging');
    if(axis!=='x')return;
    const dx=e.clientX-x;
    const far=Math.abs(dx)>Math.min(84,track.clientWidth*.19);
    const flick=Math.abs(dx)>24 && Math.abs(dx)/(e.timeStamp-time)>.42;
    if(e.type==='pointerup' && (far||flick) && (tab===0?dx<0:dx>0))move(tab?'left':'right');
    else slide(tab);
  }
  for(const event of ['pointerup','pointercancel','lostpointercapture'])screen.addEventListener(event,finishSwipe);
  screen.addEventListener('pointerleave',e=>{if(swipe?.id===e.pointerId&&!swipe.axis)swipe=null;});
  screen.addEventListener('click',e=>{
    if(suppressClick && e.detail){e.stopPropagation();e.preventDefault();}
    suppressClick=false;
  },true);
  // A trackpad swipe produces many wheel events, including momentum after release.
  let accumulated=0, lastWheel=-Infinity, switched=false;
  screen.addEventListener('wheel',e=>{
    if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;
    e.preventDefault();
    if(e.timeStamp-lastWheel>160){accumulated=0;switched=false;}
    lastWheel=e.timeStamp;
    if(switched)return;
    accumulated+=e.deltaX*(e.deltaMode===1?16:1);
    if((tab===0?accumulated:-accumulated)>36){
      switched=true;
      move(tab?'left':'right');
    }
  },{passive:false});
  // Drag the ridged edge in either direction, one selection per detent.
  let drag;
  wheel.addEventListener('pointerdown',event=>{
    if(event.target.closest('button') || event.button!==0 || !event.isPrimary)return;
    const rect=wheel.getBoundingClientRect();
    const angle=e=>Math.atan2(e.clientY-rect.top-rect.height/2,e.clientX-rect.left-rect.width/2);
    drag={angle,last:angle(event)};
    wheel.setPointerCapture(event.pointerId);
  });
  wheel.addEventListener('pointermove',event=>{
    if(!drag || !wheel.hasPointerCapture(event.pointerId))return;
    const delta=drag.angle(event)-drag.last;
    const step=Math.PI/6;
    const steps=Math.trunc(Math.atan2(Math.sin(delta),Math.cos(delta))/step);
    drag.last+=steps*step;
    for(let n=0;n<Math.abs(steps);n++)move(steps>0?'down':'up');
  });
  wheel.addEventListener('lostpointercapture',()=>{drag=null;});
  cam.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    const data=button.dataset;
    if(data.cmd) return move(data.cmd);
    if(data.tab!==undefined) {tab=Number(data.tab);detail=false;}
    else {byTab[tab]=Number(data.row);detail=true;}
    draw();
  });
  cam.addEventListener('keydown',event=>{
    if(event.target===meter&&event.key!=='Escape')return;
    const cmd={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Escape:detail?'menu':null}[event.key];
    if(!cmd)return;
    event.preventDefault();
    move(cmd);
    if(!detail && (cmd==='up'||cmd==='down'))pane().querySelector('[aria-current=true]').focus({preventScroll:true});
    else if(event.target.hasAttribute('data-tab'))cam.querySelector('[data-tab="'+tab+'"]').focus({preventScroll:true});
  });
  cam.id=source.id;
  source.removeAttribute('id');
  source.after(cam);
  source.classList.add('z-source');
  draw();
  const resize=new ResizeObserver(()=>slide(tab));
  tabsUI.forEach(button=>resize.observe(button));
})();
