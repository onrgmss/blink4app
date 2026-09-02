(() => {
  const storageKey = 'blink4_lang';

  function setLang(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.langBtn === lang);
    });
    document.querySelectorAll('[data-lang]').forEach((el) => {
      const show = el.dataset.lang === lang;
      el.hidden = !show;
      el.classList.toggle('active', show);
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
    menuBtn.addEventListener('click', () => {
      mobilePanel.classList.toggle('open');
    });
    mobilePanel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => mobilePanel.classList.remove('open'));
    });
  }

  document.querySelectorAll('[data-lang-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.langTab;
      const group = btn.closest('[data-lang-group]');
      if (!group) return;
      group.querySelectorAll('[data-lang-tab]').forEach((b) => {
        b.classList.toggle('active', b.dataset.langTab === lang);
      });
      group.querySelectorAll('[data-lang-panel]').forEach((panel) => {
        panel.classList.toggle('active', panel.dataset.langPanel === lang);
      });
    });
  });
})();
