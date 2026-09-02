(() => {
  const storageKey = 'blink4_lang';

  function setLang(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.classList.toggle('ring-2', btn.dataset.langBtn === lang);
      btn.classList.toggle('ring-blink-cyan/60', btn.dataset.langBtn === lang);
      btn.classList.toggle('text-blink-cyan', btn.dataset.langBtn === lang);
      btn.classList.toggle('text-white/50', btn.dataset.langBtn !== lang);
    });
    document.querySelectorAll('[data-lang]').forEach((el) => {
      el.hidden = el.dataset.lang !== lang;
    });
    try {
      localStorage.setItem(storageKey, lang);
    } catch (_) {
      /* ignore */
    }
  }

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.langBtn));
  });

  const saved = (() => {
    try {
      return localStorage.getItem(storageKey);
    } catch (_) {
      return null;
    }
  })();
  const browser = (navigator.language || 'en').toLowerCase().startsWith('tr') ? 'tr' : 'en';
  setLang(saved === 'tr' || saved === 'en' ? saved : browser);

  const menuBtn = document.querySelector('[data-menu-btn]');
  const mobilePanel = document.querySelector('[data-mobile-panel]');
  if (menuBtn && mobilePanel) {
    menuBtn.addEventListener('click', () => mobilePanel.classList.toggle('hidden'));
    mobilePanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => mobilePanel.classList.add('hidden'));
    });
  }

  document.querySelectorAll('[data-lang-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.langTab;
      const group = btn.closest('[data-lang-group]');
      if (!group) return;
      group.querySelectorAll('[data-lang-tab]').forEach((b) => {
        const active = b.dataset.langTab === lang;
        b.classList.toggle('bg-blink-cyan/15', active);
        b.classList.toggle('text-blink-cyan', active);
        b.classList.toggle('border-blink-cyan/40', active);
        b.classList.toggle('text-white/50', !active);
        b.classList.toggle('border-white/10', !active);
      });
      group.querySelectorAll('[data-lang-panel]').forEach((panel) => {
        panel.classList.toggle('hidden', panel.dataset.langPanel !== lang);
      });
    });
  });

  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach((el) => io.observe(el));

  const digits = ['4829', '73915', '6284', '95173'];
  const display = document.querySelector('[data-digit-display]');
  if (display) {
    let i = 0;
    setInterval(() => {
      display.style.animation = 'none';
      void display.offsetWidth;
      display.textContent = digits[i % digits.length];
      display.style.animation = '';
      i += 1;
    }, 2800);
  }
})();
