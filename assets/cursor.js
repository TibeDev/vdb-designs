(() => {
  const root = document.documentElement;
  const finePointer = matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (!finePointer) return;

  const cursors = [];
  let xPos = 0, yPos = 0, started = false, raf = 0, lastTime = 0;

  root.classList.add('has-cursor');
  document.querySelectorAll('.cursor').forEach((el) => {
    const duration = parseInt(el.dataset.duration, 10) || 0;
    el.style.transform = 'translate(-50%, -50%)';
    cursors.push({ el, duration, x: 0, y: 0 });
  });
  if (!cursors.length) return;

  function tick(now) {
    const dt = Math.max(0, Math.min(now - lastTime, 64));
    lastTime = now;
    let moving = false;
    cursors.forEach((c) => {
      if (c.duration === 0) {
        c.x = xPos;
        c.y = yPos;
      } else {
        const k = 1 - Math.exp(-dt / (c.duration * 0.35));
        c.x += (xPos - c.x) * k;
        c.y += (yPos - c.y) * k;
        if (Math.abs(xPos - c.x) > 0.05 || Math.abs(yPos - c.y) > 0.05) moving = true;
        else { c.x = xPos; c.y = yPos; }
      }
      c.el.style.left = c.x + 'px';
      c.el.style.top = c.y + 'px';
    });
    raf = moving ? requestAnimationFrame(tick) : 0;
  }

  document.body.addEventListener('pointermove', (event) => {
    xPos = event.clientX;
    yPos = event.clientY;
    root.classList.toggle('cursor-cell', !!event.target.closest?.('.project'));
    root.classList.toggle('cursor-link', !!event.target.closest?.('a,button'));
    if (!started) {
      started = true;
      cursors.forEach((c) => {
        c.x = xPos;
        c.y = yPos;
        c.el.style.left = xPos + 'px';
        c.el.style.top = yPos + 'px';
      });
      root.classList.add('cursor-visible');
    }
    if (!raf) {
      lastTime = performance.now();
      raf = requestAnimationFrame(tick);
    }
  });

  document.documentElement.addEventListener('mouseleave', () => root.classList.remove('cursor-visible'));
  document.documentElement.addEventListener('mouseenter', () => { if (started) root.classList.add('cursor-visible'); });
})();
