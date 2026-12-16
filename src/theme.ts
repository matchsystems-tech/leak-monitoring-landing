export type ColorSchemePreference = 'light dark' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'color-scheme';

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getStoredScheme(): ColorSchemePreference {
  if (typeof window === 'undefined') return 'light dark';
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    if (val === 'light' || val === 'dark') return val;
  } catch {
    // Ignore storage access errors
  }
  return 'light dark';
}

export function resolveTheme(pref: ColorSchemePreference, system: ResolvedTheme): ResolvedTheme {
  return pref === 'light dark' ? system : pref;
}

export function applyColorScheme(pref: ColorSchemePreference): void {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = pref;
  }
  try {
    if (pref === 'light dark') {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, pref);
    }
  } catch {
    // Ignore storage access errors
  }
}

export function computeNextPreference(currentResolved: ResolvedTheme, system: ResolvedTheme): ColorSchemePreference {
  const target: ResolvedTheme = currentResolved === 'dark' ? 'light' : 'dark';
  return target === system ? 'light dark' : target;
}
