/* =========================================================
   Birthday Surprise for Sidra 💗  —  vanilla JavaScript
   ========================================================= */
(() => {
  'use strict';

  /* ---------------- helpers ---------------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rand = (a, b) => Math.random() * (b - a) + a;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PASSWORD = '123456';

  /* =========================================================
     TEDDY BEARS (inline SVG, injected into [data-bear])
     ========================================================= */
  const HEART_PATH = 'M0 12C-30 -10 -22 -32 -8 -28C-2 -26 0 -20 0 -18C0 -20 2 -26 8 -28C22 -32 30 -10 0 12Z';

  const BEAR_BASE = `
    <circle cx="52" cy="48" r="22" fill="#d9a06e"/><circle cx="52" cy="48" r="12" fill="#f7c6d3"/>
    <circle cx="148" cy="48" r="22" fill="#d9a06e"/><circle cx="148" cy="48" r="12" fill="#f7c6d3"/>
    <ellipse cx="68" cy="204" rx="26" ry="15" fill="#d9a06e"/><ellipse cx="132" cy="204" rx="26" ry="15" fill="#d9a06e"/>
    <ellipse cx="68" cy="206" rx="13" ry="8" fill="#f7c6d3"/><ellipse cx="132" cy="206" rx="13" ry="8" fill="#f7c6d3"/>
    <ellipse cx="100" cy="155" rx="56" ry="54" fill="#e4b183"/>
    <ellipse cx="100" cy="160" rx="34" ry="36" fill="#fbe9d4"/>
    <circle cx="100" cy="84" r="50" fill="#ecbd91"/>
    <ellipse cx="100" cy="102" rx="22" ry="16" fill="#fbe9d4"/>
    <ellipse cx="100" cy="94" rx="8" ry="5.5" fill="#6b4a3a"/>
    <path d="M100 99v7M100 106q-7 6-13 1M100 106q7 6 13 1" stroke="#6b4a3a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <circle cx="80" cy="76" r="6" fill="#4a3328"/><circle cx="120" cy="76" r="6" fill="#4a3328"/>
    <circle cx="82" cy="74" r="2" fill="#fff"/><circle cx="122" cy="74" r="2" fill="#fff"/>
    <circle cx="66" cy="96" r="8" fill="#ff9ec4" opacity=".55"/><circle cx="134" cy="96" r="8" fill="#ff9ec4" opacity=".55"/>
    <path d="M100 38L78 26Q70 38 78 50Z" fill="#c9b6ff"/><path d="M100 38L122 26Q130 38 122 50Z" fill="#c9b6ff"/>
    <circle cx="100" cy="38" r="6" fill="#ff9ec4"/>`;

  const BEAR_PARTS = {
    heart: `
      <g fill="#e4b183">
        <ellipse cx="60" cy="142" rx="14" ry="27" transform="rotate(-50 60 142)"/>
        <ellipse cx="140" cy="142" rx="14" ry="27" transform="rotate(50 140 142)"/>
      </g>
      <g transform="translate(100 154) scale(1.15)"><g class="pulse">
        <path d="${HEART_PATH}" fill="#ff7eb3" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="-11" cy="-17" rx="4.5" ry="2.8" fill="#fff" opacity=".75" transform="rotate(-30 -11 -17)"/>
      </g></g>
      <circle cx="81" cy="160" r="10" fill="#ecbd91"/><circle cx="119" cy="160" r="10" fill="#ecbd91"/>`,
    up: `
      <g fill="#e4b183">
        <ellipse cx="40" cy="128" rx="14" ry="27" transform="rotate(-30 40 128)"/>
        <ellipse cx="160" cy="128" rx="14" ry="27" transform="rotate(30 160 128)"/>
      </g>
      <circle cx="27" cy="105" r="11" fill="#ecbd91"/><circle cx="173" cy="105" r="11" fill="#ecbd91"/>`,
    cake: `
      <g fill="#e4b183">
        <ellipse cx="56" cy="156" rx="14" ry="28" transform="rotate(-38 56 156)"/>
        <ellipse cx="144" cy="156" rx="14" ry="28" transform="rotate(38 144 156)"/>
      </g>
      <g transform="translate(100 160) scale(.85)">
        <ellipse cx="0" cy="24" rx="44" ry="8" fill="#fff" stroke="#d9ccff" stroke-width="2.5"/>
        <rect x="-32" y="2" width="64" height="24" rx="7" fill="#ffc2dc"/>
        <rect x="-24" y="-16" width="48" height="20" rx="7" fill="#d9ccff"/>
        <path d="M-32 9q4 9 8 0q4 9 8 0q4 9 8 0q4 9 8 0q4 9 8 0q4 9 8 0q4 9 8 0q4 9 8 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M-24 -5q4 8 8 0q4 8 8 0q4 8 8 0q4 8 8 0q4 8 8 0q4 8 8 0" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="-18" cy="16" r="2.2" fill="#ff8fbd"/><circle cx="-4" cy="18" r="2.2" fill="#9fd0ff"/><circle cx="12" cy="16" r="2.2" fill="#fff"/><circle cx="24" cy="17" r="2.2" fill="#b9a4f5"/>
        <rect x="-2.5" y="-30" width="5" height="14" rx="2" fill="#9fd0ff"/>
        <g class="flame"><ellipse cx="0" cy="-37" rx="4.5" ry="7.5" fill="#ffb84d"/><ellipse cx="0" cy="-35.5" rx="2.4" ry="4.6" fill="#fff3b0"/></g>
      </g>
      <circle cx="73" cy="180" r="10" fill="#ecbd91"/><circle cx="127" cy="180" r="10" fill="#ecbd91"/>`,
    plain: ''
  };

  function bearSVG(kind) {
    const extra = BEAR_PARTS[kind] !== undefined ? BEAR_PARTS[kind] : BEAR_PARTS.plain;
    return `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cute teddy bear">${BEAR_BASE}${extra}</svg>`;
  }
  $$('[data-bear]').forEach((el) => { el.innerHTML = bearSVG(el.dataset.bear); });

  /* =========================================================
     EFFECTS: floaters, bursts, rain, balloons, confetti
     ========================================================= */
  const fx = $('#fx');
  const bgLayer = $('#bgLayer');
  const FLOATERS = ['💗', '💖', '🌸', '⭐', '✨', '🎈', '🧸', '🌷', '🎀', '💕', '🌟', '🦋', '🌼'];

  function spawnFloater(warm) {
    if (document.hidden) return;
    if (bgLayer.childElementCount > (reduceMotion ? 5 : 22)) return;
    const el = document.createElement('span');
    el.className = 'floater';
    el.textContent = pick(FLOATERS);
    const dur = rand(10, 18);
    el.style.cssText =
      `left:${rand(0, 96)}%;font-size:${rand(16, 36)}px;animation-duration:${dur}s;` +
      `--sway:${rand(-50, 50)}px;--rot:${rand(-30, 30)}deg;` +
      (warm ? `animation-delay:-${rand(0, dur * 0.9)}s;` : '');
    el.addEventListener('animationend', () => el.remove());
    bgLayer.appendChild(el);
  }
  for (let i = 0; i < 9; i++) spawnFloater(true);
  setInterval(spawnFloater, 800);

  // burst of emojis from a point (viewport coordinates)
  function burst(emojis, n, x, y, opts = {}) {
    const dist = opts.dist || 120;
    const size = opts.size || [16, 28];
    const dur = opts.dur || [0.8, 1.4];
    if (fx.childElementCount > 180) return;
    for (let i = 0; i < n; i++) {
      const el = document.createElement('span');
      el.className = 'burst';
      el.textContent = pick(emojis);
      const a = rand(0, Math.PI * 2);
      const d = rand(dist * 0.4, dist);
      el.style.cssText =
        `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - dist * 0.3}px;` +
        `--s:${rand(size[0], size[1])}px;--t:${rand(dur[0], dur[1])}s;--rot:${rand(-90, 90)}deg`;
      el.addEventListener('animationend', () => el.remove());
      fx.appendChild(el);
    }
  }

  // emojis falling from the top
  function rain(emojis, count, spread = 1600) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        if (fx.childElementCount > 200) return;
        const el = document.createElement('span');
        el.className = 'faller';
        el.textContent = pick(emojis);
        el.style.cssText =
          `left:${rand(0, 96)}%;font-size:${rand(20, 38)}px;animation-duration:${rand(3.5, 6)}s;` +
          `--sway:${rand(-70, 70)}px;--rot:${rand(-140, 140)}deg`;
        el.addEventListener('animationend', () => el.remove());
        fx.appendChild(el);
      }, rand(0, spread));
    }
  }

  // pastel balloons floating up
  const BALLOON_COLORS = [
    ['#ffc2dc', '#ff8fbd'], ['#cfe6ff', '#8ec9ff'], ['#e3d9ff', '#b9a4f5'],
    ['#ffffff', '#e1d8ff'], ['#ffd9ea', '#ffa8cf']
  ];
  function launchBalloons(n) {
    for (let i = 0; i < n; i++) {
      setTimeout(() => {
        const [c1, c2] = pick(BALLOON_COLORS);
        const b = document.createElement('div');
        b.className = 'balloon';
        b.style.cssText =
          `left:${rand(2, 90)}%;--c1:${c1};--c2:${c2};--sway:${rand(14, 46)}px;animation-duration:${rand(6, 9)}s`;
        b.addEventListener('animationend', () => b.remove());
        fx.appendChild(b);
      }, i * 170);
    }
  }

  // confetti canvas
  const cvs = $('#confetti');
  const ctx = cvs.getContext('2d');
  const CONF_COLORS = ['#ff8fbd', '#ffb3d1', '#b9a4f5', '#c9b6ff', '#8ec9ff', '#9fd0ff', '#ffd36e', '#ffffff'];
  let parts = [];
  let cRaf = 0;

  function sizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cvs.width = Math.floor(window.innerWidth * dpr);
    cvs.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  sizeCanvas();

  function makeParticle(x, y, vx, vy) {
    return {
      x, y, vx, vy,
      w: rand(6, 11), h: rand(8, 15),
      r: rand(0, 6.28), vr: rand(-0.3, 0.3),
      c: pick(CONF_COLORS), life: 0, max: rand(90, 170),
      round: Math.random() < 0.25
    };
  }
  function kickConfetti() { if (!cRaf) cRaf = requestAnimationFrame(tickConfetti); }

  function confetti(x, y, n = 100) {
    if (reduceMotion) n = Math.min(n, 24);
    for (let i = 0; i < n; i++) {
      const a = rand(-Math.PI * 0.95, -Math.PI * 0.05);
      const s = rand(5, 15);
      parts.push(makeParticle(x, y, Math.cos(a) * s, Math.sin(a) * s));
    }
    if (parts.length > 700) parts.splice(0, parts.length - 700);
    kickConfetti();
  }
  function confettiShower(ms) {
    const end = performance.now() + ms;
    const id = setInterval(() => {
      if (performance.now() > end) { clearInterval(id); return; }
      for (let i = 0; i < 5; i++) parts.push(makeParticle(rand(0, window.innerWidth), -10, rand(-1.5, 1.5), rand(1, 4)));
      kickConfetti();
    }, 140);
  }
  function tickConfetti() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.life++;
      p.vy += 0.25; p.vx *= 0.985; p.vy *= 0.99;
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      if (p.life > p.max || p.y > window.innerHeight + 30) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = Math.min(1, (p.max - p.life) / 30);
      ctx.fillStyle = p.c;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, 6.283); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    if (parts.length) cRaf = requestAnimationFrame(tickConfetti);
    else { cRaf = 0; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
  }

  // tiny sparkles wherever she taps
  document.addEventListener('pointerdown', (e) => {
    if (reduceMotion) return;
    if (e.target.closest && e.target.closest('#gameArea')) return;
    burst(['✨', '💖', '⭐'], 5, e.clientX, e.clientY, { dist: 55, size: [12, 20], dur: [0.5, 0.9] });
  });

  /* =========================================================
     CORNER DECORATIONS (every page)
     ========================================================= */
  const CORNER_SETS = [
    ['🌸', '🎈', '🧸', '🌷', '💗', '✨'],
    ['🎀', '🎈', '🌷', '🧸', '⭐', '💖'],
    ['🌷', '🎈', '🧸', '🌸', '✨', '💗'],
    ['🌼', '🎈', '🧸', '🎀', '💖', '⭐'],
    ['🌸', '🎈', '🧸', '🌷', '✨', '💗'],
    ['🌺', '🎈', '🧸', '🌸', '💖', '✨']
  ];
  $$('.page').forEach((page, i) => {
    const s = CORNER_SETS[i % CORNER_SETS.length];
    const c = document.createElement('div');
    c.className = 'corners';
    c.setAttribute('aria-hidden', 'true');
    c.innerHTML =
      `<span class="c tl">${s[0]}</span><span class="c tr">${s[1]}</span>` +
      `<span class="c bl">${s[2]}</span><span class="c br">${s[3]}</span>` +
      `<span class="c ml">${s[4]}</span><span class="c mr">${s[5]}</span>`;
    page.insertBefore(c, page.firstChild);
  });

  /* =========================================================
     PAGE NAVIGATION
     ========================================================= */
  let current = 1;
  const enterHooks = {};
  const leaveHooks = {};

  function goTo(n) {
    if (n === current) return;
    const from = $('#page' + current);
    const to = $('#page' + n);
    if (leaveHooks[current]) leaveHooks[current]();
    from.classList.remove('active');
    from.classList.add('leaving');
    setTimeout(() => from.classList.remove('leaving'), 380);
    to.classList.remove('leaving');
    to.classList.add('active');
    to.scrollTop = 0;
    current = n;
    if (enterHooks[n]) enterHooks[n]();
  }

  /* =========================================================
     PAGE 1 — PASSWORD
     ========================================================= */
  const pwForm = $('#pwForm');
  const pwInput = $('#pwInput');
  const pwBtn = $('#pwBtn');
  const pwError = $('#pwError');
  const WRONG = [
    'Oopsie! That is not the secret password 🙈 Try again, cutie!',
    'Hehe, not quite! 🧸 Peek at the hint below 💗',
    'Wrong password, Sidra! 😜 Think from 1 to 6!',
    'Almost there, bestie! 🥺 Try once more 💕'
  ];

  pwForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = pwInput.value.trim();
    pwError.classList.remove('ok');
    if (val === PASSWORD) {
      pwError.textContent = 'Yayyy! Opening your surprise… 💗';
      pwError.classList.add('show', 'ok');
      pwBtn.disabled = true;
      const r = pwBtn.getBoundingClientRect();
      burst(['💗', '✨', '🌸', '⭐', '💖'], 22, r.left + r.width / 2, r.top, { dist: 160 });
      confetti(window.innerWidth / 2, window.innerHeight * 0.5, 60);
      setTimeout(() => goTo(2), 900);
    } else {
      pwError.textContent = val ? pick(WRONG) : 'Please type the secret password first 🥺';
      pwError.classList.add('show');
      restart($('#page1 .card'), 'shake');
      pwInput.value = '';
      pwInput.focus();
    }
  });
  pwInput.addEventListener('input', () => pwError.classList.remove('show'));

  enterHooks[1] = () => {
    pwInput.value = '';
    pwError.classList.remove('show', 'ok');
    pwBtn.disabled = false;
    if (window.matchMedia('(pointer: fine)').matches) pwInput.focus();
  };

  /* =========================================================
     PAGE 2 — "DO YOU LOVE YOUR BESTIE?"  (NO runs away!)
     ========================================================= */
  const yesBtn = $('#yesBtn');
  const noBtn = $('#noBtn');
  const noMsg = $('#noMsg');
  const NO_MSGS = [
    'Nice try! 😜',
    'Oops, too slow! 🙈',
    'Hehe, the NO button is shy! 🏃‍♀️',
    'You can’t catch me! 💨',
    'Are you sure? Think about your bestie! 🥺',
    'The NO button has left the chat 👋',
    'Wrong button, bestie! 😂',
    'Just press YES, it’s right there! 💗',
    'NO is on vacation 🏝️',
    'Bestie, you love me, admit it! 😘'
  ];
  let noPlaceholder = null;
  let noCount = 0;
  let lastDodge = 0;

  function moveNo(e) {
    const bw = noBtn.offsetWidth;
    const bh = noBtn.offsetHeight;
    const pad = 12;
    const maxX = Math.max(pad, window.innerWidth - bw - pad);
    const maxY = Math.max(pad, window.innerHeight - bh - pad);
    const yes = yesBtn.getBoundingClientRect();
    let px = null, py = null;
    if (e) {
      if (typeof e.clientX === 'number') { px = e.clientX; py = e.clientY; }
      else if (e.touches && e.touches[0]) { px = e.touches[0].clientX; py = e.touches[0].clientY; }
    }
    let best = null;
    for (let i = 0; i < 40; i++) {
      const x = rand(pad, maxX);
      const y = rand(pad, maxY);
      const hitsYes = x < yes.right + 12 && x + bw > yes.left - 12 && y < yes.bottom + 12 && y + bh > yes.top - 12;
      const nearPointer = px !== null && Math.hypot(x + bw / 2 - px, y + bh / 2 - py) < 150;
      if (!best) best = { x, y };
      if (!hitsYes && !nearPointer) { best = { x, y }; break; }
    }
    noBtn.style.left = best.x + 'px';
    noBtn.style.top = best.y + 'px';
  }

  function dodgeNo(e) {
    if (e && e.cancelable) e.preventDefault();
    const now = performance.now();
    if (now - lastDodge < 180) return;
    lastDodge = now;
    noCount++;

    if (!noPlaceholder) {
      const r = noBtn.getBoundingClientRect();
      noPlaceholder = document.createElement('span');
      noPlaceholder.className = 'no-placeholder';
      noPlaceholder.style.width = r.width + 'px';
      noPlaceholder.style.height = r.height + 'px';
      noBtn.parentNode.insertBefore(noPlaceholder, noBtn);
      document.body.appendChild(noBtn);        // leave the glass card so it can roam the whole screen
      noBtn.classList.add('floating');
      noBtn.style.left = r.left + 'px';
      noBtn.style.top = r.top + 'px';
      void noBtn.offsetWidth;
    }
    moveNo(e);

    noMsg.textContent = NO_MSGS[(noCount - 1) % NO_MSGS.length];
    restart(noMsg, 'pop');
    yesBtn.style.transform = `scale(${Math.min(1 + noCount * 0.07, 1.5)})`;
  }

  ['pointerenter', 'pointerdown', 'click', 'focus'].forEach((ev) => noBtn.addEventListener(ev, dodgeNo));
  noBtn.addEventListener('touchstart', dodgeNo, { passive: false });
  window.addEventListener('resize', () => { if (noPlaceholder) moveNo(); });

  function resetNo() {
    if (noPlaceholder) {
      noBtn.classList.remove('floating');
      noBtn.removeAttribute('style');
      noPlaceholder.parentNode.insertBefore(noBtn, noPlaceholder);
      noPlaceholder.remove();
      noPlaceholder = null;
    }
    noCount = 0;
    yesBtn.style.transform = '';
    yesBtn.disabled = false;
    noMsg.textContent = '';
  }

  yesBtn.addEventListener('click', () => {
    const r = yesBtn.getBoundingClientRect();
    yesBtn.disabled = true;
    noMsg.textContent = 'YAYYY! I knew it! 🥰💗';
    restart(noMsg, 'pop');
    burst(['💗', '💖', '✨', '🌸', '🧸'], 24, r.left + r.width / 2, r.top + r.height / 2, { dist: 170 });
    confetti(r.left + r.width / 2, r.top, 70);
    setTimeout(() => goTo(3), 1000);
  });

  enterHooks[2] = resetNo;
  leaveHooks[2] = resetNo;

  /* =========================================================
     PAGE 3 — FRIENDSHIP QUIZ
     ========================================================= */
  const QUIZ = [
    { q: 'What is the BEST thing about your bestie? 🧸',
      a: ['She is always there for me 🤗', 'She makes me laugh until I cry 😂', 'She gives the sweetest advice 💡', 'Everything! She is perfect 💗'] },
    { q: 'What is our perfect hangout? 🍿',
      a: ['Late-night talks and snacks 🍫', 'Shopping and chai ☕', 'Long walks and deep talks 🌙', 'Anywhere, as long as we are together 🥰'] },
    { q: 'If your bestie was a teddy bear, she would be… 🧸',
      a: ['The cuddliest one 🤍', 'The silliest one 🎀', 'The strongest one 💪', 'The sweetest one 🍯'] },
    { q: 'What do besties do best together? ✨',
      a: ['Laugh until our tummies hurt 😂', 'Share all the secrets 🤫', 'Eat ALL the snacks 🍟', 'Absolutely everything! 💞'] },
    { q: 'How long will we stay besties? 💫',
      a: ['100 years 🎂', 'Forever and ever ♾️', 'Until the stars fall 🌟', 'Even after that! 💗'] }
  ];
  const FEEDBACK = [
    'Aww, such a sweet answer! 💕',
    'Perfect choice, bestie! 🥰',
    'Hehe, I knew you would say that! 😍',
    'So cute! My heart is melting 🧸💖',
    'There are no wrong answers with you! ✨'
  ];

  const quizBox = $('#quizBox');
  const quizResult = $('#quizResult');
  const quizBar = $('#quizBar');
  const quizProgress = $('#quizProgress');
  const quizCount = $('#quizCount');
  const quizQuestion = $('#quizQuestion');
  const quizOptions = $('#quizOptions');
  const quizFeedback = $('#quizFeedback');
  const quizNext = $('#quizNext');
  let qi = 0;
  let selected = null;

  function renderQuestion() {
    const item = QUIZ[qi];
    selected = null;
    const pct = ((qi + 1) / QUIZ.length) * 100;
    quizBar.style.width = pct + '%';
    quizProgress.setAttribute('aria-valuenow', String(Math.round(pct)));
    quizCount.textContent = `Question ${qi + 1} of ${QUIZ.length}`;
    quizQuestion.textContent = item.q;
    quizOptions.innerHTML = '';
    item.a.forEach((text, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt';
      b.style.setProperty('--i', i);
      b.setAttribute('aria-pressed', 'false');
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = 'ABCD'[i];
      const label = document.createElement('span');
      label.textContent = text;
      b.append(badge, label);
      b.addEventListener('click', () => selectOption(b, i));
      quizOptions.appendChild(b);
    });
    quizFeedback.textContent = '';
    quizNext.disabled = true;
    quizNext.textContent = qi === QUIZ.length - 1 ? 'See my result 🎉' : 'Next 💗';
  }

  function selectOption(btn, i) {
    selected = i;
    $$('.opt', quizOptions).forEach((o) => { o.classList.remove('selected'); o.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('selected');
    btn.setAttribute('aria-pressed', 'true');
    quizFeedback.textContent = pick(FEEDBACK);
    restart(quizFeedback, 'pop');
    quizNext.disabled = false;
    const r = btn.getBoundingClientRect();
    burst(['💗', '✨'], 5, r.right - 24, r.top + r.height / 2, { dist: 60, size: [14, 22] });
  }

  quizNext.addEventListener('click', () => {
    if (selected === null) return;
    if (qi < QUIZ.length - 1) {
      qi++;
      renderQuestion();
    } else {
      quizBox.hidden = true;
      quizResult.hidden = false;
      confetti(window.innerWidth / 2, window.innerHeight * 0.4, 130);
      rain(['💗', '🧸', '✨', '🌸'], 16, 1500);
    }
  });
  $('#quizContinue').addEventListener('click', () => goTo(4));

  enterHooks[3] = () => {
    qi = 0;
    quizBox.hidden = false;
    quizResult.hidden = true;
    renderQuestion();
  };

  /* =========================================================
     PAGE 4 — CATCH THE HEARTS!
     ========================================================= */
  const gameArea = $('#gameArea');
  const gameBear = $('#gameBear');
  const scoreEl = $('#score');
  const timerEl = $('#timer');
  const timerPill = $('#timerPill');
  const overlay = $('#gameOverlay');
  const overlayTitle = $('#overlayTitle');
  const overlayText = $('#overlayText');
  const startBtn = $('#startBtn');
  const playAgainBtn = $('#playAgainBtn');
  const gameNext = $('#gameNext');

  const GAME_SECONDS = 30;
  const G = {
    running: false, score: 0, best: 0, items: [],
    raf: 0, last: 0, startAt: 0, spawn: 0,
    W: 300, H: 360, bw: 92, bh: 101, bx: 150,
    keys: { left: false, right: false }, hiddenAt: 0
  };

  function measure() {
    G.W = gameArea.clientWidth || G.W;
    G.H = gameArea.clientHeight || G.H;
    G.bw = gameBear.offsetWidth || 92;
    G.bh = gameBear.offsetHeight || 101;
  }
  function setBear(x) {
    G.bx = Math.max(G.bw / 2, Math.min(G.W - G.bw / 2, x));
    gameBear.style.transform = `translate3d(${G.bx - G.bw / 2}px,0,0)`;
  }
  const localX = (e) => e.clientX - gameArea.getBoundingClientRect().left;
  gameArea.addEventListener('pointermove', (e) => { if (G.running) setBear(localX(e)); });
  gameArea.addEventListener('pointerdown', (e) => { if (G.running) setBear(localX(e)); });

  window.addEventListener('keydown', (e) => {
    if (current !== 4) return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { G.keys.left = true; if (G.running) e.preventDefault(); }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { G.keys.right = true; if (G.running) e.preventDefault(); }
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') G.keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') G.keys.right = false;
  });
  window.addEventListener('resize', () => { measure(); setBear(G.bx); sizeCanvas(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) G.hiddenAt = performance.now();
    else if (G.running && G.hiddenAt) { G.startAt += performance.now() - G.hiddenAt; G.last = performance.now(); G.hiddenAt = 0; }
  });

  function clearItems() { G.items.forEach((it) => it.el.remove()); G.items = []; $$('.plus', gameArea).forEach((p) => p.remove()); }

  function spawnItem(elapsed) {
    const gold = Math.random() < 0.12;
    const size = gold ? 34 : 30;
    const el = document.createElement('span');
    el.className = 'fall';
    el.textContent = gold ? '🌟' : pick(['💗', '💖', '💕', '💝']);
    el.style.fontSize = size + 'px';
    const x = rand(4, Math.max(5, G.W - size - 4));
    el.style.transform = `translate3d(${x}px,${-size}px,0)`;
    gameArea.appendChild(el);
    G.items.push({ el, x, y: -size, size, vy: rand(130, 210) + elapsed * 4 + (gold ? 30 : 0), val: gold ? 3 : 1 });
  }

  function caught(it) {
    G.score += it.val;
    scoreEl.textContent = G.score;
    const p = document.createElement('span');
    p.className = 'plus';
    p.textContent = '+' + it.val;
    p.style.left = it.x + 'px';
    p.style.top = Math.max(0, it.y - 10) + 'px';
    p.addEventListener('animationend', () => p.remove());
    gameArea.appendChild(p);
    restart(gameBear, 'catch');
    if (it.val > 1 && !reduceMotion) {
      const r = gameArea.getBoundingClientRect();
      burst(['✨', '⭐'], 6, r.left + it.x + it.size / 2, r.top + it.y, { dist: 60, size: [14, 22] });
    }
    it.el.remove();
  }

  function loop(t) {
    if (!G.running) return;
    const dt = Math.min(0.05, (t - G.last) / 1000);
    G.last = t;
    const elapsed = (t - G.startAt) / 1000;
    const remaining = Math.max(0, GAME_SECONDS - elapsed);
    const shown = Math.ceil(remaining);
    if (timerEl.textContent !== String(shown)) {
      timerEl.textContent = shown;
      timerPill.classList.toggle('warn', shown <= 5);
    }
    if (remaining <= 0) { endGame(); return; }

    if (G.keys.left) setBear(G.bx - 430 * dt);
    if (G.keys.right) setBear(G.bx + 430 * dt);

    G.spawn -= dt;
    if (G.spawn <= 0) {
      spawnItem(elapsed);
      G.spawn = Math.max(0.38, 0.85 - elapsed * 0.015) + rand(0, 0.2);
    }

    const catchTop = G.H - 4 - G.bh + G.bh * 0.4;
    const catchBottom = G.H - 4 - G.bh * 0.22;
    const bl = G.bx - G.bw * 0.46;
    const br = G.bx + G.bw * 0.46;
    for (let i = G.items.length - 1; i >= 0; i--) {
      const it = G.items[i];
      it.y += it.vy * dt;
      it.el.style.transform = `translate3d(${it.x}px,${it.y}px,0)`;
      const cx = it.x + it.size / 2;
      if (it.y + it.size >= catchTop && it.y <= catchBottom && cx >= bl && cx <= br) {
        caught(it);
        G.items.splice(i, 1);
      } else if (it.y > G.H) {
        it.el.remove();
        G.items.splice(i, 1);
      }
    }
    G.raf = requestAnimationFrame(loop);
  }

  function showOverlay(mode) {
    overlay.classList.remove('hide');
    startBtn.hidden = mode !== 'start';
    playAgainBtn.hidden = mode !== 'over';
    gameNext.hidden = mode !== 'over';
  }

  function startGame() {
    measure();
    clearItems();
    G.score = 0;
    G.spawn = 0.2;
    scoreEl.textContent = '0';
    timerEl.textContent = String(GAME_SECONDS);
    timerPill.classList.remove('warn');
    setBear(G.W / 2);
    overlay.classList.add('hide');
    G.running = true;
    G.last = performance.now();
    G.startAt = G.last;
    cancelAnimationFrame(G.raf);
    G.raf = requestAnimationFrame(loop);
  }

  function endGame() {
    G.running = false;
    cancelAnimationFrame(G.raf);
    clearItems();
    timerEl.textContent = '0';
    timerPill.classList.remove('warn');
    if (G.score > G.best) G.best = G.score;
    const note = G.score >= 25 ? 'Heart-catching champion! 👑'
               : G.score >= 15 ? 'Wow, amazing catching! 💖'
               : G.score >= 8  ? 'Super cute catching! 🧸'
               : 'Good try, bestie! 🌸';
    overlayTitle.textContent = 'Time’s up! ⏰';
    overlayText.textContent = `You caught ${G.score} ${G.score === 1 ? 'point' : 'points'}! ${note} (Best: ${G.best})`;
    showOverlay('over');
    const r = gameArea.getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height * 0.4, 90);
  }

  function stopGame() {
    G.running = false;
    cancelAnimationFrame(G.raf);
    clearItems();
    G.keys.left = G.keys.right = false;
  }

  function resetGameUI() {
    stopGame();
    measure();
    setBear(G.W / 2);
    G.score = 0;
    scoreEl.textContent = '0';
    timerEl.textContent = String(GAME_SECONDS);
    timerPill.classList.remove('warn');
    overlayTitle.textContent = 'Ready, Sidra?';
    overlayText.textContent = 'Slide your finger (or move the mouse) to move the teddy and catch the falling hearts. You have 30 seconds!';
    showOverlay('start');
  }

  startBtn.addEventListener('click', startGame);
  playAgainBtn.addEventListener('click', startGame);
  gameNext.addEventListener('click', () => goTo(5));

  enterHooks[4] = () => { requestAnimationFrame(resetGameUI); };
  leaveHooks[4] = stopGame;

  /* =========================================================
     PAGE 5 — LETTER WITH TYPING ANIMATION
     ========================================================= */
  const LETTER_LINES = [
    'My Dearest Sidra! 💗',
    'First of all, I am SO SORRYYYY for wishing you late! 🥺 I know your birthday was on 1st December, and I really wanted to make your day special.',
    'Even though my wish is late, my love and prayers for you are never late. You deserve all the happiness, success, love, and beautiful moments in this world.',
    'Thank you for being such a precious part of my life. May Allah bless you with endless happiness, protect your smile, and make all your dreams come true.',
    'I hope you always keep smiling and never forget how special you are to me.',
    'Once again, HAPPY BELATED BIRTHDAY, SIDRAAAA! 🎂💗',
    'Love you sooooo much, Bestie! 🧸💕'
  ];
  const LETTER = LETTER_LINES.join('\n\n');
  const LCHARS = Array.from(LETTER);

  const page5 = $('#page5');
  const typedEl = $('#typed');
  const restEl = $('#rest');
  const caretEl = $('#caret');
  const skipBtn = $('#skipBtn');
  const letterNext = $('#letterNext');
  let tIdx = 0;
  let tTimer = 0;

  function keepCaretVisible() {
    const r = caretEl.getBoundingClientRect();
    const limit = window.innerHeight - 110;
    if (r.bottom > limit) page5.scrollTop += r.bottom - limit;
  }

  function typeStep() {
    if (tIdx >= LCHARS.length) { finishTyping(); return; }
    const ch = LCHARS[tIdx++];
    typedEl.textContent = LCHARS.slice(0, tIdx).join('');
    restEl.textContent = LCHARS.slice(tIdx).join('');
    keepCaretVisible();
    let delay = rand(13, 28);
    if (ch === '.' || ch === '!' || ch === '?') delay = 230;
    else if (ch === ',') delay = 130;
    else if (ch === '\n') delay = 150;
    tTimer = setTimeout(typeStep, delay);
  }

  function finishTyping() {
    clearTimeout(tTimer);
    tIdx = LCHARS.length;
    typedEl.textContent = LETTER;
    restEl.textContent = '';
    caretEl.classList.add('done');
    skipBtn.hidden = true;
    letterNext.disabled = false;
    const r = letterNext.getBoundingClientRect();
    burst(['💗', '💕', '🌸'], 10, r.left + r.width / 2, r.top, { dist: 110 });
    letterNext.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function startTyping() {
    clearTimeout(tTimer);
    tIdx = 0;
    typedEl.textContent = '';
    restEl.textContent = LETTER;
    caretEl.classList.remove('done');
    skipBtn.hidden = false;
    letterNext.disabled = true;
    tTimer = setTimeout(typeStep, 700);
  }

  skipBtn.addEventListener('click', finishTyping);
  letterNext.addEventListener('click', () => goTo(6));
  enterHooks[5] = startTyping;
  leaveHooks[5] = () => clearTimeout(tTimer);

  /* =========================================================
     PAGE 6 — FINAL SURPRISE
     ========================================================= */
  const giftStage = $('#giftStage');
  const giftWrap = $('#giftWrap');
  const openGift = $('#openGift');
  const reveal = $('#reveal');
  const finalTitle = $('#finalTitle');
  const hugBtn = $('#hugBtn');
  const hugMsg = $('#hugMsg');
  const restartBtn = $('#restartBtn');
  const page6 = $('#page6');
  let giftTimers = [];

  function later(fn, ms) { giftTimers.push(setTimeout(fn, ms)); }

  function resetGift() {
    giftTimers.forEach(clearTimeout);
    giftTimers = [];
    giftStage.hidden = false;
    giftStage.classList.remove('hide', 'opened');
    finalTitle.hidden = false;
    openGift.hidden = false;
    openGift.disabled = false;
    reveal.hidden = true;
    hugMsg.hidden = true;
    restartBtn.hidden = true;
  }

  openGift.addEventListener('click', () => {
    openGift.disabled = true;
    giftStage.classList.add('opened');
    const r = giftWrap.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height * 0.4;
    later(() => {
      confetti(cx, cy, 150);
      burst(['✨', '💗', '⭐', '💖', '🌸'], 28, cx, cy, { dist: 210 });
      launchBalloons(14);
      rain(['💗', '✨', '🌸', '⭐', '💖'], 28, 2600);
      confettiShower(3500);
    }, 350);
    later(() => giftStage.classList.add('hide'), 2300);
    later(() => {
      giftStage.hidden = true;
      openGift.hidden = true;
      finalTitle.hidden = true;
      reveal.hidden = false;
      page6.scrollTop = 0;
      confetti(window.innerWidth / 2, window.innerHeight * 0.35, 110);
      burst(['💗', '✨', '🎂', '🧸'], 16, window.innerWidth / 2, window.innerHeight * 0.3, { dist: 180 });
    }, 2900);
  });

  hugBtn.addEventListener('click', () => {
    hugMsg.hidden = false;
    restartBtn.hidden = false;
    restart(hugMsg, 'pop');
    const bear = $('#reveal .bear');
    restart(bear, 'hug');
    bear.addEventListener('animationend', (e) => { if (e.animationName === 'hugSqueeze') bear.classList.remove('hug'); }, { once: true });
    const r = bear.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    burst(['🤗', '💗', '🧸', '💖', '✨'], 26, cx, cy, { dist: 180 });
    confetti(cx, cy, 100);
    rain(['💗', '💖', '🧸', '🌸'], 20, 1800);
    if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
    hugMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  restartBtn.addEventListener('click', () => goTo(1));

  enterHooks[6] = resetGift;
  leaveHooks[6] = () => { giftTimers.forEach(clearTimeout); giftTimers = []; };

  /* =========================================================
     START
     ========================================================= */
  if (window.matchMedia('(pointer: fine)').matches) pwInput.focus();
})();