(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header state */
  const header = $('.site-header');
  if (header) {
    const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* Mobile navigation */
  const menuToggle = $('.menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const body = document.body;

  const setMenu = (open) => {
    body.classList.toggle('menu-open', open);
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
    if (mobileMenu) mobileMenu.setAttribute('aria-hidden', String(!open));
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
    $$('a', mobileMenu).forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && body.classList.contains('menu-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    window.matchMedia('(min-width: 921px)').addEventListener('change', (event) => {
      if (event.matches) setMenu(false);
    });
  }

  /* Reveal on scroll */
  const revealItems = $$('.reveal');
  if (revealItems.length) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
      );
      revealItems.forEach((item) => revealObserver.observe(item));
    }
  }

  /* Tabbed platform stage */
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$('[role="tab"]', root);
    const panels = $$('[role="tabpanel"]', root);
    if (!tabs.length) return;

    const activate = (name, focusTab = false) => {
      tabs.forEach((tab) => {
        const isActive = tab.dataset.tab === name;
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;
        if (isActive && focusTab) tab.focus();
      });
      panels.forEach((panel) => {
        const isActive = panel.dataset.panel === name;
        panel.hidden = !isActive;
        panel.classList.remove('is-entering');
        if (isActive) {
          void panel.offsetWidth;
          panel.classList.add('is-entering');
          window.setTimeout(() => panel.classList.remove('is-entering'), 430);
        }
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab.dataset.tab));
      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        activate(tabs[nextIndex].dataset.tab, true);
      });
    });

    const initial = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
    activate(initial.dataset.tab);
  });

  /* Dashboard chart */
  const chartData = {
    '7d': {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      incoming: [182, 210, 194, 248, 272, 158, 141],
      resolved: [166, 196, 187, 231, 250, 150, 137],
      total: '1,405',
      note: 'incoming conversations this week',
      max: 300,
    },
    '30d': {
      labels: ['Sep 16', 'Sep 20', 'Sep 24', 'Sep 28', 'Oct 2', 'Oct 6', 'Oct 10', 'Oct 13'],
      incoming: [520, 600, 570, 680, 710, 660, 760, 730],
      resolved: [480, 560, 545, 640, 665, 625, 705, 690],
      total: '5,230',
      note: 'incoming conversations in the last 30 days',
      max: 900,
    },
    quarter: {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'],
      incoming: [1180, 1240, 1190, 1320, 1410, 1380, 1490, 1550, 1470, 1610, 1580, 1680],
      resolved: [1120, 1195, 1150, 1270, 1350, 1325, 1420, 1480, 1425, 1535, 1520, 1610],
      total: '17,100',
      note: 'incoming conversations this quarter',
      max: 2000,
    },
  };

  $$('[data-chart-panel]').forEach((panel) => {
    const chartRoot = $('.c-chart', panel);
    const svg = $('.c-chart__svg', panel);
    const tooltip = $('.c-chart__tooltip', panel);
    const noteTotal = $('[data-chart-total]', panel);
    const noteText = $('[data-chart-note]', panel);
    const rangeButtons = $$('[data-range]', panel);
    if (!chartRoot || !svg) return;

    const NS = 'http://www.w3.org/2000/svg';
    const make = (name, attrs = {}) => {
      const el = document.createElementNS(NS, name);
      Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, String(value)));
      return el;
    };
    const formatTick = (value) => (value >= 1000 ? `${Math.round(value / 100) / 10}k` : String(Math.round(value)));
    const formatValue = (value) => value.toLocaleString('en-US');

    let currentKey = '7d';
    let currentGeometry = null;

    const smoothPath = (points) => {
      if (points.length < 2) return '';
      let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
      for (let i = 0; i < points.length - 1; i += 1) {
        const p0 = points[i - 1] || points[i];
        const p1 = points[i];
        const p2 = points[i + 1];
        const p3 = points[i + 2] || p2;
        const c1x = p1.x + (p2.x - p0.x) / 6;
        const c1y = p1.y + (p2.y - p0.y) / 6;
        const c2x = p2.x - (p3.x - p1.x) / 6;
        const c2y = p2.y - (p3.y - p1.y) / 6;
        d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
      }
      return d;
    };

    const renderChart = (key) => {
      currentKey = chartData[key] ? key : '7d';
      const data = chartData[currentKey];
      const width = Math.max(280, Math.round(chartRoot.clientWidth || 600));
      const height = width < 480 ? 188 : 224;
      const margin = { top: 14, right: 12, bottom: 26, left: 36 };
      const plotW = width - margin.left - margin.right;
      const plotH = height - margin.top - margin.bottom;
      const baseY = margin.top + plotH;
      const count = data.labels.length;

      const xFor = (index) => margin.left + (count === 1 ? plotW / 2 : (index / (count - 1)) * plotW);
      const yFor = (value) => margin.top + plotH - (value / data.max) * plotH;

      const incomingPoints = data.incoming.map((value, index) => ({ x: xFor(index), y: yFor(value) }));
      const resolvedPoints = data.resolved.map((value, index) => ({ x: xFor(index), y: yFor(value) }));

      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      svg.setAttribute('width', String(width));
      svg.setAttribute('height', String(height));
      svg.setAttribute('role', 'img');
      svg.setAttribute(
        'aria-label',
        `Conversation volume over ${currentKey === '7d' ? 'seven days' : currentKey === '30d' ? 'thirty days' : 'the quarter'}: ${data.total} incoming conversations.`
      );
      svg.replaceChildren();

      const defs = make('defs');
      const clip = make('clipPath', { id: 'chart-clip' });
      clip.appendChild(make('rect', { x: margin.left, y: margin.top - 2, width: plotW, height: plotH + 4 }));
      defs.appendChild(clip);
      svg.appendChild(defs);

      for (let i = 0; i <= 3; i += 1) {
        const value = (data.max / 3) * i;
        const y = yFor(value);
        svg.appendChild(
          make('line', {
            x1: margin.left,
            x2: width - margin.right,
            y1: y,
            y2: y,
            stroke: 'rgba(244,240,231,0.09)',
            'stroke-width': 1,
            'vector-effect': 'non-scaling-stroke',
          })
        );
        const label = make('text', {
          x: margin.left - 8,
          y: y + 3.5,
          'text-anchor': 'end',
          fill: '#8ea79d',
          'font-family': "'IBM Plex Mono', monospace",
          'font-size': 9.5,
        });
        label.textContent = formatTick(value);
        svg.appendChild(label);
      }

      const every = count > 8 ? 2 : 1;
      data.labels.forEach((text, index) => {
        if (index % every !== 0 && index !== count - 1) return;
        const label = make('text', {
          x: xFor(index),
          y: height - 5,
          'text-anchor': index === 0 ? 'start' : index === count - 1 ? 'end' : 'middle',
          fill: '#8ea79d',
          'font-family': "'IBM Plex Mono', monospace",
          'font-size': 9.5,
        });
        label.textContent = text;
        svg.appendChild(label);
      });

      const area = `${smoothPath(incomingPoints)} L ${incomingPoints[incomingPoints.length - 1].x.toFixed(1)} ${baseY} L ${incomingPoints[0].x.toFixed(1)} ${baseY} Z`;
      svg.appendChild(
        make('path', {
          d: area,
          fill: 'rgba(255,138,108,0.11)',
          'clip-path': 'url(#chart-clip)',
        })
      );

      svg.appendChild(
        make('path', {
          d: smoothPath(resolvedPoints),
          fill: 'none',
          stroke: '#a8d5c3',
          'stroke-width': 1.8,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        })
      );

      svg.appendChild(
        make('path', {
          d: smoothPath(incomingPoints),
          fill: 'none',
          stroke: '#ff8a6c',
          'stroke-width': 2.3,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        })
      );

      incomingPoints.forEach((point) => {
        svg.appendChild(
          make('circle', {
            cx: point.x,
            cy: point.y,
            r: 2.7,
            fill: '#173a31',
            stroke: '#ff8a6c',
            'stroke-width': 1.8,
          })
        );
      });

      const last = incomingPoints[incomingPoints.length - 1];
      svg.appendChild(make('circle', { cx: last.x, cy: last.y, r: 8, fill: 'rgba(255,138,108,0.2)' }));
      svg.appendChild(make('circle', { cx: last.x, cy: last.y, r: 3.6, fill: '#ff8a6c', stroke: '#173a31', 'stroke-width': 2 }));

      const hoverLine = make('line', {
        y1: margin.top,
        y2: baseY,
        stroke: 'rgba(244,240,231,0.3)',
        'stroke-width': 1,
        'stroke-dasharray': '3 3',
        visibility: 'hidden',
      });
      const hoverIncoming = make('circle', { r: 4.2, fill: '#ff8a6c', stroke: '#173a31', 'stroke-width': 2, visibility: 'hidden' });
      const hoverResolved = make('circle', { r: 3.6, fill: '#a8d5c3', stroke: '#173a31', 'stroke-width': 2, visibility: 'hidden' });
      svg.append(hoverLine, hoverIncoming, hoverResolved);

      currentGeometry = {
        width,
        height,
        margin,
        data,
        incomingPoints,
        resolvedPoints,
        hoverLine,
        hoverIncoming,
        hoverResolved,
      };

      if (tooltip) tooltip.classList.remove('is-visible');
      if (noteTotal) noteTotal.textContent = data.total;
      if (noteText) noteText.textContent = data.note;
    };

    const showTooltip = (event) => {
      if (!currentGeometry) return;
      const { width, height, margin, data, incomingPoints, resolvedPoints, hoverLine, hoverIncoming, hoverResolved } = currentGeometry;
      const rect = svg.getBoundingClientRect();
      if (!rect.width) return;
      const xInSvg = ((event.clientX - rect.left) / rect.width) * width;
      let nearest = 0;
      let best = Infinity;
      for (let i = 0; i < incomingPoints.length; i += 1) {
        const distance = Math.abs(incomingPoints[i].x - xInSvg);
        if (distance < best) {
          best = distance;
          nearest = i;
        }
      }
      const pointIn = incomingPoints[nearest];
      const pointRes = resolvedPoints[nearest];

      hoverLine.setAttribute('x1', pointIn.x);
      hoverLine.setAttribute('x2', pointIn.x);
      hoverLine.setAttribute('visibility', 'visible');
      hoverIncoming.setAttribute('cx', pointIn.x);
      hoverIncoming.setAttribute('cy', pointIn.y);
      hoverIncoming.setAttribute('visibility', 'visible');
      hoverResolved.setAttribute('cx', pointRes.x);
      hoverResolved.setAttribute('cy', pointRes.y);
      hoverResolved.setAttribute('visibility', 'visible');

      if (!tooltip) return;
      tooltip.replaceChildren();
      const title = document.createElement('strong');
      title.textContent = data.labels[nearest];
      const incoming = document.createElement('span');
      incoming.textContent = `Incoming ${formatValue(data.incoming[nearest])}`;
      const resolved = document.createElement('span');
      resolved.textContent = `Resolved ${formatValue(data.resolved[nearest])}`;
      tooltip.append(title, incoming, resolved);

      const px = (pointIn.x / width) * rect.width;
      const half = Math.min(72, tooltip.offsetWidth / 2 + 4);
      const clampedX = Math.min(rect.width - half, Math.max(half, px));
      const py = (Math.min(pointIn.y, pointRes.y) / height) * rect.height - 56;
      tooltip.style.left = `${clampedX}px`;
      tooltip.style.top = `${Math.max(2, py)}px`;
      tooltip.classList.add('is-visible');
    };

    const hideTooltip = () => {
      if (!currentGeometry) return;
      const { hoverLine, hoverIncoming, hoverResolved } = currentGeometry;
      hoverLine.setAttribute('visibility', 'hidden');
      hoverIncoming.setAttribute('visibility', 'hidden');
      hoverResolved.setAttribute('visibility', 'hidden');
      if (tooltip) tooltip.classList.remove('is-visible');
    };

    svg.addEventListener('pointermove', showTooltip);
    svg.addEventListener('pointerdown', showTooltip);
    svg.addEventListener('pointerleave', hideTooltip);
    svg.addEventListener('pointercancel', hideTooltip);

    rangeButtons.forEach((button) => {
      button.addEventListener('click', () => {
        rangeButtons.forEach((item) => {
          const isActive = item === button;
          item.classList.toggle('is-active', isActive);
          item.setAttribute('aria-pressed', String(isActive));
        });
        renderChart(button.dataset.range);
      });
    });

    renderChart(currentKey);

    if ('ResizeObserver' in window) {
      let frame = null;
      const observer = new ResizeObserver(() => {
        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => renderChart(currentKey));
      });
      observer.observe(chartRoot);
    } else {
      window.addEventListener('resize', () => renderChart(currentKey));
    }
  });

  /* Billing toggle */
  const billingToggle = $('[data-billing-toggle]');
  if (billingToggle) {
    const buttons = $$('[data-billing]', billingToggle);
    const amounts = $$('[data-monthly]');
    const notes = $$('[data-billing-note]');

    const setBilling = (mode) => {
      buttons.forEach((button) => {
        const isActive = button.dataset.billing === mode;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
      });
      amounts.forEach((amount) => {
        amount.textContent = amount.dataset[mode];
      });
      notes.forEach((note) => {
        note.textContent = mode === 'annual' ? 'Billed annually' : 'Billed monthly';
      });
    };

    buttons.forEach((button) => button.addEventListener('click', () => setBilling(button.dataset.billing)));
  }

  /* Feature index scrollspy */
  const indexLinks = $$('.feature-index a');
  if (indexLinks.length && 'IntersectionObserver' in window) {
    const sections = indexLinks
      .map((link) => {
        const target = link.getAttribute('href');
        return target && target.startsWith('#') ? document.querySelector(target) : null;
      })
      .filter(Boolean);

    const setCurrent = (id) => {
      indexLinks.forEach((link) => link.classList.toggle('is-current', link.getAttribute('href') === `#${id}`));
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: '-28% 0px -64% 0px', threshold: 0 }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* Contact form */
  const contactForm = $('[data-contact-form]');
  if (contactForm) {
    const successPanel = $('[data-form-success]');
    const statusEl = $('[data-form-status]', contactForm);
    const submitButton = $('button[type="submit"]', contactForm);
    const params = new URLSearchParams(window.location.search);
    const plan = params.get('plan');
    const planNames = { starter: 'Starter', growth: 'Growth', scale: 'Scale' };
    const contextEl = $('[data-form-context]');

    if (plan && planNames[plan] && contactForm.elements.interest) {
      contactForm.elements.interest.value = 'pricing';
      if (contextEl) {
        contextEl.textContent = `You're asking about the ${planNames[plan]} plan. We'll include pricing and rollout details in our reply.`;
        contextEl.hidden = false;
      }
    }

    const validators = {
      name: (value) => (value.trim().length >= 2 ? '' : 'Please enter your full name.'),
      email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? '' : 'Enter a valid work email address.'),
      company: (value) => (value.trim().length >= 2 ? '' : 'Please enter your company name.'),
      teamSize: (value) => (value ? '' : 'Select your team size.'),
      interest: (value) => (value ? '' : 'Choose what you would like to talk about.'),
      message: (value) => (value.trim().length >= 10 ? '' : 'Tell us a little more (at least 10 characters).'),
    };

    const setError = (name, message) => {
      const input = contactForm.elements[name];
      const errorEl = $(`#${name}-error`, contactForm);
      const field = input ? input.closest('.field') : null;
      if (!input || !errorEl || !field) return;
      errorEl.textContent = message;
      field.classList.toggle('is-invalid', Boolean(message));
      input.setAttribute('aria-invalid', String(Boolean(message)));
    };

    const validateField = (name) => {
      const input = contactForm.elements[name];
      if (!input || !validators[name]) return true;
      const message = validators[name](input.value);
      setError(name, message);
      return !message;
    };

    Object.keys(validators).forEach((name) => {
      const input = contactForm.elements[name];
      if (!input) return;
      input.addEventListener('blur', () => validateField(name));
      const revalidate = () => {
        if (input.closest('.field').classList.contains('is-invalid')) validateField(name);
      };
      input.addEventListener('input', revalidate);
      input.addEventListener('change', revalidate);
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalid = null;
      let isValid = true;

      Object.keys(validators).forEach((name) => {
        const ok = validateField(name);
        if (!ok) {
          isValid = false;
          if (!firstInvalid) firstInvalid = contactForm.elements[name];
        }
      });

      if (!isValid) {
        if (statusEl) {
          statusEl.textContent = 'Check the highlighted fields and try again.';
          statusEl.classList.add('is-error');
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (statusEl) {
        statusEl.textContent = '';
        statusEl.classList.remove('is-error');
      }

      const originalLabel = submitButton ? submitButton.textContent : '';
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
      }

      window.setTimeout(() => {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = originalLabel;
        }
        const firstName = contactForm.elements.name.value.trim().split(/\s+/)[0];
        if (successPanel) {
          const nameEl = $('[data-success-name]', successPanel);
          if (nameEl) nameEl.textContent = firstName;
          contactForm.hidden = true;
          successPanel.classList.add('is-visible');
          successPanel.focus({ preventScroll: true });
          successPanel.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
        }
      }, 650);
    });

    const resetButton = successPanel ? $('[data-form-reset]', successPanel) : null;
    if (resetButton && successPanel) {
      resetButton.addEventListener('click', () => {
        contactForm.reset();
        Object.keys(validators).forEach((name) => setError(name, ''));
        if (statusEl) {
          statusEl.textContent = '';
          statusEl.classList.remove('is-error');
        }
        if (contextEl) contextEl.hidden = true;
        successPanel.classList.remove('is-visible');
        contactForm.hidden = false;
        if (contactForm.elements.name) contactForm.elements.name.focus();
      });
    }
  }
})();
