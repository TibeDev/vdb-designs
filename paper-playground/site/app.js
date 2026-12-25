(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduceMotion = motionQuery.matches;
  if (motionQuery.addEventListener) {
    motionQuery.addEventListener('change', (event) => { reduceMotion = event.matches; });
  }

  /* Toast */
  const toastEl = $('#toast');
  let toastTimer = 0;
  function toast(message, duration = 2800) {
    if (!toastEl) return;
    window.clearTimeout(toastTimer);
    toastEl.textContent = '';
    window.requestAnimationFrame(() => {
      toastEl.textContent = message;
      toastEl.classList.add('is-visible');
    });
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, duration);
  }

  /* Header and mobile menu */
  const header = $('#site-header');
  const menuToggle = $('#menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const syncHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  const menuIsOpen = () => menuToggle && menuToggle.getAttribute('aria-expanded') === 'true';

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => setMenu(!menuIsOpen()));
    $$('a', mobileMenu).forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', (event) => {
      if (menuIsOpen() && !header.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuIsOpen()) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 880 && menuIsOpen()) setMenu(false);
    });
  }

  /* Live board */
  const viewport = $('#viewport');
  const scene = $('#scene');
  const boardApp = $('#board');
  const artboard = $('.artboard', scene);
  const swatches = $$('.swatch');
  const followBar = $('#follow-bar');
  const followLabel = $('#follow-label');
  const followStop = $('#follow-stop');
  const followButtons = $$('[data-follow]');

  let selectedEl = artboard;
  let cam = { tx: 0, ty: 0, s: 1 };
  let following = null;
  let heroInView = true;
  let boardInView = true;

  const heroEl = $('.hero');
  const heroBlob = $('.hs-blob', heroEl);
  const heroSwatches = $$('.hd-sw-btn', heroEl);
  const heroPointer = { x: 0, y: 0 };
  let pickedByUser = false;
  let activeSwatch = -1;

  function setHeroAccent(index, animate = false) {
    const swatch = heroSwatches[index];
    if (!heroEl || !swatch) return;
    const changed = index !== activeSwatch;
    activeSwatch = index;
    heroEl.style.setProperty('--hero-accent', swatch.dataset.accent);
    heroSwatches.forEach((btn, i) => {
      const on = i === index;
      btn.classList.toggle('is-picked', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    if (animate && changed && heroBlob) {
      heroBlob.classList.remove('is-switching');
      void heroBlob.offsetWidth;
      heroBlob.classList.add('is-switching');
    }
  }

  heroSwatches.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      pickedByUser = true;
      setHeroAccent(i, true);
    });
  });
  setHeroAccent(0);

  function updateHeroAccent(elapsed) {
    if (reduceMotion || pickedByUser || !heroEl || heroSwatches.length < 2) return;
    if (heroEl.contains(document.activeElement)) return;
    const idx = Math.floor((elapsed + 1.1) / 3.1) % heroSwatches.length;
    if (idx !== activeSwatch) setHeroAccent(idx, true);
  }

  if (heroEl) {
    heroEl.addEventListener('pointermove', (event) => {
      if (reduceMotion || event.pointerType === 'touch') return;
      const rect = heroEl.getBoundingClientRect();
      heroPointer.x = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
      heroPointer.y = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
    });
    heroEl.addEventListener('pointerleave', () => {
      heroPointer.x = 0;
      heroPointer.y = 0;
    });
  }

  const heroDesigners = [
    { el: $('.hero-designer[data-designer="maya"]'), points: [[0, 0], [40, -38], [76, 2], [32, 54], [-18, 38], [-28, -14]], hold: 1.0, move: 2.5, phase: 0.2, rot: 2.4, depth: 0.8 },
    { el: $('.hero-designer[data-designer="jon"]'), points: [[0, 0], [-38, 16], [-74, 50], [-28, 86], [10, 42], [18, -12]], hold: 1.2, move: 2.6, phase: 1.7, rot: 2.2, depth: 1.2 },
    { el: $('.hero-designer[data-designer="priya"]'), points: [[0, 0], [-50, -22], [-92, -64], [-40, -108], [10, -68], [20, -18]], hold: 0.9, move: 2.2, phase: 0.6, rot: 6, depth: 1.0 }
  ];

  function placeDesigners(elapsed) {
    const scale = window.innerWidth <= 960 ? 0.4 : Math.min(1, window.innerWidth / 1180);
    const parallax = !reduceMotion && window.innerWidth > 960;
    heroDesigners.forEach((designer, i) => {
      if (!designer.el) return;
      const pts = designer.points;
      const seg = designer.hold + designer.move;
      const cycle = seg * pts.length;
      const t = ((elapsed + designer.phase) % cycle + cycle) % cycle;
      const idx = Math.min(pts.length - 1, Math.floor(t / seg));
      const local = t - idx * seg;
      const a = pts[idx];
      const b = pts[(idx + 1) % pts.length];
      let p = 0;
      if (local > designer.hold) {
        const q = (local - designer.hold) / designer.move;
        p = q * q * (3 - 2 * q);
      }
      const px = parallax ? heroPointer.x * 8 * designer.depth : 0;
      const py = parallax ? heroPointer.y * 7 * designer.depth : 0;
      const x = (a[0] + (b[0] - a[0]) * p) * scale + px;
      const y = (a[1] + (b[1] - a[1]) * p) * scale + py;
      const r = Math.sin((elapsed + i * 2.1) * 0.8) * designer.rot;
      designer.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(2)}deg)`;
    });
  }

  const cursorDefs = {
    maya: {
      el: $('.live-cursor[data-cursor="maya"]', scene),
      x: (t) => 0.48 + 0.25 * Math.sin(0.52 * t) + 0.05 * Math.sin(1.1 * t + 0.6),
      y: (t) => 0.28 + 0.17 * Math.cos(0.44 * t) + 0.04 * Math.sin(0.95 * t)
    },
    jon: {
      el: $('.live-cursor[data-cursor="jon"]', scene),
      x: (t) => 0.62 + 0.18 * Math.sin(0.38 * t + 2.2) + 0.04 * Math.cos(0.9 * t),
      y: (t) => 0.56 + 0.17 * Math.cos(0.49 * t + 0.3) + 0.04 * Math.sin(1.05 * t)
    },
    priya: {
      el: $('.live-cursor[data-cursor="priya"]', scene),
      x: (t) => 0.33 + 0.17 * Math.cos(0.42 * t + 0.8) + 0.04 * Math.sin(0.8 * t),
      y: (t) => 0.63 + 0.12 * Math.sin(0.47 * t + 1.5) + 0.03 * Math.cos(0.9 * t)
    }
  };
  const cursorPx = { maya: { x: 0, y: 0 }, jon: { x: 0, y: 0 }, priya: { x: 0, y: 0 } };

  function addHandles(el) {
    if ($('.handles', el)) return;
    const handles = document.createElement('span');
    handles.className = 'handles';
    handles.setAttribute('aria-hidden', 'true');
    handles.append(document.createElement('i'), document.createElement('i'), document.createElement('i'), document.createElement('i'));
    el.appendChild(handles);
  }

  function updateSwatches() {
    const paint = selectedEl ? selectedEl.dataset.paint : null;
    swatches.forEach((swatch) => swatch.setAttribute('aria-pressed', String(swatch.dataset.color === paint)));
  }

  function select(el) {
    selectedEl = el;
    $$('.selectable', scene).forEach((node) => {
      const on = node === el;
      node.classList.toggle('is-selected', on);
      node.setAttribute('aria-pressed', String(on));
    });
    updateSwatches();
  }

  swatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      if (!selectedEl) select(artboard);
      selectedEl.dataset.paint = swatch.dataset.color;
      updateSwatches();
    });
  });

  function startDrag(el, event) {
    const startX = event.clientX;
    const startY = event.clientY;
    const startLeft = el.offsetLeft;
    const startTop = el.offsetTop;
    const scale = cam.s || 1;
    const pointerId = event.pointerId;
    let moved = false;

    const onMove = (moveEvent) => {
      if (moveEvent.pointerId !== pointerId) return;
      const dx = (moveEvent.clientX - startX) / scale;
      const dy = (moveEvent.clientY - startY) / scale;
      if (!moved && Math.hypot(dx, dy) < 3) return;
      if (!moved) {
        moved = true;
        el.classList.add('is-dragging');
      }
      const sceneW = scene.clientWidth;
      const sceneH = scene.clientHeight;
      const x = clamp(startLeft + dx, 0, Math.max(0, sceneW - el.offsetWidth));
      const y = clamp(startTop + dy, 0, Math.max(0, sceneH - el.offsetHeight));
      el.style.left = `${x.toFixed(1)}px`;
      el.style.top = `${y.toFixed(1)}px`;
    };

    const onEnd = (endEvent) => {
      if (endEvent.pointerId !== pointerId) return;
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onEnd);
      el.removeEventListener('pointercancel', onEnd);
      el.removeEventListener('lostpointercapture', onEnd);
      el.classList.remove('is-dragging');
      if (el.hasPointerCapture && el.hasPointerCapture(pointerId)) {
        try { el.releasePointerCapture(pointerId); } catch (err) { /* already released */ }
      }
    };

    if (el.setPointerCapture) {
      try { el.setPointerCapture(pointerId); } catch (err) { /* pointer capture optional */ }
    }
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onEnd);
    el.addEventListener('pointercancel', onEnd);
    el.addEventListener('lostpointercapture', onEnd);
  }

  scene.addEventListener('pointerdown', (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    const target = event.target instanceof Element ? event.target : null;
    const el = target ? target.closest('.selectable') : null;
    if (!el) return;
    select(el);
    if (target && target.closest('.note-text[contenteditable="true"]')) return;
    el.focus({ preventScroll: true });
    if (!el.classList.contains('draggable')) return;
    startDrag(el, event);
  });

  viewport.addEventListener('pointerdown', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (target && target.closest('.selectable, .dock, .follow-bar')) return;
    if (following) {
      stopFollowing();
      return;
    }
    select(null);
  });

  function startEditing(note) {
    const text = $('.note-text', note);
    if (!text) return;
    select(note);
    if (text.getAttribute('contenteditable') === 'true') return;
    text.textContent = text.textContent.trim();
    text.setAttribute('contenteditable', 'true');
    text.setAttribute('role', 'textbox');
    text.setAttribute('aria-label', 'Edit note');
    text.focus({ preventScroll: true });
    const range = document.createRange();
    range.selectNodeContents(text);
    const selection = window.getSelection();
    if (selection) {
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }

  function finishEditing(note) {
    if (!note) return;
    const text = $('.note-text', note);
    if (!text || text.getAttribute('contenteditable') !== 'true') return;
    text.removeAttribute('contenteditable');
    text.removeAttribute('role');
    text.removeAttribute('aria-label');
    const value = text.textContent.replace(/\s+/g, ' ').trim();
    text.textContent = value || 'new idea…';
  }

  scene.addEventListener('dblclick', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const note = target ? target.closest('.note') : null;
    if (!note) return;
    event.preventDefault();
    startEditing(note);
  });

  scene.addEventListener('focusout', (event) => {
    const target = event.target;
    if (target instanceof Element && target.matches('.note-text[contenteditable="true"]')) {
      finishEditing(target.closest('.note'));
    }
  });

  scene.addEventListener('keydown', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!target.classList.contains('selectable')) return;
    if (event.key === 'Enter' && target.classList.contains('note')) {
      event.preventDefault();
      startEditing(target);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      select(target);
    }
  });

  scene.addEventListener('keydown', (event) => {
    const target = event.target;
    if (!(target instanceof Element) || !target.matches('.note-text[contenteditable="true"]')) return;
    if (event.key === 'Enter' || event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      const note = target.closest('.note');
      target.blur();
      if (note) note.focus({ preventScroll: true });
    }
  });

  scene.addEventListener('paste', (event) => {
    const target = event.target instanceof Element ? event.target.closest('.note-text[contenteditable="true"]') : null;
    if (!target) return;
    event.preventDefault();
    const clipboard = event.clipboardData || window.clipboardData;
    const pasted = clipboard ? clipboard.getData('text/plain').replace(/\s+/g, ' ') : '';
    if (document.execCommand) document.execCommand('insertText', false, pasted);
    else target.textContent += pasted;
  });

  const addNoteBtn = $('#add-note');
  const noteColors = ['sun', 'pink', 'sky', 'lime', 'flame'];
  let addedNotes = 0;

  if (addNoteBtn) {
    addNoteBtn.addEventListener('click', () => {
      if (addedNotes >= 6) {
        toast('Six new notes is plenty for one board. Drag or recolor these.');
        return;
      }
      if (following) stopFollowing();
      const index = addedNotes;
      const note = document.createElement('div');
      note.className = 'note selectable draggable is-new';
      note.dataset.paint = noteColors[index % noteColors.length];
      note.style.setProperty('--tilt', index % 2 === 0 ? '-2.5deg' : '2.5deg');
      note.style.width = '29%';
      note.style.left = '0px';
      note.style.top = '0px';
      note.setAttribute('role', 'button');
      note.setAttribute('tabindex', '0');
      note.setAttribute('aria-pressed', 'false');

      const text = document.createElement('span');
      text.className = 'note-text';
      text.textContent = 'new idea…';
      const author = document.createElement('div');
      author.className = 'note-author';
      const dot = document.createElement('i');
      dot.className = 'author-dot';
      author.append(dot, 'You');
      note.append(text, author);
      addHandles(note);
      scene.appendChild(note);

      const sceneW = scene.clientWidth;
      const sceneH = scene.clientHeight;
      const left = clamp(sceneW * 0.42 + (index % 3) * 24, 0, Math.max(0, sceneW - note.offsetWidth));
      const top = clamp(sceneH * 0.34 + (index % 3) * 22, 0, Math.max(0, sceneH - note.offsetHeight));
      note.style.left = `${left.toFixed(1)}px`;
      note.style.top = `${top.toFixed(1)}px`;

      addedNotes += 1;
      select(note);
      startEditing(note);
      window.setTimeout(() => note.classList.remove('is-new'), 500);
    });
  }

  $$('.selectable', scene).forEach(addHandles);
  select(artboard);

  /* Cursor animation, follow camera, poke, share */
  function placeCursors(time) {
    const sceneW = scene.clientWidth;
    const sceneH = scene.clientHeight;
    Object.keys(cursorDefs).forEach((name) => {
      const def = cursorDefs[name];
      const x = clamp(def.x(time), 0.1, 0.8) * sceneW;
      const y = clamp(def.y(time), 0.1, 0.78) * sceneH;
      cursorPx[name].x = x;
      cursorPx[name].y = y;
      if (def.el) def.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
  }

  function frame(now) {
    const dt = Math.min(48, now - lastFrame);
    lastFrame = now;
    const elapsed = reduceMotion ? 0 : (now - cursorStart) / 1000;
    if (heroInView) {
      placeDesigners(elapsed);
      updateHeroAccent(elapsed);
    }
    if (boardInView || following) {
      placeCursors(elapsed);

      let targetTx = 0;
      let targetTy = 0;
      let targetScale = 1;
      if (following) {
        const sceneW = scene.clientWidth;
        const sceneH = scene.clientHeight;
        const scale = 1.16;
        targetTx = scale * (sceneW / 2 - cursorPx[following].x);
        targetTy = scale * (sceneH / 2 - cursorPx[following].y);
        targetScale = scale;
      }
      const ease = reduceMotion ? 1 : 1 - Math.exp(-dt / 130);
      cam.tx += (targetTx - cam.tx) * ease;
      cam.ty += (targetTy - cam.ty) * ease;
      cam.s += (targetScale - cam.s) * ease;
      if (Math.abs(cam.tx - targetTx) < 0.05 && Math.abs(cam.ty - targetTy) < 0.05 && Math.abs(cam.s - targetScale) < 0.0005) {
        cam.tx = targetTx;
        cam.ty = targetTy;
        cam.s = targetScale;
      }
      scene.style.transform = `translate(${cam.tx.toFixed(2)}px, ${cam.ty.toFixed(2)}px) scale(${cam.s.toFixed(4)})`;
    }
    window.requestAnimationFrame(frame);
  }

  function setFollowUI(name) {
    const active = name || null;
    viewport.classList.toggle('is-following', Boolean(active));
    followButtons.forEach((button) => {
      const on = button.dataset.follow === active;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', String(on));
    });
    Object.keys(cursorDefs).forEach((key) => {
      const el = cursorDefs[key].el;
      if (el) el.classList.toggle('is-followed', key === active);
    });
    if (followBar) followBar.hidden = !active;
    if (active && followLabel) {
      const button = followButtons.find((b) => b.dataset.follow === active);
      followLabel.textContent = `Following ${button ? button.dataset.name : active}`;
    }
  }

  function startFollowing(name) {
    if (!cursorDefs[name]) return;
    following = name;
    setFollowUI(name);
  }

  function stopFollowing() {
    if (!following) return;
    following = null;
    setFollowUI(null);
  }

  followButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const name = button.dataset.follow;
      if (following === name) stopFollowing();
      else startFollowing(name);
    });
  });
  if (followStop) {
    followStop.addEventListener('click', () => {
      stopFollowing();
      const last = followButtons[0];
      if (last) last.focus({ preventScroll: true });
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && following) stopFollowing();
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target.classList.contains('hero')) heroInView = entry.isIntersecting;
        else boardInView = entry.isIntersecting;
      });
    }, { rootMargin: '80px 0px' });
    const mpEl = $('.multiplayer');
    if (heroEl) observer.observe(heroEl);
    if (mpEl) observer.observe(mpEl);
  }

  const cursorStart = performance.now();
  let lastFrame = cursorStart;
  placeDesigners(0);
  placeCursors(0);
  window.requestAnimationFrame(frame);

  const tryBoard = $('#try-board');
  if (tryBoard && boardApp) {
    tryBoard.addEventListener('click', () => {
      boardApp.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      boardApp.classList.remove('is-poked');
      void boardApp.offsetWidth;
      boardApp.classList.add('is-poked');
      window.setTimeout(() => boardApp.classList.remove('is-poked'), 700);
    });
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) { /* fall through to legacy copy */ }
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (err) {
      return false;
    }
  }

  const shareBtn = $('#share-board');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const ok = await copyText(window.location.href);
      toast(ok ? 'Board link copied. Bring your people.' : 'Copy failed. Copy the address bar link instead.');
    });
  }

  /* Comment threads */
  const threadList = $('#thread-list');
  const threadForm = $('#thread-form');
  const threadInput = $('#thread-input');
  const threadCount = $('#thread-count');
  const pinButtons = $$('.c-pin');
  const threads = {
    maya: [
      { name: 'Maya', role: 'maya', initial: 'M', time: '10:42', text: 'This button should feel more like us.' },
      { name: 'Jon', role: 'jon', initial: 'J', time: '10:43', text: 'Bigger? Rounder?' },
      { name: 'Maya', role: 'maya', initial: 'M', time: '10:44', text: 'Both. With a little bounce.' }
    ],
    jon: [
      { name: 'Jon', role: 'jon', initial: 'J', time: '10:39', text: 'Can we try the headline on two lines?' },
      { name: 'Priya', role: 'priya', initial: 'P', time: '10:40', text: 'Yes. Way easier to scan.' }
    ]
  };
  const threadOrder = ['maya', 'jon'];
  let activeThread = 'maya';

  function buildMessage(message, animate, delay = 0) {
    const item = document.createElement('li');
    item.className = animate ? 't-msg is-new' : 't-msg';
    if (animate && delay) item.style.animationDelay = `${delay}ms`;

    const avatar = document.createElement('span');
    avatar.className = `t-avatar ${message.role}`;
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = message.initial;

    const meta = document.createElement('div');
    meta.className = 't-meta';
    const name = document.createElement('strong');
    name.textContent = message.name;
    const time = document.createElement('span');
    time.className = 't-time';
    time.textContent = message.time;
    meta.append(name, time);

    const text = document.createElement('p');
    text.className = 't-text';
    text.textContent = message.text;
    item.append(avatar, meta, text);
    return item;
  }

  function setThread(id, animate = true) {
    if (!threads[id] || !threadList) return;
    activeThread = id;
    pinButtons.forEach((pin) => {
      const on = pin.dataset.thread === id;
      pin.classList.toggle('is-active', on);
      pin.setAttribute('aria-pressed', String(on));
    });
    if (threadCount) threadCount.textContent = `Thread ${threadOrder.indexOf(id) + 1} of ${threadOrder.length}`;
    threadList.textContent = '';
    threads[id].forEach((message, index) => {
      threadList.appendChild(buildMessage(message, animate, Math.min(index * 45, 180)));
    });
    threadList.scrollTop = 0;
  }

  pinButtons.forEach((pin) => {
    pin.addEventListener('click', () => setThread(pin.dataset.thread));
  });

  if (threadForm && threadInput && threadList) {
    threadForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = threadInput.value.replace(/\s+/g, ' ').trim();
      if (!value) {
        threadInput.focus();
        return;
      }
      const message = { name: 'You', role: 'you', initial: 'Y', time: 'now', text: value };
      threads[activeThread].push(message);
      threadList.appendChild(buildMessage(message, true));
      threadInput.value = '';
      threadList.scrollTop = threadList.scrollHeight;
      threadInput.focus();
    });
  }
  setThread('maya', false);

  /* Use case tabs */
  const ucTabs = $$('.uc-tab');
  const ucItems = $$('.uc-tab-item');
  const ucPreviews = $$('.uc-preview');
  const ucStage = $('#uc-stage');

  function setUseCase(key, focusTab = false) {
    const activeTab = ucTabs.find((tab) => tab.id === `tab-${key}`);
    if (!activeTab) return;
    ucTabs.forEach(function (tab) {
      const on = tab === activeTab;
      tab.setAttribute('aria-expanded', String(on));
    });
    if (focusTab) activeTab.focus({ preventScroll: true });
    ucItems.forEach((item) => {
      const on = item.dataset.uc === key;
      item.classList.toggle('is-active', on);
      const desc = $('.uc-desc', item);
      if (desc) desc.setAttribute('aria-hidden', String(!on));
    });
    ucPreviews.forEach((preview) => {
      const on = preview.dataset.preview === key;
      preview.classList.toggle('is-active', on);
      preview.setAttribute('aria-hidden', String(!on));
      if (on) preview.removeAttribute('inert');
      else preview.setAttribute('inert', '');
    });
    if (ucStage) ucStage.dataset.active = key;
  }

  ucTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => setUseCase(tab.id.replace('tab-', '')));
    tab.addEventListener('keydown', (event) => {
      let next = null;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % ucTabs.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + ucTabs.length) % ucTabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = ucTabs.length - 1;
      if (next === null) return;
      event.preventDefault();
      const nextTab = ucTabs[next];
      setUseCase(nextTab.id.replace('tab-', ''), true);
    });
  });

  /* Start form */
  const startForm = $('#start-form');
  const startEmail = $('#start-email');
  const ctaField = $('#cta-field');
  const startMsg = $('#start-msg');
  const startSuccess = $('#start-success');
  const startSuccessText = $('#start-success-text');
  const ctaWrap = $('.cta-wrap');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function clearFormError() {
    if (ctaField) ctaField.classList.remove('is-error');
    if (startEmail) startEmail.removeAttribute('aria-invalid');
    if (startMsg) startMsg.textContent = '';
  }

  if (startEmail) {
    startEmail.addEventListener('input', () => {
      if (ctaField && ctaField.classList.contains('is-error')) clearFormError();
    });
  }

  function launchConfetti(originX, originY) {
    if (reduceMotion || !ctaWrap) return;
    const colors = ['#C8F169', '#FF5C35', '#5BB8FF', '#FFA9D2', '#FFCB47', '#F4EFE4'];
    for (let i = 0; i < 18; i += 1) {
      const piece = document.createElement('i');
      piece.className = 'confetti';
      const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.5;
      const distance = 90 + Math.random() * 170;
      const width = 6 + Math.random() * 5;
      piece.style.setProperty('--x', `${originX.toFixed(1)}px`);
      piece.style.setProperty('--y', `${originY.toFixed(1)}px`);
      piece.style.setProperty('--dx', `${(Math.cos(angle) * distance).toFixed(1)}px`);
      piece.style.setProperty('--dy', `${(Math.sin(angle) * distance - 50).toFixed(1)}px`);
      piece.style.setProperty('--rot', `${Math.round(Math.random() * 720 - 360)}deg`);
      piece.style.setProperty('--cc', colors[i % colors.length]);
      piece.style.setProperty('--delay', `${Math.round(Math.random() * 70)}ms`);
      piece.style.width = `${width.toFixed(1)}px`;
      piece.style.height = `${(width * 1.4).toFixed(1)}px`;
      if (i % 3 === 0) piece.style.borderRadius = '50%';
      ctaWrap.appendChild(piece);
      window.setTimeout(() => piece.remove(), 1300);
    }
  }

  if (startForm) {
    startForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = startEmail ? startEmail.value.trim() : '';
      if (!emailPattern.test(value)) {
        if (ctaField) {
          ctaField.classList.remove('is-error');
          void ctaField.offsetWidth;
          ctaField.classList.add('is-error');
        }
        if (startEmail) {
          startEmail.setAttribute('aria-invalid', 'true');
          startEmail.focus();
        }
        if (startMsg) startMsg.textContent = "That email doesn't look right. Try again?";
        return;
      }

      let origin = null;
      const submitBtn = $('button[type="submit"]', startForm);
      if (submitBtn && ctaWrap) {
        const buttonRect = submitBtn.getBoundingClientRect();
        const wrapRect = ctaWrap.getBoundingClientRect();
        origin = {
          x: buttonRect.left + buttonRect.width / 2 - wrapRect.left,
          y: buttonRect.top + buttonRect.height / 2 - wrapRect.top
        };
      }

      clearFormError();
      if (ctaField) ctaField.hidden = true;
      if (startSuccessText) startSuccessText.textContent = `You're in! Check ${value} for your local setup link.`;
      if (startSuccess) {
        startSuccess.hidden = false;
        startSuccess.setAttribute('tabindex', '-1');
        startSuccess.focus({ preventScroll: true });
      }
      if (origin) launchConfetti(origin.x, origin.y);
    });
  }
})();
