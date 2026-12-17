const stage = document.getElementById('stage');
const slides = [...document.querySelectorAll('.slide')];
const nav = document.getElementById('nav');
const bonus = document.getElementById('bonus');
const menuItems = [...document.querySelectorAll('#menu button')];
const TRANSITION_MS = 600;

let current = -1;
let step = 0;
let menuIndex = 0;
let notesWindow = null;
let startedAt = null;
let leaveTimer = null;

const stepsIn = (slide) => Number(slide.dataset.steps || 0);
const clock = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;

function fit() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 720);
  stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
}

function go(index, toStep = 0) {
  index = Math.max(0, Math.min(slides.length - 1, index));
  const slide = slides[index];
  step = Math.max(0, Math.min(stepsIn(slide), toStep));
  slide.dataset.step = step;

  if (index !== current) {
    const direction = index > current ? 'forward' : 'back';
    const previous = slides[current];
    clearTimeout(leaveTimer);
    slides.forEach((s) => s.classList.remove('active', 'leaving', 'forward', 'back'));
    if (previous) {
      previous.classList.add('leaving', direction);
      slide.classList.add(direction);
      leaveTimer = setTimeout(() => previous.classList.remove('leaving', direction), TRANSITION_MS);
    }
    slide.classList.add('active');
    current = index;
    stage.dataset.theme = slide.dataset.theme || 'sky';
    stage.style.setProperty('--travel', index);
    closeBonus();
    if (slide.id === 'questions') selectMenu(0);
    [...nav.children].forEach((b, i) => {
      b.classList.toggle('done', i < index);
      if (i === index) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
  }
  if (startedAt === null && index > 0) startedAt = Date.now();
  history.replaceState(null, '', `#${current + 1}.${step}`);
  renderNotes();
}

function next() {
  if (step < stepsIn(slides[current])) go(current, step + 1);
  else if (current < slides.length - 1) go(current + 1);
}

function back() {
  if (step > 0) go(current, step - 1);
  else if (current > 0) go(current - 1, stepsIn(slides[current - 1]));
}

function selectMenu(i) {
  menuIndex = (i + menuItems.length) % menuItems.length;
  menuItems.forEach((b, n) => b.classList.toggle('selected', n === menuIndex));
}

function chooseMenu() {
  const { goto, action } = menuItems[menuIndex].dataset;
  if (action === 'bonus') bonus.hidden = false;
  else go(slides.findIndex((s) => s.id === goto));
}

function closeBonus() {
  bonus.hidden = true;
}

function openNotes() {
  if (notesWindow && !notesWindow.closed) {
    notesWindow.focus();
    return;
  }
  // about:blank, not a notes.html: file:// pages can't script each other, but a blank child inherits our origin.
  notesWindow = window.open('', 'sfruby-notes', 'width=760,height=620');
  if (!notesWindow) {
    alert('The browser blocked the notes window. Allow pop-ups for this page and press S again.');
    return;
  }
  notesWindow.document.title = 'Speaker notes';
  notesWindow.document.body.innerHTML = `
    <style>
      body { margin: 0; padding: 24px 28px; background: #10141f; color: #f2f5fa; font: 22px/1.5 system-ui, sans-serif; }
      header { display: flex; justify-content: space-between; align-items: baseline; gap: 20px; color: #a9b4c8; font-size: 18px; }
      #time { color: #f7c800; font-size: 40px; font-variant-numeric: tabular-nums; }
      h1 { font-size: 28px; margin: 20px 0 8px; }
      li { margin: 8px 0; }
      footer { margin-top: 28px; padding-top: 16px; border-top: 1px solid #3a4358; color: #a9b4c8; font-size: 18px; }
      button { font: inherit; font-size: 16px; padding: 4px 12px; }
    </style>
    <header><span id="where"></span><span id="time"></span><button id="reset">Reset timer</button></header>
    <h1 id="title"></h1><div id="plan"></div><div id="body"></div><footer id="upcoming"></footer>`;
  notesWindow.document.getElementById('reset').onclick = () => {
    startedAt = Date.now();
    tick();
  };
  notesWindow.document.addEventListener('keydown', onKey);
  renderNotes();
}

function renderNotes() {
  if (!notesWindow || notesWindow.closed) return;
  const $ = (id) => notesWindow.document.getElementById(id);
  const slide = slides[current];
  const seconds = slides.map((s) => Number(s.dataset.seconds || 0));
  const start = seconds.slice(0, current).reduce((a, b) => a + b, 0);
  const steps = stepsIn(slide);
  $('where').textContent = `Slide ${current + 1} of ${slides.length}${steps ? ` · step ${step} of ${steps}` : ''}`;
  $('title').textContent = slide.dataset.title;
  $('plan').textContent = seconds[current]
    ? `About ${seconds[current]} sec. Be done by ${clock(start + seconds[current])}.`
    : 'Open-ended.';
  $('body').innerHTML = slide.querySelector('.notes').innerHTML;
  $('upcoming').textContent = slides[current + 1] ? `Next: ${slides[current + 1].dataset.title}` : 'Last slide';
  tick();
}

function tick() {
  if (!notesWindow || notesWindow.closed) return;
  notesWindow.document.getElementById('time').textContent = clock(startedAt ? (Date.now() - startedAt) / 1000 : 0);
}

function onKey(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  const handled = () => e.preventDefault();

  if (!bonus.hidden) {
    if (['Escape', 'Enter', ' ', 'ArrowLeft'].includes(key)) {
      handled();
      closeBonus();
    }
    return;
  }
  if (slides[current].id === 'questions') {
    if (key === 'ArrowUp' || key === 'ArrowDown') {
      handled();
      return selectMenu(menuIndex + (key === 'ArrowDown' ? 1 : -1));
    }
    if (key === 'Enter' || key === ' ') {
      handled();
      return chooseMenu();
    }
  }
  const actions = {
    ArrowRight: next,
    ArrowDown: next,
    PageDown: next,
    ' ': next,
    ArrowLeft: back,
    ArrowUp: back,
    PageUp: back,
    Home: () => go(0),
    End: () => go(slides.length - 1),
    s: openNotes,
    f: () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()),
  };
  if (actions[key]) {
    handled();
    actions[key]();
  }
}

slides.forEach((slide, i) => {
  const b = document.createElement('button');
  b.title = slide.dataset.title;
  b.setAttribute('aria-label', `Slide ${i + 1}: ${slide.dataset.title}`);
  b.onclick = () => {
    go(i);
    b.blur();
  };
  nav.append(b);
});

menuItems.forEach((b, i) => {
  // Not mouseenter: that also fires when the slide appears under a resting pointer, stealing the keyboard selection.
  b.onmousemove = (e) => {
    if (e.movementX || e.movementY) selectMenu(i);
  };
  b.onclick = () => {
    selectMenu(i);
    b.blur();
    chooseMenu();
  };
});
bonus.onclick = closeBonus;

mountSprites(document);
addEventListener('resize', fit);
addEventListener('keydown', onKey);
setInterval(tick, 500);
fit();
const [startSlide, startStep] = location.hash.slice(1).split('.').map(Number);
go((startSlide || 1) - 1, startStep || 0);
