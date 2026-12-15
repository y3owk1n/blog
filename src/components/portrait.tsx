"use client";

import Image from "next/image";
import { useRef } from "react";

const zoom = 2.5;

/**
 * The photo as halftone dots, in ink for light mode and in light for dark.
 * With a mouse, a loupe follows the pointer and magnifies the dots, like
 * checking a print proof.
 */
export function Portrait() {
	const loupe = useRef<HTMLDivElement>(null);
	const img = "h-full w-auto";

	function move(e: React.PointerEvent<HTMLDivElement>) {
		const el = loupe.current;
		if (!el || e.pointerType !== "mouse") return;
		const box = e.currentTarget.getBoundingClientRect();
		const r = el.offsetWidth / 2;
		const x = e.clientX - box.left;
		const y = e.clientY - box.top;
		el.style.translate = `${x - r}px ${y - r}px`;
		el.style.backgroundSize = `${box.width * zoom}px ${box.height * zoom}px`;
		el.style.backgroundPosition = `${r - x * zoom}px ${r - y * zoom}px`;
		el.dataset.on = "";
	}

	function leave() {
		if (loupe.current) delete loupe.current.dataset.on;
	}

	return (
		<div
			className="pointer-events-none relative mb-6 h-28 w-fit md:absolute md:inset-y-0 md:right-0 md:mb-0 md:h-auto [@media(hover:hover)_and_(pointer:fine)]:pointer-events-auto [@media(hover:hover)_and_(pointer:fine)]:cursor-none"
			onPointerLeave={leave}
			onPointerMove={move}
		>
			<Image
				alt="Kyle Wong"
				className={`${img} dark:hidden print:!block`}
				height={568}
				priority
				src="/images/portrait-light.svg"
				width={352}
			/>
			<Image
				alt="Kyle Wong"
				className={`${img} hidden dark:block print:!hidden`}
				height={568}
				priority
				src="/images/portrait-dark.svg"
				width={352}
			/>
			<div aria-hidden className="loupe" ref={loupe} />
		</div>
	);
}
