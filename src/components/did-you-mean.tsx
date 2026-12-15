"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Page = { path: string; title: string };

function distance(a: string, b: string): number {
	let row = Array.from({ length: b.length + 1 }, (_, i) => i);
	for (let i = 1; i <= a.length; i++) {
		const next = [i];
		for (let j = 1; j <= b.length; j++) {
			next[j] = Math.min(
				(row[j] ?? 0) + 1,
				(next[j - 1] ?? 0) + 1,
				(row[j - 1] ?? 0) + (a[i - 1] === b[j - 1] ? 0 : 1)
			);
		}
		row = next;
	}
	return row[b.length] ?? 0;
}

const words = (s: string) => new Set(s.split(/[^a-z0-9]+/).filter(Boolean));

/** How far apart two slugs are, from 0 (same) to 1. */
function score(a: string, b: string): number {
	if (a.length >= 8 && b.startsWith(a)) return 0;
	const typo = distance(a, b) / Math.max(a.length, b.length);
	const wa = words(a);
	const wb = words(b);
	const shared = [...wa].filter((w) => wb.has(w)).length;
	const overlap = shared / new Set([...wa, ...wb]).size;
	return Math.min(typo, 1 - overlap);
}

const last = (path: string) =>
	path.toLowerCase().replace(/\/+$/, "").split("/").pop() ?? "";

/** On the 404, the page the visitor most likely meant. */
export function DidYouMean({ pages }: { pages: Page[] }) {
	const [match, setMatch] = useState<Page>();

	useEffect(() => {
		const wanted = last(decodeURIComponent(location.pathname));
		if (!wanted) return;
		let best: Page | undefined;
		let bestScore = 0.4;
		for (const page of pages) {
			const s = score(wanted, last(page.path));
			if (s < bestScore) {
				best = page;
				bestScore = s;
			}
		}
		setMatch(best);
	}, [pages]);

	if (!match) return null;
	return (
		<p className="mt-10 text-[1.15rem]">
			Did you mean{" "}
			<Link className="link font-medium" href={match.path}>
				{match.title}
			</Link>
			?
		</p>
	);
}
