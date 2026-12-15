import { renderMarkdown } from "@/lib/markdown";

export async function Markdown({
	source,
	className = "",
}: {
	source: string;
	className?: string;
}) {
	const html = await renderMarkdown(source);
	return (
		<div
			className={`prose ${className}`}
			// biome-ignore lint/security/noDangerouslySetInnerHtml: markdown from the repo
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	);
}
