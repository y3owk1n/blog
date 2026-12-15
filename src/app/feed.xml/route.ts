import { getPosts } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const xmlText = (s: string) =>
	s
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");

// Relative links and images in posts need the site URL in a feed reader.
const absolute = (html: string) =>
	html.replaceAll(/(href|src)="\//g, `$1="${site.url}/`);

/** RSS 2.0 with the full post in content:encoded. */
export async function GET() {
	const posts = await getPosts();
	const items = await Promise.all(
		posts.map(async (post) => {
			const url = `${site.url}/posts/${post.slug}`;
			const html = absolute(await renderMarkdown(post.body));
			return `<item>
<title>${xmlText(post.title)}</title>
<link>${url}</link>
<guid isPermaLink="true">${url}</guid>
<pubDate>${post.date.toUTCString()}</pubDate>
<description>${xmlText(post.description)}</description>
<content:encoded><![CDATA[${html.replaceAll("]]>", "]]]]><![CDATA[>")}]]></content:encoded>
</item>`;
		})
	);
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/feed.css"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
<title>${xmlText(`Writing by ${site.name}`)}</title>
<link>${site.url}/posts</link>
<description>${xmlText(site.description)}</description>
<language>en</language>
<atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>
${posts[0] ? `<lastBuildDate>${posts[0].date.toUTCString()}</lastBuildDate>` : ""}
${items.join("\n")}
</channel>
</rss>`;
	return new Response(xml, {
		headers: { "Content-Type": "application/xml; charset=utf-8" },
	});
}
