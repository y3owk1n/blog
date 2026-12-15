import { renderMarkdown } from "@/lib/markdown";

async function Markdown({ source }: { source: string }) {
	const html = await renderMarkdown(source);
	return (
		<div
			className="prose prose-a:no-underline prose-img:my-0"
			// biome-ignore lint/security/noDangerouslySetInnerHtml: markdown from the repo
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	);
}

export default Markdown;
