import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

const processor = unified()
	.use(remarkParse)
	.use(remarkGfm)
	.use(remarkRehype)
	.use(rehypeShiki, {
		themes: { light: "github-light", dark: "github-dark" },
		defaultColor: false,
	})
	.use(rehypeStringify);

/** Render trusted markdown from the repo to HTML. */
export async function renderMarkdown(markdown: string): Promise<string> {
	return String(await processor.process(markdown));
}
