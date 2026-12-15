import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { Marker } from "@/components/marker";
import { DatedRow } from "@/components/section";
import { TitleMorph } from "@/components/title-morph";
import { getPosts } from "@/lib/content";
import { formatMonth } from "@/lib/format";
import { pageMetadata, personId, site } from "@/lib/site";

export const metadata = pageMetadata({
	title: "Writing",
	description: `Posts by ${site.name} on code, tools and marketing.`,
	path: "/posts",
});

export default async function Posts() {
	const posts = await getPosts();

	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "Blog",
					url: `${site.url}/posts`,
					name: `Writing by ${site.name}`,
					inLanguage: "en",
					author: {
						"@type": "Person",
						"@id": personId,
						name: site.name,
					},
					blogPost: posts.map((post) => ({
						"@type": "BlogPosting",
						headline: post.title,
						url: `${site.url}/posts/${post.slug}`,
						datePublished: post.date.toISOString(),
					})),
				}}
			/>
			<Link className="link text-mute" href="/">
				{site.name}
			</Link>
			<h1 className="display mt-10 mb-12 text-[clamp(3rem,11vw,6rem)]">
				<Marker play="load" text="Writing" />
			</h1>
			<ol className="space-y-3">
				{posts.map((post) => (
					<DatedRow date={formatMonth(post.date)} key={post.slug}>
						<TitleMorph slug={post.slug}>
							<span className="block w-fit">
								<Link
									className="link"
									href={`/posts/${post.slug}`}
								>
									{post.title}
								</Link>
							</span>
						</TitleMorph>
					</DatedRow>
				))}
			</ol>
		</>
	);
}
