export type Mode = 'light' | 'dark';

const STORAGE_KEY = 'mode';
const THEME_COLOR: Record<Mode, string> = {
  light: '#ffffff',
  dark: '#09090b',
};

function isMode(value: unknown): value is Mode {
  return value === 'light' || value === 'dark';
}

/** Mode saved by the user, or null on a first visit. */
export function getStoredMode(): Mode | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isMode(value) ? value : null;
  } catch {
    return null;
  }
}

export function getSystemMode(): Mode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function getCurrentMode(): Mode {
  return document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light';
}

/** Applies a mode to <html>, native controls and the browser UI colour. */
export function applyMode(mode: Mode): void {
  const root = document.documentElement;
  root.dataset.mode = mode;
  root.style.colorScheme = mode;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', THEME_COLOR[mode]);
}

/** Applies a mode and remembers it as the user's choice. */
export function setMode(mode: Mode): void {
  applyMode(mode);
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Storage can be unavailable (private mode); the mode still applies.
  }
}

export function toggleMode(): void {
  setMode(getCurrentMode() === 'dark' ? 'light' : 'dark');
}
