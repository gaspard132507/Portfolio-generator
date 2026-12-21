(() => {
  const storageKey = 'portfolio-generator-language';
  const supportedLanguages = ['en', 'fr'];

  function setLanguage(language) {
    if (!supportedLanguages.includes(language)) return;

    document.documentElement.lang = language;

    document.querySelectorAll('[data-en][data-fr]').forEach((element) => {
      element.textContent = element.dataset[language];
    });

    document.querySelectorAll('[data-en-placeholder][data-fr-placeholder]').forEach((element) => {
      element.placeholder = element.dataset[`${language}Placeholder`];
    });

    document.querySelectorAll('[data-en-aria-label][data-fr-aria-label]').forEach((element) => {
      element.setAttribute('aria-label', element.dataset[`${language}AriaLabel`]);
    });

    document.querySelectorAll('[data-en-title][data-fr-title]').forEach((element) => {
      element.title = element.dataset[`${language}Title`];
    });

    document.querySelectorAll('[data-language]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });

    localStorage.setItem(storageKey, language);
    window.dispatchEvent(new CustomEvent('site-language-change', { detail: { language } }));
  }

  document.querySelectorAll('[data-language]').forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.language));
  });

  const savedLanguage = localStorage.getItem(storageKey);
  setLanguage(supportedLanguages.includes(savedLanguage) ? savedLanguage : 'en');
})();
