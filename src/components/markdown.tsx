import { renderMarkdown } from "@/lib/markdown";

export async function Markdown({
	source,
	className = "",
	anchors = false,
}: {
	source: string;
	className?: string;
	anchors?: boolean;
}) {
	const html = await renderMarkdown(source, { anchors });
	return (
		<div
			className={`prose ${className}`}
			// biome-ignore lint/security/noDangerouslySetInnerHtml: markdown from the repo
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	);
}
