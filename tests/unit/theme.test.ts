import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getInitialTheme, applyTheme, toggleTheme } from '@/lib/theme';

describe('theme helpers', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  describe('getInitialTheme', () => {
    it('returns stored value when localStorage set', () => {
      localStorage.setItem('theme', 'light');
      expect(getInitialTheme()).toBe('light');
    });

    it('returns dark by default when no storage and no light preference', () => {
      vi.stubGlobal('matchMedia', () => ({ matches: false }));
      expect(getInitialTheme()).toBe('dark');
    });

    it('returns light when prefers-color-scheme: light and no storage', () => {
      vi.stubGlobal('matchMedia', () => ({ matches: true }));
      expect(getInitialTheme()).toBe('light');
    });

    it('ignores malformed storage values', () => {
      localStorage.setItem('theme', 'banana');
      vi.stubGlobal('matchMedia', () => ({ matches: false }));
      expect(getInitialTheme()).toBe('dark');
    });
  });

  describe('applyTheme', () => {
    it('toggles dark class and persists', () => {
      applyTheme('dark');
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(localStorage.getItem('theme')).toBe('dark');

      applyTheme('light');
      expect(document.documentElement.classList.contains('dark')).toBe(false);
      expect(localStorage.getItem('theme')).toBe('light');
    });
  });

  describe('toggleTheme', () => {
    it('flips current state', () => {
      applyTheme('dark');
      expect(toggleTheme()).toBe('light');
      expect(toggleTheme()).toBe('dark');
    });
  });
});
