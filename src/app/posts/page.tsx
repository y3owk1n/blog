import { JsonLd } from "@/components/json-ld";
import { Marker } from "@/components/marker";
import { PostRow } from "@/components/post-row";
import { Trail } from "@/components/trail";
import { getPosts } from "@/lib/content";
import { pageMetadata, personId, site } from "@/lib/site";

export const metadata = pageMetadata({
	title: "Writing",
	description: `Posts by ${site.name} on code, tools and marketing, from the open source tools he builds to the marketing he runs.`,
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
			<Trail />
			<h1 className="display mt-10 mb-12 text-[clamp(3rem,11vw,6rem)]">
				<Marker play="load" text="Writing" />
			</h1>
			<ol className="space-y-3">
				{posts.map((post) => (
					<PostRow key={post.slug} post={post} />
				))}
			</ol>
		</>
	);
}
