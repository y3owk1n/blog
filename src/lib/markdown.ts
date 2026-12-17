import rehypeShiki from "@shikijs/rehype";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { forestInk } from "@/lib/forest-ink";

const base = unified()
	.use(remarkParse)
	.use(remarkGfm)
	.use(remarkRehype)
	.use(rehypeShiki, {
		// light is for print only
		themes: { light: "github-light", dark: forestInk },
		defaultColor: false,
	});

const plain = base().use(rehypeStringify);

// Posts get an id and a # link on every heading.
const withAnchors = base()
	.use(rehypeSlug)
	.use(rehypeAutolinkHeadings, {
		behavior: "append",
		properties: { className: ["anchor"], ariaHidden: "true", tabIndex: -1 },
		content: { type: "text", value: "#" },
	})
	.use(rehypeStringify);

/** Render trusted markdown from the repo to HTML. */
export async function renderMarkdown(
	markdown: string,
	{ anchors = false } = {}
): Promise<string> {
	const processor = anchors ? withAnchors : plain;
	return String(await processor.process(markdown));
}
