export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before first paint. Uses the saved choice, otherwise the
 * operating system preference, so there is no light flash for dark-mode users.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;
