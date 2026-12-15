import rehypeShiki from "@shikijs/rehype";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

const base = unified()
	.use(remarkParse)
	.use(remarkGfm)
	.use(remarkRehype)
	.use(rehypeShiki, {
		themes: { light: "github-light", dark: "github-dark" },
		defaultColor: false,
	});

const plain = base().use(rehypeStringify);

type Node = {
	type: string;
	tagName?: string;
	properties?: Record<string, unknown>;
	children?: Node[];
};

// Wrap each code block with a copy button (CopyButtons does the copying).
function copyButtons() {
	const wrap = (node: Node) => {
		node.children = node.children?.map((child) => {
			if (child.tagName !== "pre") {
				wrap(child);
				return child;
			}
			return {
				type: "element",
				tagName: "div",
				properties: { className: ["code"] },
				children: [
					child,
					{
						type: "element",
						tagName: "button",
						properties: {
							type: "button",
							className: ["copy"],
							ariaLive: "polite",
						},
						children: [{ type: "text", value: "copy" } as Node],
					},
				],
			};
		});
	};
	return wrap;
}

// Posts get an id and a # link on every heading, and copyable code.
const withAnchors = base()
	.use(rehypeSlug)
	.use(rehypeAutolinkHeadings, {
		behavior: "append",
		properties: { className: ["anchor"], ariaHidden: "true", tabIndex: -1 },
		content: { type: "text", value: "#" },
	})
	.use(copyButtons)
	.use(rehypeStringify);

/** Render trusted markdown from the repo to HTML. */
export async function renderMarkdown(
	markdown: string,
	{ anchors = false } = {}
): Promise<string> {
	const processor = anchors ? withAnchors : plain;
	return String(await processor.process(markdown));
}
