"use client";

import { useEffect } from "react";

/** Clicking a heading's # link also copies the link to that section. */
export function HeadingLinks() {
	useEffect(() => {
		const timers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
		const onClick = (event: MouseEvent) => {
			const anchor = (event.target as Element).closest<HTMLAnchorElement>(
				"a.anchor"
			);
			if (!anchor) return;
			const url = `${location.origin}${location.pathname}${anchor.hash}`;
			navigator.clipboard?.writeText(url).then(() => {
				anchor.dataset.copied = "";
				clearTimeout(timers.get(anchor));
				timers.set(
					anchor,
					setTimeout(() => delete anchor.dataset.copied, 1500)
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
