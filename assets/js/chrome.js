(() => {
  const APP_STORE = 'https://apps.apple.com/app/id6758837068';
  const CONTACT_EMAIL = 'mail@blink4app.com';

  function link(href, label, key, active, extra = '') {
    const on = active === key;
    const cls = on
      ? `text-blink-cyan ${extra}`.trim()
      : `hover:text-blink-cyan transition ${extra}`.trim();
    return `<a href="${href}" class="${cls}">${label}</a>`;
  }

  function ambient() {
    return `
      <div class="noise"></div>
      <div class="scanline"></div>
      <div class="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div class="mesh-orb absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-blink-cyan/20 blur-[100px]"></div>
        <div class="mesh-orb-2 absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-blink-pink/15 blur-[110px]"></div>
        <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-blink-violet/20 blur-[120px]"></div>
        <div class="absolute inset-0 bg-grid-glow bg-[length:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_75%)]"></div>
      </div>
    `;
  }

  function nav(active) {
    const home = active === 'home';
    const game = home ? '#game' : 'index.html#game';
    const modes = home ? '#modes' : 'index.html#modes';
    const download = home ? '#download' : 'index.html#download';

    return `
      <header class="fixed top-0 inset-x-0 z-[60] border-b border-white/5 bg-blink-bg/70 backdrop-blur-xl">
        <div class="max-w-7xl mx-auto px-5 h-[72px] flex items-center justify-between">
          <a href="index.html" class="flex items-center gap-3 group">
            <div class="relative">
              <div class="absolute inset-0 rounded-xl bg-blink-cyan/30 blur-md group-hover:blur-lg transition"></div>
              <img src="assets/images/icon.png" alt="" class="relative w-10 h-10 rounded-xl ring-1 ring-white/10">
            </div>
            <span class="font-display font-black text-lg tracking-widest bg-gradient-to-r from-blink-cyan via-white to-blink-pink bg-clip-text text-transparent">BLINK4</span>
          </a>
          <nav class="hidden lg:flex items-center gap-8 text-sm font-medium text-white/60">
            ${link(game, 'Gameplay', 'gameplay', active)}
            ${link(modes, 'Modes', 'modes', active)}
            ${link('privacy.html', 'Privacy', 'privacy', active)}
            ${link('terms.html', 'Terms', 'terms', active)}
            <div class="flex rounded-full border border-white/10 overflow-hidden text-xs font-bold">
              <button type="button" data-lang-btn="en" class="px-3 py-1.5 ring-blink-cyan/60 ring-2 text-blink-cyan bg-white/5">EN</button>
              <button type="button" data-lang-btn="tr" class="px-3 py-1.5 text-white/50">TR</button>
            </div>
            <a href="${download}" class="ml-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blink-cyan to-emerald-400 text-black font-bold text-sm shadow-neon hover:scale-105 transition transform">Download</a>
          </nav>
          <button type="button" data-menu-btn class="lg:hidden w-10 h-10 rounded-xl border border-white/10 bg-white/5 text-xl" aria-label="Menu">☰</button>
        </div>
        <div data-mobile-panel class="hidden lg:hidden border-t border-white/5 bg-blink-bg/95 px-5 py-4 space-y-3 text-white/70">
          <a href="${game}" class="block py-2">Gameplay</a>
          <a href="${modes}" class="block py-2">Modes</a>
          <a href="privacy.html" class="block py-2${active === 'privacy' ? ' text-blink-cyan' : ''}">Privacy</a>
          <a href="terms.html" class="block py-2${active === 'terms' ? ' text-blink-cyan' : ''}">Terms</a>
          <a href="${download}" class="block py-2 text-blink-cyan font-semibold">Download</a>
        </div>
      </header>
    `;
  }

  function footer() {
    return `
      <footer class="border-t border-white/5 py-10 px-5">
        <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-white/35">
          <div class="flex items-center gap-3">
            <img src="assets/images/icon.png" alt="" class="w-8 h-8 rounded-lg opacity-80">
            <span class="font-display font-bold text-white/60">BLINK4!</span>
          </div>
          <div class="flex flex-wrap justify-center gap-6">
            <a href="privacy.html" class="hover:text-blink-cyan transition">Privacy</a>
            <a href="terms.html" class="hover:text-blink-cyan transition">Terms</a>
            <a href="mailto:${CONTACT_EMAIL}" class="hover:text-blink-cyan transition">Contact</a>
            <a href="${APP_STORE}" class="hover:text-blink-cyan transition">App Store</a>
          </div>
          <p>© 2026 Onur Gümüş</p>
        </div>
      </footer>
    `;
  }

  window.blink4Chrome = {
    init() {
      const active = document.body.dataset.page || 'home';
      const ambientEl = document.getElementById('chrome-ambient');
      const navEl = document.getElementById('chrome-nav');
      const footerEl = document.getElementById('chrome-footer');
      if (ambientEl) ambientEl.innerHTML = ambient();
      if (navEl) navEl.innerHTML = nav(active);
      if (footerEl) footerEl.innerHTML = footer();
    },
  };
})();
