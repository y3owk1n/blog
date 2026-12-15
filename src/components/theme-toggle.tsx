"use client";

import { useEffect, useState } from "react";

const modes = ["system", "light", "dark"] as const;
type Mode = (typeof modes)[number];

function save(mode: Mode) {
	try {
		if (mode === "system") localStorage.removeItem("theme");
		else localStorage.setItem("theme", mode);
	} catch {
		// private mode, the choice lasts for this page only
	}
	const dark =
		mode === "dark" ||
		(mode === "system" &&
			matchMedia("(prefers-color-scheme: dark)").matches);
	document.documentElement.dataset.theme = dark ? "dark" : "light";
}

/** Cycles system, light and dark. Changes are instant. */
export function ThemeToggle() {
	const [mode, setMode] = useState<Mode>("system");

	useEffect(() => {
		try {
			const saved = localStorage.getItem("theme");
			if (saved === "light" || saved === "dark") setMode(saved);
		} catch {
			// no storage, stay on system
		}
	}, []);

	function next() {
		const m = modes[(modes.indexOf(mode) + 1) % modes.length] ?? "system";
		setMode(m);
		save(m);
	}

	return (
		<button className="link cursor-pointer" onClick={next} type="button">
			Theme: {mode}
		</button>
	);
}
