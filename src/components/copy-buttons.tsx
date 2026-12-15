"use client";

import { useEffect } from "react";

/**
 * Clicking a .copy button copies its data-copy text, or the code block
 * next to it, and says "copied" for a moment.
 */
export function CopyButtons() {
	useEffect(() => {
		const timers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
		const onClick = (event: MouseEvent) => {
			const button = (event.target as Element).closest<HTMLButtonElement>(
				"button.copy"
			);
			if (!button) return;
			const text =
				button.dataset.copy ??
				button.parentElement?.querySelector("pre")?.textContent ??
				"";
			navigator.clipboard?.writeText(text.trimEnd()).then(() => {
				button.textContent = "copied";
				clearTimeout(timers.get(button));
				timers.set(
					button,
					setTimeout(() => {
						button.textContent = "copy";
					}, 1500)
				);
			});
		};
		document.addEventListener("click", onClick);
		return () => {
			document.removeEventListener("click", onClick);
			for (const t of timers.values()) clearTimeout(t);
		};
	}, []);
	return null;
}
