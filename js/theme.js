/*
 * NewStart NL – Dark mode toggle (plain JavaScript, no libraries)
 *
 * This file is loaded in <head>, so the theme is set BEFORE the
 * page is shown. That prevents a white "flash" in dark mode.
 *
 * - The visitor's choice is saved in localStorage.
 * - With no saved choice, the device setting is used.
 * - Without JavaScript the button stays hidden and the light theme shows.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'newstart-theme';
  const root = document.documentElement; // the <html> element

  // Read the saved theme. Returns 'dark', 'light' or null.
  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'dark' || saved === 'light' ? saved : null;
    } catch (error) {
      // Storage can be blocked (private window, browser settings).
      return null;
    }
  }

  // Save the theme. If saving fails, the theme still works on this page.
  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      // Nothing to do: the choice just won't be remembered.
    }
  }

  // Saved choice first, otherwise the device setting.
  function getStartTheme() {
    const saved = getSavedTheme();
    if (saved) {
      return saved;
    }
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
  }

  // aria-pressed tells screen readers if dark mode is on.
  // The icon shows what a click will do: 🌙 = go dark, ☀️ = go light.
  function updateButton(button, theme) {
    const isDark = theme === 'dark';
    button.setAttribute('aria-pressed', String(isDark));
    const icon = button.querySelector('.theme-toggle-icon');
    if (icon) {
      icon.textContent = isDark ? '☀️' : '🌙';
    }
  }

  // 1. Set the theme right away (before the page is shown).
  applyTheme(getStartTheme());

  // 2. When the HTML is ready, connect the button.
  document.addEventListener('DOMContentLoaded', function () {
    const button = document.querySelector('.theme-toggle');
    if (!button) {
      return; // pages without a button (e.g. the language choice page)
    }

    updateButton(button, root.getAttribute('data-theme'));
    button.hidden = false;

    button.addEventListener('click', function () {
      const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      saveTheme(nextTheme);
      updateButton(button, nextTheme);
    });
  });
})();
