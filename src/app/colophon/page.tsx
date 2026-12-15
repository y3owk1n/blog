import type { Metadata } from "next";
import Link from "next/link";
import { HeadingLinks } from "@/components/heading-links";
import { JsonLd } from "@/components/json-ld";
import { Markdown } from "@/components/markdown";
import { Marker } from "@/components/marker";
import { getPage } from "@/lib/content";
import { pageMetadata, personId, site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
	const page = await getPage("colophon");
	return pageMetadata({
		title: page.title,
		description: page.description,
		path: "/colophon",
	});
}

export default async function Colophon() {
	const page = await getPage("colophon");
	return (
		<article>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "WebPage",
					url: `${site.url}/colophon`,
					name: page.title,
					description: page.description,
					inLanguage: "en",
					author: {
						"@type": "Person",
						"@id": personId,
						name: site.name,
					},
				}}
			/>
			<Link className="link text-mute" href="/">
				{site.name}
			</Link>
			<h1 className="display mt-10 mb-10 text-[clamp(3rem,11vw,6rem)]">
				<Marker play="load" text={page.title} />
			</h1>
			<Markdown anchors source={page.body} />
			<HeadingLinks />
		</article>
	);
}
