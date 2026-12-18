// Dil secimi + sayfadaki oynanabilir Blink4.
document.documentElement.classList.add('js');
const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* ozel pencere */ } };
document.querySelectorAll('[data-setlang]').forEach((a) => a.addEventListener('click', () => save('lang', a.dataset.setlang)));

// ---- Yasal sayfalar: iki dil ayni adreste ----
const articles = [...document.querySelectorAll('.legal article')];
if (articles.length) {
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch { /* yok */ }
  const show = (lang) => {
    articles.forEach((a) => { a.hidden = a.lang !== lang; });
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-legal]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.legal === lang)));
  };
  document.querySelectorAll('[data-legal]').forEach((b) => b.addEventListener('click', () => { save('lang', b.dataset.legal); show(b.dataset.legal); }));
  show(saved || (navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en'));
}

// ---- Demo ----
const demo = document.querySelector('.demo');
if (demo) {
  const T = JSON.parse(document.getElementById('demo-text').textContent);
  const ROUNDS = [{ d: 4, ms: 900 }, { d: 5, ms: 950 }, { d: 6, ms: 1050 }, { d: 7, ms: 1100 }];
  const stage = demo.querySelector('.stage');
  const body = demo.querySelector('.body');
  const live = demo.querySelector('[role=status]');
  const pips = [...demo.querySelectorAll('.pips i')];
  const keys = [...demo.querySelectorAll('.keys button')];
  let round = 0, number = '', typed = '', state = 'idle', since = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const set = (...nodes) => body.replaceChildren(...nodes);
  const enable = (on) => keys.forEach((k) => { k.disabled = !on; });
  const drawPips = () => pips.forEach((p, i) => { p.className = i < round ? 'on' : i === round ? 'now' : ''; });
  const button = (text, fn, cls = 'btn') => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; };
  // Ilk hane 0 degil, iki komsu hane ayni degil: oyundaki gibi adil sayi.
  const make = (n) => { let s = ''; while (s.length < n) { const c = String(Math.floor(Math.random() * 10)); if ((s || c !== '0') && c !== s[s.length - 1]) s += c; } return s; };
  const slots = (cls) => {
    const w = el('div', `slots ${cls || ''}`);
    for (let i = 0; i < number.length; i++) w.append(el('span', cls === 'bad' && typed[i] !== number[i] ? 'x' : '', typed[i] || ''));
    return w;
  };

  async function play() {
    if (state === 'busy') return;
    state = 'busy'; typed = ''; enable(false); drawPips();
    number = make(ROUNDS[round].d);
    for (const c of ['3', '2', '1']) { set(el('p', 'say ink', c)); await wait(420); }
    const n = el('p', 'num ink pop', number);
    const bar = el('div', 'timer'); const fill = el('i'); bar.append(fill);
    set(n, bar);
    fill.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: ROUNDS[round].ms, fill: 'forwards' });
    live.textContent = [...number].join(' ');
    await wait(ROUNDS[round].ms);
    live.textContent = T.what;
    set(el('p', 'say ink', T.what), slots());
    state = 'input'; since = performance.now(); enable(true);
  }
  async function press(k) {
    if (state !== 'input') return;
    typed = k === 'del' ? typed.slice(0, -1) : typed + k;
    body.querySelector('.slots').replaceWith(slots());
    if (typed.length < number.length) return;
    state = 'busy'; enable(false);
    const perDigit = (performance.now() - since) / number.length;
    if (typed === number) {
      const word = perDigit < 330 ? T.fast : perDigit < 560 ? T.good : T.ok;
      set(el('p', 'say ink', word), slots('ok')); live.textContent = word;
      round += 1; drawPips();
      await wait(1000);
      state = 'idle';
      if (round < 3) play();
      else if (round === 3) end(T.win, [link(), button(T.more, play, 'btn small dark')]);
      else end(T.legend, [link()]);
    } else {
      set(el('p', 'say ink', T.miss), slots('bad'), el('p', '', `${T.was} ${number}`)); live.textContent = `${T.miss} ${T.was} ${number}`;
      state = 'idle';
      await wait(450);
      const again = button(T.again, play, 'btn small mint'); body.append(again);
    }
  }
  function link() { const a = el('a', 'btn', T.get); a.href = T.url; return a; }
  function end(text, actions) { set(el('p', 'say ink', text), ...actions); live.textContent = text; stage.classList.add('done'); }

  demo.querySelector('[data-start]').addEventListener('click', play);
  demo.querySelector('.keys').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) press(b.dataset.k); });
  addEventListener('keydown', (e) => {
    if (state !== 'input' || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = /^\d$/.test(e.key) ? e.key : e.key === 'Backspace' ? 'del' : null;
    if (!k) return;
    e.preventDefault();
    const b = keys.find((x) => x.dataset.k === k); b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 110);
    press(k);
  });
}
