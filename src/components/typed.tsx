import type { CSSProperties } from "react";

/**
 * Text in the code voice that types itself out, with a block cursor.
 * "load" plays once, "scroll" plays with the scroll. Keep it to one line.
 */
export function Typed({
	text,
	play,
}: {
	text: string;
	play: "load" | "scroll";
}) {
	return (
		<span
			className={`typed typed-${play}`}
			style={{ "--n": text.length } as CSSProperties}
		>
			<span className="typed-text">{text}</span>
			<span aria-hidden className="cursor" />
		</span>
	);
}
