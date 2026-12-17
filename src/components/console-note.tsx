"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

let said = false;

/** A note for whoever opens the console. */
export function ConsoleNote() {
	useEffect(() => {
		if (said) return;
		said = true;
		console.log(
			`%c ${site.name} %c\n\nReading the source? So do I.\nThis site is open source: ${site.links.source}\nOn the page, press f to jump to any link.`,
			"background:#e9c843;color:#0c1410;font:700 14px ui-monospace,monospace;padding:2px 0",
			"font:12px ui-monospace,monospace"
		);
	}, []);
	return null;
}
