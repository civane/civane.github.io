(() => {
  const portrait = document.getElementById('static-hero-portrait');
  const answer = document.getElementById('door-answer');
  if (!portrait || !answer || document.body.dataset.dreamReturn) return;

  const destination = portrait.href;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  portrait.removeAttribute('href');
  portrait.setAttribute('aria-disabled', 'true');

  const snow = document.createElement('canvas');
  snow.className = 'portrait-signal';
  snow.setAttribute('aria-hidden', 'true');
  snow.width = snow.height = 176;
  portrait.append(snow);
  const ctx = snow.getContext('2d');
  const pixels = ctx.createImageData(snow.width, snow.height);
  let timer;
  let inView = true;
  let finished = false;

  function draw() {
    clearTimeout(timer);
    if (finished || document.hidden || !inView) return;
    for (let i = 0; i < pixels.data.length; i += 4) {
      const shade = 28 + Math.random() * 160;
      pixels.data[i] = pixels.data[i+1] = pixels.data[i+2] = shade;
      pixels.data[i+3] = 255;
    }
    ctx.putImageData(pixels, 0, 0);
    if (!motion.matches) timer = setTimeout(draw, 90);
  }
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (!inView) ring.pause();
    draw();
  });
  observer.observe(portrait);
  document.addEventListener('visibilitychange', draw);
  motion.addEventListener('change', draw);
  draw();

  function enter() {
    answer.hidden = false;
  }
  document.body.addEventListener('portrait-enter', enter, {once:true});
  if (document.body.classList.contains('is-revealed')) enter();

  // Only answering the receiver starts the greeting and soundtrack.
  const ring = document.getElementById('call-ring');
  // The two greetings and music fade are mixed together for consistent mobile playback.
  const music = document.getElementById('call-audio');
  const toggle = document.getElementById('call-sound');
  let enabled = false, onPage = true, rings = 0;

  function syncSound() {
    toggle.title = enabled ? 'Pause audio' : 'Play audio';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.dataset.playing = String(enabled);
    if (!enabled || !onPage || document.hidden || document.querySelector('.dream-screen[open]')) {
      music.pause();
      return;
    }
    music.play().catch(error => {
      if (error.name === 'AbortError') return;
      enabled = false;
      syncSound();
    });
  }

  music.addEventListener('ended', () => {
    enabled = false;
    syncSound();
  });
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    if (enabled && music.ended) music.currentTime = 0;
    syncSound();
  });

  // Don't leave the call ringing while a visitor reads the rest of the page.
  ring.addEventListener('ended', () => {
    if (++rings < 3 && !answer.hidden && !document.hidden && inView) ring.play().catch(()=>{});
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) ring.pause();
    syncSound();
  });
  window.addEventListener('pagehide', () => { onPage = false; syncSound(); });
  window.addEventListener('pageshow', () => { onPage = true; syncSound(); });
  document.body.addEventListener('dream-change', syncSound);

  answer.addEventListener('click', () => {
    if (answer.hidden) return;
    ring.dataset.status = 'answered';
    ring.pause();
    ring.currentTime = 0;
    answer.hidden = true;
    snow.classList.add('answered');
    toggle.hidden = false;
    enabled = true;
    syncSound();
    setTimeout(() => {
      finished = true;
      observer.disconnect();
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', draw);
      motion.removeEventListener('change', draw);
      snow.remove();
      portrait.href = destination;
      portrait.removeAttribute('aria-disabled');
      if (document.activeElement === document.body) portrait.focus({preventScroll:true});
    }, motion.matches ? 0 : 1650);
  });
})();
