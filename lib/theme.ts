export const THEME_STORAGE_KEY = "portfolio-theme";

// Run before first paint so saved and system themes do not flash light.
export const themeScript = `(() => {
  let theme;
  try { theme = localStorage.getItem("${THEME_STORAGE_KEY}"); } catch {}
  const dark = theme === "dark" || (theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
})();`;

let activeReveal: { dark: boolean } | undefined;

/**
 * Switch theme, opening the new one in a circle from `origin` where supported.
 * Returns whether the new theme is dark.
 */
export function toggleTheme(origin: Element) {
  const root = document.documentElement;
  // The class changes a frame or more after a click, so a quick second click
  // has to flip the theme we are heading to, not the one still on the page.
  const dark = !(activeReveal?.dark ?? root.classList.contains("dark"));
  const update = () => {
    root.classList.toggle("dark", dark);
  };

  if (
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    update();
    return dark;
  }

  const { left, top, width, height } = origin.getBoundingClientRect();
  root.style.setProperty("--reveal-x", `${left + width / 2}px`);
  root.style.setProperty("--reveal-y", `${top + height / 2}px`);
  root.classList.add("theme-reveal");

  const reveal = { dark };
  activeReveal = reveal;
  const transition = document.startViewTransition(update);
  // A quick second click skips the first reveal, which rejects `ready`.
  transition.ready.catch(() => {});
  void transition.finished.finally(() => {
    if (activeReveal !== reveal) return;
    activeReveal = undefined;
    root.classList.remove("theme-reveal");
  });
  return dark;
}
