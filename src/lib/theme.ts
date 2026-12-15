/**
 * Runs in the head before paint, so the page never flashes the wrong
 * theme. A saved choice wins, otherwise the system decides and is
 * followed when it changes.
 */
export const themeScript = `(() => {
	const dark = matchMedia("(prefers-color-scheme: dark)");
	const apply = () => {
		let saved;
		try { saved = localStorage.getItem("theme"); } catch {}
		const theme = saved === "light" || saved === "dark" ? saved : dark.matches ? "dark" : "light";
		document.documentElement.dataset.theme = theme;
	};
	apply();
	dark.addEventListener("change", apply);
})();`;
