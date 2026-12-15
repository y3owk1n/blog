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
			<h1 className="mt-10 mb-12 font-bold font-mono text-[clamp(2.5rem,8vw,4.5rem)] leading-[0.95] tracking-[-0.05em]">
				Writing
				<span aria-hidden className="cursor" />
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
