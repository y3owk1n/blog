"use client";

import { useEffect, useState } from "react";

// Hostname or utm_source fragment, and how to greet it.
const sources: [RegExp, string][] = [
	[/linkedin|lnkd\.in/, "LinkedIn"],
	[/github/, "GitHub"],
	[/news\.ycombinator|hackernews|^hn$/, "Hacker News"],
	[/reddit/, "Reddit"],
	[/^(x|twitter)(\.com)?$|^t\.co$/, "X"],
	[/facebook|^fb$/, "Facebook"],
	[/instagram/, "Instagram"],
	[/threads/, "Threads"],
	[/youtube/, "YouTube"],
];

/** A hello for visitors from a known source, once per visit. */
export function Hello() {
	const [name, setName] = useState<string>();

	useEffect(() => {
		if (sessionStorage.getItem("hello")) return;
		const utm = new URLSearchParams(location.search).get("utm_source");
		let from = utm?.toLowerCase() ?? "";
		if (!from && document.referrer) {
			const host = new URL(document.referrer).hostname;
			if (host !== location.hostname) from = host.replace(/^www\./, "");
		}
		const match = sources.find(([re]) => re.test(from));
		if (!match) return;
		sessionStorage.setItem("hello", "1");
		setName(match[1]);
	}, []);

	if (!name) return null;
	return (
		<p className="hello absolute bottom-full left-0 mb-5 text-mute text-sm print:hidden">
			Hi, {name}. Thanks for clicking through.
		</p>
	);
}
