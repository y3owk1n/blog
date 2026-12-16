import Link from "next/link";
import { DatedRow } from "@/components/section";
import { TitleMorph } from "@/components/title-morph";
import type { Post } from "@/lib/content";
import { formatMonth } from "@/lib/format";

/**
 * A post in a list, with its topic in a column before the title
 * (beside the date on small screens, so the title keeps the width).
 * The link's -2px margin sits on the wrapper, since Firefox ignores it when
 * it fits an inline link into a w-fit box and wraps the last word.
 */
export function PostRow({ post }: { post: Post }) {
	return (
		<DatedRow
			date={
				<>
					{formatMonth(post.date)}
					<span className="ml-3 sm:hidden">{post.topic}</span>
				</>
			}
		>
			<div className="sm:flex sm:items-baseline sm:gap-x-3">
				<span className="hidden w-20 shrink-0 text-sm text-mute sm:block">
					{post.topic}
				</span>
				<TitleMorph slug={post.slug}>
					<span className="-mx-[2px] block w-fit">
						<Link
							className="link mx-0!"
							href={`/posts/${post.slug}`}
						>
							{post.title}
						</Link>
					</span>
				</TitleMorph>
			</div>
		</DatedRow>
	);
}
