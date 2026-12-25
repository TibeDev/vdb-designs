(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  const SUN_MARK = '<svg class="mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 25.5h24" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M12 25.5a8 8 0 0 1 16 0" fill="currentColor"/><path d="M20 7v3.4M8.8 10.6l2.4 2.4M31.2 10.6l-2.4 2.4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

  const MOTIFS = {
    sun: '<svg viewBox="0 0 140 64" fill="none" aria-hidden="true" focusable="false"><path d="M24 58a46 46 0 0 1 92 0" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><path d="M70 3v9M25 16l6.5 6.5M115 16l-6.5 6.5M4 58h132" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>',
    steam: '<svg viewBox="0 0 140 64" fill="none" aria-hidden="true" focusable="false"><g stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M32 62C54 50 10 40 32 30C54 20 10 10 32 0"/><path d="M70 62C92 50 48 40 70 30C92 20 48 10 70 0"/><path d="M108 62C130 50 86 40 108 30C130 20 86 10 108 0"/></g></svg>',
    awning: '<svg viewBox="0 0 140 56" fill="currentColor" aria-hidden="true" focusable="false"><rect x="8" y="5" width="124" height="17" rx="5"/><g><circle cx="20.4" cy="22" r="12.4"/><circle cx="45.2" cy="22" r="12.4"/><circle cx="70" cy="22" r="12.4"/><circle cx="94.8" cy="22" r="12.4"/><circle cx="119.6" cy="22" r="12.4"/></g><g fill="var(--pack-bg)"><rect x="29" y="5" width="8" height="17"/><rect x="66" y="5" width="8" height="17"/><rect x="103" y="5" width="8" height="17"/></g></svg>',
    moon: '<svg viewBox="0 0 140 64" fill="currentColor" aria-hidden="true" focusable="false"><path d="M78 6a27 27 0 1 0 22 44A22 22 0 0 1 78 6Z"/><path d="M110 10l3 8.2 8.2 3-8.2 3-3 8.2-3-8.2-8.2-3 8.2-3Z"/><path d="M31 12l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2Z"/><circle cx="52" cy="48" r="3.4"/></svg>'
  };

  const BLENDS = {
    'first-light': {
      name: 'First Light',
      packLines: ['First', 'Light'],
      notes: 'Apricot, jasmine, wildflower honey.',
      desc: 'A bright, tea-like cup for early risers. Brew it as filter or press, then take it to the sunny chair by the window.',
      origin: 'Guji Highlands, Ethiopia',
      process: 'Washed heirloom',
      roast: 'Light',
      best: 'Filter, French press, cold brew',
      price: 19,
      motif: MOTIFS.sun,
      vars: {
        '--stage-bg': '#C43B22',
        '--stage-glow': '#AB2F1B',
        '--stage-detail': '#F1C453',
        '--stage-bean-line': '#C43B22',
        '--pack-bg': '#F1C453',
        '--pack-ink': '#24150E',
        '--pack-accent': '#A92F1B'
      }
    },
    'slow-sunday': {
      name: 'Slow Sunday',
      packLines: ['Slow', 'Sunday'],
      notes: 'Cocoa nib, dried cherry, brown sugar.',
      desc: 'Our house blend and the reason the club exists. Round, sweet and made for a second cup. Pull it as espresso or top it with hot milk.',
      origin: 'Huila, Colombia + Cerrado, Brazil',
      process: 'Natural caturra + pulped natural',
      roast: 'Medium',
      best: 'Espresso, milk drinks, moka pot',
      price: 21,
      motif: MOTIFS.steam,
      vars: {
        '--stage-bg': '#F1C453',
        '--stage-glow': '#F8DB84',
        '--stage-detail': '#C43B22',
        '--stage-bean-line': '#F1C453',
        '--pack-bg': '#C43B22',
        '--pack-ink': '#FFF6E6',
        '--pack-accent': '#F1C453'
      }
    },
    'porch-swing': {
      name: 'Porch Swing',
      packLines: ['Porch', 'Swing'],
      notes: 'Hazelnut, orange peel, brown butter.',
      desc: 'Soft, nutty and easy going. The kind of coffee that disappears while you read the paper. Lovely as a long black or a big pot for the table.',
      origin: 'Huehuetenango, Guatemala + Cerrado, Brazil',
      process: 'Washed bourbon + pulped natural',
      roast: 'Medium',
      best: 'Long black, batch brew, French press',
      price: 20,
      motif: MOTIFS.awning,
      vars: {
        '--stage-bg': '#E8B48F',
        '--stage-glow': '#F3CCB2',
        '--stage-detail': '#7F8F57',
        '--stage-bean-line': '#E8B48F',
        '--pack-bg': '#7F8F57',
        '--pack-ink': '#FFF6E6',
        '--pack-accent': '#FFF6E6'
      }
    },
    'night-owl': {
      name: 'Night Owl',
      packLines: ['Night', 'Owl'],
      notes: 'Plum, dark chocolate, cinnamon.',
      desc: 'All the ritual, none of the buzz. A proper after-dinner cup with enough body to stand up to dessert, or breakfast at 9 p.m.',
      origin: 'Huila, Colombia',
      process: 'Sugarcane decaf',
      roast: 'Medium',
      best: 'Espresso, filter, warm milk',
      price: 21,
      motif: MOTIFS.moon,
      vars: {
        '--stage-bg': '#B7C29B',
        '--stage-glow': '#C9D3B0',
        '--stage-detail': '#24150E',
        '--stage-bean-line': '#B7C29B',
        '--pack-bg': '#24150E',
        '--pack-ink': '#F1C453',
        '--pack-accent': '#FFF6E6'
      }
    }
  };

  const BLEND_ORDER = ['first-light', 'slow-sunday', 'porch-swing', 'night-owl'];

  const header = document.getElementById('site-header');
  const menuBtn = document.querySelector('.menu-toggle');
  const menuLabel = document.querySelector('.menu-label');
  const mobileMenu = document.getElementById('mobile-menu');

  const setScrolled = () => header.classList.toggle('scrolled', window.scrollY > 14);
  window.addEventListener('scroll', setScrolled, { passive: true });
  setScrolled();

  const setMenu = (open, restoreFocus = true) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuLabel.textContent = open ? 'Close' : 'Menu';
    mobileMenu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    if (open) {
      const first = mobileMenu.querySelector('a');
      if (first) first.focus();
    } else if (restoreFocus) {
      menuBtn.focus();
    }
  };

  menuBtn.addEventListener('click', () => setMenu(mobileMenu.hidden));
  mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false, false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileMenu.hidden) setMenu(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && !mobileMenu.hidden) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuLabel.textContent = 'Menu';
      mobileMenu.hidden = true;
      document.body.classList.remove('menu-open');
    }
  });

  const tabs = Array.from(document.querySelectorAll('.blend-tab'));
  const view = document.getElementById('blend-view');
  const stage = document.getElementById('stage');
  const packName = document.getElementById('pack-name');
  const packMotif = document.getElementById('pack-motif');
  const detailNotes = document.getElementById('detail-notes');
  const detailDesc = document.getElementById('detail-desc');
  const detailOrigin = document.getElementById('detail-origin');
  const detailProcess = document.getElementById('detail-process');
  const detailRoast = document.getElementById('detail-roast');
  const detailBest = document.getElementById('detail-best');
  const detailPrice = document.getElementById('detail-price');
  let currentBlend = 'slow-sunday';
  let swapTimer = 0;

  const renderBlend = (id, fresh = true) => {
    const blend = BLENDS[id];
    if (!blend) return;
    currentBlend = id;
    stage.dataset.theme = id;
    Object.entries(blend.vars).forEach(([key, value]) => stage.style.setProperty(key, value));

    packName.innerHTML = blend.packLines.map((line) => line.toUpperCase()).join('<br>');
    packMotif.innerHTML = blend.motif;
    detailNotes.textContent = blend.notes;
    detailDesc.textContent = blend.desc;
    detailOrigin.textContent = blend.origin;
    detailProcess.textContent = blend.process;
    detailRoast.textContent = blend.roast;
    detailBest.textContent = blend.best;
    detailPrice.textContent = '$' + blend.price;

    if (fresh && !reduceMotion) {
      [detailNotes, detailDesc].forEach((el) => {
        el.classList.remove('is-fresh');
        void el.offsetWidth;
        el.classList.add('is-fresh');
      });
    }
  };

  const selectBlend = (id, { focusTab = false, animate = true, fresh = true } = {}) => {
    const index = BLEND_ORDER.indexOf(id);
    if (index < 0) return;

    tabs.forEach((tab) => {
      const active = tab.dataset.blend === id;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
    });
    view.setAttribute('aria-labelledby', 'tab-' + id);
    if (focusTab) tabs[index].focus();

    if (!animate) {
      renderBlend(id, fresh);
      return;
    }

    window.clearTimeout(swapTimer);
    view.classList.add('is-swapping');
    swapTimer = window.setTimeout(() => {
      renderBlend(id, fresh);
      view.classList.remove('is-swapping');
    }, reduceMotion ? 0 : 170);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectBlend(tab.dataset.blend));

    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      selectBlend(BLEND_ORDER[nextIndex], { focusTab: true });
    });
  });

  renderBlend('slow-sunday', false);

  if (finePointer && !reduceMotion) {
    let tiltFrame = 0;
    let tiltX = 0;
    let tiltY = 0;
    stage.addEventListener('pointermove', (event) => {
      const rect = stage.getBoundingClientRect();
      tiltX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      tiltY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      if (!tiltFrame) {
        tiltFrame = requestAnimationFrame(() => {
          tiltFrame = 0;
          stage.style.setProperty('--mx', tiltX.toFixed(3));
          stage.style.setProperty('--my', tiltY.toFixed(3));
        });
      }
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.setProperty('--mx', '0');
      stage.style.setProperty('--my', '0');
    });

    const hero = document.querySelector('.hero');
    if (hero) {
      let heroFrame = 0;
      let heroX = 0;
      let heroY = 0;
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        heroX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
        heroY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
        if (!heroFrame) {
          heroFrame = requestAnimationFrame(() => {
            heroFrame = 0;
            hero.style.setProperty('--px', heroX.toFixed(3));
            hero.style.setProperty('--py', heroY.toFixed(3));
          });
        }
      });
      hero.addEventListener('pointerleave', () => {
        hero.style.setProperty('--px', '0');
        hero.style.setProperty('--py', '0');
      });
    }
  }

  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  const timerDisplay = document.getElementById('timer-display');
  const timerState = document.getElementById('timer-state');
  const timerProgress = document.getElementById('timer-progress');
  const timerToggle = document.getElementById('timer-toggle');
  const timerReset = document.getElementById('timer-reset');
  const stepItems = Array.from(document.querySelectorAll('#brew-steps li'));
  const TOTAL_SECONDS = 240;
  const CIRCUMFERENCE = 2 * Math.PI * 104;
  const STEP_STARTS = [0, 45, 90, 135, 220];
  const STEP_STATES = ['Bloom', 'First pour', 'Second pour', 'Drawdown', 'Swirl', 'Time is up'];
  let remaining = TOTAL_SECONDS;
  let timerRunning = false;
  let timerEnd = 0;
  let timerFrame = 0;
  let lastDisplaySeconds = -1;
  let lastStep = -1;

  const formatTime = (seconds) => {
    const whole = Math.max(0, Math.ceil(seconds));
    const mins = Math.floor(whole / 60);
    const secs = whole % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  };

  const currentStep = (elapsed) => {
    if (elapsed >= TOTAL_SECONDS) return 5;
    let step = 0;
    STEP_STARTS.forEach((start, index) => {
      if (elapsed >= start) step = index;
    });
    return step;
  };

  const updateTimer = () => {
    const elapsed = TOTAL_SECONDS - remaining;
    const displaySeconds = Math.ceil(remaining);
    if (displaySeconds !== lastDisplaySeconds) {
      lastDisplaySeconds = displaySeconds;
      timerDisplay.textContent = formatTime(remaining);
    }
    timerProgress.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - Math.max(0, remaining) / TOTAL_SECONDS));

    const step = currentStep(elapsed);
    if (step !== lastStep) {
      lastStep = step;
      stepItems.forEach((item, index) => {
        const active = index === step;
        item.classList.toggle('is-active', active);
        item.classList.toggle('is-done', index < step);
        if (active) item.setAttribute('aria-current', 'step');
        else item.removeAttribute('aria-current');
      });
    }

    if (remaining <= 0) {
      timerState.textContent = 'Done. Sit down.';
    } else if (timerRunning) {
      timerState.textContent = STEP_STATES[step];
    } else if (elapsed <= 0) {
      timerState.textContent = 'Ready when you are';
    } else {
      timerState.textContent = 'Paused';
    }
  };

  const stopTimerLoop = () => {
    if (timerFrame) cancelAnimationFrame(timerFrame);
    timerFrame = 0;
  };

  const finishTimer = () => {
    timerRunning = false;
    remaining = 0;
    stopTimerLoop();
    timerToggle.textContent = 'Start again';
    updateTimer();
  };

  const tickTimer = (now) => {
    if (!timerRunning) return;
    remaining = Math.max(0, (timerEnd - now) / 1000);
    if (remaining <= 0) {
      finishTimer();
      return;
    }
    updateTimer();
    timerFrame = requestAnimationFrame(tickTimer);
  };

  const startTimer = () => {
    if (remaining <= 0) {
      remaining = TOTAL_SECONDS;
      lastStep = -1;
      lastDisplaySeconds = -1;
    }
    timerRunning = true;
    timerEnd = performance.now() + remaining * 1000;
    timerToggle.textContent = 'Pause';
    updateTimer();
    stopTimerLoop();
    timerFrame = requestAnimationFrame(tickTimer);
  };

  const pauseTimer = () => {
    timerRunning = false;
    remaining = Math.max(0, (timerEnd - performance.now()) / 1000);
    stopTimerLoop();
    timerToggle.textContent = remaining <= 0 ? 'Start again' : 'Keep going';
    updateTimer();
  };

  timerToggle.addEventListener('click', () => {
    if (timerRunning) pauseTimer();
    else startTimer();
  });

  timerReset.addEventListener('click', () => {
    timerRunning = false;
    stopTimerLoop();
    remaining = TOTAL_SECONDS;
    lastDisplaySeconds = -1;
    lastStep = -1;
    timerToggle.textContent = 'Start the timer';
    updateTimer();
  });

  updateTimer();

  const STORIES = {
    'second-cup': {
      title: 'The case for a second cup',
      time: '5 min read',
      img: 'assets/img/journal-second-cup.jpg',
      alt: 'A tall stack of pancakes topped with blueberries beside a glass of orange juice on a dark wooden table.',
      paragraphs: [
        'The first cup does a job. It gets you upright, answers the messages and starts the engine. The second cup has no job at all. That is the point of it.',
        'On Sundays we brew a little more than we need, pour it into a warm pot and set it in the middle of the table. Someone will take a top-up. Someone will talk about nothing in particular. The toast goes cold and nobody minds.',
        'You do not need a recipe for this, though our Slow Sunday blend was built for it. It stays round and sweet when it sits in the pot for twenty minutes, so brew it a touch stronger than you think and let it wait.',
        'So make the second cup. Stay at the table. Sunday can spare the time.'
      ]
    },
    'ten-days': {
      title: 'Ten days in the cupboard',
      time: '3 min read',
      img: 'assets/img/journal-rest.jpg',
      alt: 'A cup of espresso, a jar of ground coffee and scattered roasted beans on a dark wooden table.',
      paragraphs: [
        'Freshly roasted coffee is not at its best on day one. It is a little wild, a little gassy, a little too eager. Give it time.',
        'We rest every batch for seven to ten days before it reaches you. During that week the carbon dioxide drifts away, the flavours settle and the crema gets a little calmer. The difference in the cup is not subtle.',
        'Store your bag clipped shut at room temperature, away from the kettle and the window. The fridge is for milk. Ten days in the cupboard will do more for your coffee than any gadget on the counter.'
      ]
    },
    'window': {
      title: 'A table by the window',
      time: '4 min read',
      img: 'assets/img/journal-window.jpg',
      alt: 'A cappuccino in a white cup and saucer on a pale blue table.',
      paragraphs: [
        'We picked 14 Orchard Lane because of the window. It faces east, which means the first light lands on the middle table around eight and stays there until the plates are cleared.',
        'The room is small on purpose. Sixteen seats, a long counter and enough space between tables to read a chapter without leaning into someone else\'s croissant. The radio stays low. The cups are heavy.',
        'Come early, order a filter and sit in the sun. If the middle table is taken, the bench outside is warmer than it looks.'
      ]
    }
  };

  const dialog = document.getElementById('story-dialog');
  const dialogImg = document.getElementById('dialog-img');
  const dialogTime = document.getElementById('dialog-time');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogBody = document.getElementById('dialog-body');
  const dialogContent = document.getElementById('dialog-content');
  const dialogClose = document.getElementById('dialog-close');
  let dialogTrigger = null;

  const openStory = (key, trigger) => {
    const story = STORIES[key];
    if (!story || !dialog) return;
    dialogTrigger = trigger || null;
    dialogImg.src = story.img;
    dialogImg.alt = story.alt;
    dialogTime.textContent = story.time;
    dialogTitle.textContent = story.title;
    dialogBody.replaceChildren(...story.paragraphs.map((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      return p;
    }));
    dialogContent.scrollTop = 0;
    dialog.showModal();
    dialogContent.scrollTop = 0;
    dialogClose.focus();
  };

  document.querySelectorAll('.story-open').forEach((button) => {
    button.addEventListener('click', () => openStory(button.dataset.story, button));
  });

  dialogClose.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialogTrigger) dialogTrigger.focus();
  });

  const clubForm = document.getElementById('club-form');
  const emailInput = document.getElementById('club-email');
  const emailError = document.getElementById('club-email-error');
  const cardBlend = document.getElementById('card-blend');
  const cardMeta = document.getElementById('card-meta');
  const cardPrice = document.getElementById('card-price');
  const chooseBlendBtn = document.getElementById('choose-blend');
  const RHYTHM_LABELS = {
    weekly: 'Every Sunday',
    fortnightly: 'Every other Sunday',
    monthly: 'First Sunday'
  };
  const clubState = { blend: 'slow-sunday', rhythm: 'fortnightly', size: '250' };

  const priceFor = (state) => BLENDS[state.blend].price + (state.size === '500' ? 15 : 0);

  const updateCard = () => {
    const blend = BLENDS[clubState.blend];
    cardBlend.textContent = blend.name;
    cardMeta.textContent = RHYTHM_LABELS[clubState.rhythm] + ' · ' + clubState.size + ' g whole bean';
    cardPrice.textContent = '$' + priceFor(clubState);
  };

  clubForm.addEventListener('change', (event) => {
    const input = event.target;
    if (!input.name || !(input.name in clubState)) return;
    clubState[input.name] = input.value;
    updateCard();
  });

  const showEmailError = (message) => {
    emailError.textContent = message;
    emailError.hidden = false;
    emailInput.setAttribute('aria-invalid', 'true');
  };

  const hideEmailError = () => {
    emailError.hidden = true;
    emailInput.removeAttribute('aria-invalid');
  };

  emailInput.addEventListener('input', () => {
    if (emailInput.getAttribute('aria-invalid') === 'true') hideEmailError();
  });

  chooseBlendBtn.addEventListener('click', () => {
    const id = currentBlend;
    const radio = clubForm.querySelector('input[name="blend"][value="' + id + '"]');
    if (!radio) return;
    radio.checked = true;
    clubState.blend = id;
    updateCard();
    const label = radio.closest('.opt');
    if (label && !reduceMotion) {
      label.classList.remove('is-picked');
      void label.offsetWidth;
      label.classList.add('is-picked');
    }
    radio.focus({ preventScroll: true });
    document.getElementById('club').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  });

  clubForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    const valid = email.length > 0 && emailInput.checkValidity();
    if (!valid) {
      const message = email.length === 0
        ? 'Enter your email address so we can send your first box details.'
        : 'That email address does not look right. Check for a typo and try again.';
      showEmailError(message);
      emailInput.focus();
      return;
    }
    hideEmailError();

    const blend = BLENDS[clubState.blend];
    const success = document.createElement('div');
    success.className = 'club-success';
    success.setAttribute('role', 'status');
    success.setAttribute('tabindex', '-1');

    const mark = document.createElement('div');
    mark.innerHTML = SUN_MARK;
    const heading = document.createElement('h3');
    heading.textContent = 'You\'re in.';
    const copy = document.createElement('p');
    copy.append('Your first box of ');
    const blendStrong = document.createElement('strong');
    blendStrong.textContent = blend.name;
    copy.append(blendStrong, ' is pencilled in for Thursday. We\'ll email ');
    const emailStrong = document.createElement('strong');
    emailStrong.textContent = email;
    copy.append(emailStrong, ' to confirm the details.');

    success.append(mark, heading, copy);
    clubForm.replaceChildren(success);
    success.focus({ preventScroll: true });
  });

  updateCard();
})();
