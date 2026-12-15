import Link from "next/link";
import { DatedRow } from "@/components/section";
import { getPosts } from "@/lib/content";
import { formatMonth } from "@/lib/format";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
	title: "Writing",
	description: `Posts by ${site.name} on code, tools and marketing.`,
	path: "/posts",
});

export default async function Posts() {
	const posts = await getPosts();

	return (
		<>
			<Link className="link text-mute" href="/">
				{site.name}
			</Link>
			<h1 className="mt-10 mb-10 font-semibold text-[2.1rem] leading-tight tracking-[-0.02em]">
				Writing
			</h1>
			<ol className="space-y-3">
				{posts.map((post) => (
					<DatedRow date={formatMonth(post.date)} key={post.slug}>
						<Link className="link" href={`/posts/${post.slug}`}>
							{post.title}
						</Link>
					</DatedRow>
				))}
			</ol>
		</>
	);
}
