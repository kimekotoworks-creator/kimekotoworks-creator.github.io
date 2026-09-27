(() => {
  const storageKey = "kimekoto-language";
  const supportedLanguages = new Set(["ja", "en"]);
  const languageButtons = document.querySelectorAll("[data-language]");
  const localizedElements = document.querySelectorAll("[data-lang]");

  function savedLanguage() {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  function setLanguage(language, remember = true) {
    const selected = supportedLanguages.has(language) ? language : "en";

    document.documentElement.lang = selected;
    localizedElements.forEach((element) => {
      element.hidden = element.dataset.lang !== selected;
    });
    languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === selected));
    });

    if (remember) {
      try {
        localStorage.setItem(storageKey, selected);
      } catch {
        // The language switch still works when storage is unavailable.
      }
    }
  }

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });

  const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
  const preferredLanguage = (supportedLanguages.has(requestedLanguage) && requestedLanguage)
    || savedLanguage()
    || (navigator.language.toLowerCase().startsWith("ja") ? "ja" : "en");
  setLanguage(preferredLanguage, false);
})();
