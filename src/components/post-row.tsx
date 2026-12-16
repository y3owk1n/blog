import Link from "next/link";
import { DatedRow } from "@/components/section";
import { TitleMorph } from "@/components/title-morph";
import { type Post, topicSlug } from "@/lib/content";
import { formatMonth } from "@/lib/format";

/**
 * A post in a list, with its topic in a column before the title
 * (beside the date on small screens, so the title keeps the width).
 * A topic page leaves the topic out, since every row would repeat it.
 * The link's -2px margin sits on the wrapper, since Firefox ignores it when
 * it fits an inline link into a w-fit box and wraps the last word.
 */
export function PostRow({
	post,
	showTopic = true,
}: {
	post: Post;
	showTopic?: boolean;
}) {
	const topic = (
		<Link className="link" href={`/posts/topic/${topicSlug(post.topic)}`}>
			{post.topic}
		</Link>
	);

	return (
		<DatedRow
			date={
				<>
					{formatMonth(post.date)}
					{showTopic ? (
						<span className="ml-3 sm:hidden">{topic}</span>
					) : null}
				</>
			}
		>
			<div className="sm:flex sm:items-baseline sm:gap-x-3">
				{showTopic ? (
					<span className="hidden w-20 shrink-0 text-sm text-mute sm:block">
						{topic}
					</span>
				) : null}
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
