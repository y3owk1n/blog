import type { Metadata } from "next";
import { HeadingLinks } from "@/components/heading-links";
import { JsonLd } from "@/components/json-ld";
import { Markdown } from "@/components/markdown";
import { Marker } from "@/components/marker";
import { Trail } from "@/components/trail";
import { getPage } from "@/lib/content";
import { pageMetadata, personId, site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
	const page = await getPage("uses");
	return pageMetadata({
		title: page.title,
		description: page.description,
		path: "/uses",
	});
}

export default async function Uses() {
	const page = await getPage("uses");
	return (
		<article>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "WebPage",
					url: `${site.url}/uses`,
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
			<Trail />
			<h1 className="display mt-10 mb-10 text-[clamp(3rem,11vw,6rem)]">
				<Marker play="load" text={page.title} />
			</h1>
			<Markdown anchors source={page.body} />
			<HeadingLinks />
		</article>
	);
}
