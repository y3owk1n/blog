/** Structured data for search engines, as a JSON-LD script. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
	return (
		<script
			// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON we build, with < escaped
			dangerouslySetInnerHTML={{
				__html: JSON.stringify(data).replaceAll("<", "\\u003c"),
			}}
			type="application/ld+json"
		/>
	);
}
