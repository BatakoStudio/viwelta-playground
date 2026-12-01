(function () {
  'use strict';
  const key = 'viwelta-playground-theme';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const normalize = value => value === 'light' || value === 'dark' ? value : 'system';
  let mode = 'system';
  try { mode = normalize(localStorage.getItem(key)); } catch {}

  function apply() {
    root.dataset.theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
    root.dataset.themeChoice = mode;
    const ja = root.lang === 'ja';
    const label = ja
      ? {system: 'システム設定', light: 'ライトモード', dark: 'ダークモード'}[mode]
      : {system: 'system mode', light: 'light mode', dark: 'dark mode'}[mode];
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.title = label;
      button.setAttribute('aria-label', ja
        ? `表示テーマを切り替える（現在：${label}）`
        : `Switch color theme (currently ${label})`);
    });
  }
  // Runs in the head before the page is painted, avoiding a light-theme flash.
  apply();
  system.addEventListener('change', apply);
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    mode = normalize(event.newValue);
    apply();
  });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => {
        mode = {system: 'light', light: 'dark', dark: 'system'}[mode];
        try { localStorage.setItem(key, mode); } catch {}
        apply();
      });
    });
    apply();
  }, {once: true});
})();
