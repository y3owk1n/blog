/**
 * Text in the marketing voice with a highlighter stroke behind it. Where
 * the stroke crosses the letters they switch to dark ink, so the name
 * stays readable on yellow in dark mode. Keep it to one line.
 */
export function Marker({
	text,
	play,
}: {
	text: string;
	play: "load" | "scroll";
}) {
	return (
		<span className={`marker marker-${play}`} data-text={text}>
			{text}
		</span>
	);
}
