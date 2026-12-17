import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
export interface Preferences {
  favorites: string[];
  recent: string[];
  completed: string[];
  quizBest: number;
  dark: boolean;
  contrast: boolean;
  fontScale: number;
  spacious: boolean;
  reducedMotion: boolean;
}
const defaults: Preferences = {
  favorites: [],
  recent: [],
  completed: [],
  quizBest: 0,
  dark: false,
  contrast: false,
  fontScale: 1,
  spacious: false,
  reducedMotion: false,
};
export const STORAGE_KEY = "conecta-vermelho-preferences";
export function sanitizePreferences(value: unknown): Preferences {
  const obj = typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
  const list = (key: string) =>
    Array.isArray(obj[key])
      ? (obj[key] as unknown[])
          .filter((v): v is string => typeof v === "string" && v.length <= 128)
          .slice(0, 200)
      : [];
  return {
    ...defaults,
    favorites: list("favorites"),
    recent: list("recent"),
    completed: list("completed"),
    quizBest:
      typeof obj["quizBest"] === "number" && Number.isFinite(obj["quizBest"])
        ? Math.max(0, Math.min(100, obj["quizBest"]))
        : 0,
    dark: obj["dark"] === true,
    contrast: obj["contrast"] === true,
    fontScale:
      typeof obj["fontScale"] === "number" && Number.isFinite(obj["fontScale"])
        ? Math.min(1.4, Math.max(0.9, obj["fontScale"]))
        : 1,
    spacious: obj["spacious"] === true,
    reducedMotion: obj["reducedMotion"] === true,
  };
}
const Context = createContext<{
  preferences: Preferences;
  ready: boolean;
  update: (patch: Partial<Preferences>) => void;
  toggleFavorite: (id: string) => void;
  visit: (id: string) => void;
  clear: () => void;
}>({
  preferences: defaults,
  ready: false,
  update: () => {},
  toggleFavorite: () => {},
  visit: () => {},
  clear: () => {},
});
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState(defaults);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setPreferences(sanitizePreferences(JSON.parse(raw)));
    } catch {
      /* Preferences remain optional. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      /* Content remains accessible when storage is blocked. */
    }
    const el = document.documentElement;
    el.classList.toggle("dark", preferences.dark);
    el.classList.toggle("hc", preferences.contrast);
    el.classList.toggle("spacious", preferences.spacious);
    el.classList.toggle("reduce-motion", preferences.reducedMotion);
    el.style.setProperty("--font-scale", String(preferences.fontScale));
  }, [preferences, ready]);
  const update = (patch: Partial<Preferences>) =>
    setPreferences((p) => sanitizePreferences({ ...p, ...patch }));
  return (
    <Context.Provider
      value={{
        preferences,
        ready,
        update,
        toggleFavorite: (id) =>
          setPreferences((p) => ({
            ...p,
            favorites: p.favorites.includes(id)
              ? p.favorites.filter((f) => f !== id)
              : [...p.favorites, id],
          })),
        visit: (id) =>
          setPreferences((p) => ({
            ...p,
            recent: [id, ...p.recent.filter((v) => v !== id)].slice(0, 12),
          })),
        clear: () => {
          localStorage.removeItem(STORAGE_KEY);
          setPreferences(defaults);
        },
      }}
    >
      {children}
    </Context.Provider>
  );
}
export const usePreferences = () => useContext(Context);
