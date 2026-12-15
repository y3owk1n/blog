import { ViewTransition } from "react";

/**
 * A post title that keeps its place across pages. Following a post link,
 * the title in the list moves into the heading of the post (and back).
 * The child must be a block, inline boxes across lines cannot morph.
 */
export function TitleMorph({
	slug,
	children,
}: {
	slug: string;
	children: React.ReactNode;
}) {
	return (
		<ViewTransition default="none" name={`post-${slug}`} share="morph">
			{children}
		</ViewTransition>
	);
}
