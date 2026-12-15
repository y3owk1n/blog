"use client";

import { useEffect, useState } from "react";

// Home row keys, as in Neru and Vimium.
const KEYS = "asdfghjkl";

interface Hint {
	label: string;
	el: HTMLElement;
	x: number;
	y: number;
}

/** Labels of one length, so none is the prefix of another. */
function makeLabels(count: number): string[] {
	if (count <= KEYS.length) return KEYS.slice(0, count).split("");
	const labels: string[] = [];
	for (const a of KEYS) for (const b of KEYS) labels.push(a + b);
	return labels.slice(0, count);
}

function isTyping(target: EventTarget | null): boolean {
	return (
		target instanceof HTMLElement &&
		(target.isContentEditable ||
			["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
	);
}

function visibleTargets(): HTMLElement[] {
	const { innerWidth, innerHeight } = window;
	return [
		...document.querySelectorAll<HTMLElement>(
			"a[href]:not([aria-hidden='true']), button"
		),
	].filter((el) => {
		const r = el.getBoundingClientRect();
		return (
			r.width > 0 &&
			r.height > 0 &&
			r.bottom > 0 &&
			r.right > 0 &&
			r.top < innerHeight &&
			r.left < innerWidth
		);
	});
}

/** Press f, then type a label to follow that link. Esc cancels. */
export function LinkHints() {
	const [hints, setHints] = useState<Hint[] | null>(null);
	const [typed, setTyped] = useState("");

	useEffect(() => {
		const close = (): void => {
			setHints(null);
			setTyped("");
		};

		const onKey = (e: KeyboardEvent): void => {
			if (e.metaKey || e.ctrlKey || e.altKey) return;

			if (!hints) {
				if (e.key !== "f" || isTyping(e.target)) return;
				e.preventDefault();
				const targets = visibleTargets();
				const labels = makeLabels(targets.length);
				setHints(
					targets.map((el, i) => {
						const r = el.getBoundingClientRect();
						return {
							label: labels[i] ?? "",
							el,
							x: r.left,
							y: r.top,
						};
					})
				);
				return;
			}

			e.preventDefault();
			const key = e.key.toLowerCase();
			if (!KEYS.includes(key) || key.length !== 1) {
				close();
				return;
			}

			const next = typed + key;
			const matches = hints.filter((h) => h.label.startsWith(next));
			const hit = matches.find((h) => h.label === next);
			if (hit) {
				close();
				hit.el.focus({ preventScroll: true });
				hit.el.click();
			} else if (matches.length === 0) {
				close();
			} else {
				setTyped(next);
			}
		};

		window.addEventListener("keydown", onKey);
		if (hints) {
			window.addEventListener("scroll", close, { passive: true });
			window.addEventListener("resize", close);
			window.addEventListener("pointerdown", close);
		}
		return () => {
			window.removeEventListener("keydown", onKey);
			window.removeEventListener("scroll", close);
			window.removeEventListener("resize", close);
			window.removeEventListener("pointerdown", close);
		};
	}, [hints, typed]);

	if (!hints) return null;

	return (
		<div aria-hidden className="pointer-events-none fixed inset-0 z-50">
			{hints
				.filter((h) => h.label.startsWith(typed))
				.map((h) => (
					<span
						className="hint absolute rounded-[3px] bg-mark px-1 font-mono text-[0.7rem] font-semibold leading-[1.35] text-mark-ink shadow-[0_0_0_1px_var(--mark-ink)]"
						key={h.label}
						style={{
							left: Math.max(2, h.x - 6),
							top: Math.max(2, h.y - 8),
						}}
					>
						<span className="opacity-40">{typed}</span>
						{h.label.slice(typed.length)}
					</span>
				))}
		</div>
	);
}
