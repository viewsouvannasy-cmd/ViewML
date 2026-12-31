import { create } from "zustand";

export type Theme = "light" | "dark" | "system";
type ResolvedTheme = "light" | "dark";

interface UseTheme {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  changeTheme: (theme: Theme) => void;
}

const media = window.matchMedia("(prefers-color-scheme: dark)");

function getStoredTheme(): Theme {
  const stored = localStorage.getItem("theme");
  return stored === "light" || stored === "dark" ? stored : "system";
}

function resolveTheme(theme: Theme): ResolvedTheme {
  if (theme === "system") {
    return media.matches ? "dark" : "light";
  }

  return theme;
}

function applyToDom(resolved: ResolvedTheme) {
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
}

function addAndRemoveTransition() {
  const root = document.documentElement;
  root.classList.add("theme-transition");
  setTimeout(() => root.classList.remove("theme-transition"), 350);
}

const initialTheme = getStoredTheme();
const initialResolved = resolveTheme(initialTheme);
applyToDom(initialResolved);

const useTheme = create<UseTheme>((set) => ({
  theme: initialTheme,
  resolvedTheme: initialResolved,

  changeTheme: (theme) => {
    localStorage.setItem("theme", theme);
    const resolved = resolveTheme(theme);
    addAndRemoveTransition();
    applyToDom(resolved);
    set({ theme, resolvedTheme: resolved });
  },
}));

export default useTheme;

// event for changing
media.addEventListener("change", () => {
  if (useTheme.getState().theme !== "system") {
    return;
  }
  const resolved = resolveTheme("system");
  addAndRemoveTransition();
  applyToDom(resolved);
  useTheme.setState({ resolvedTheme: resolved });
});
