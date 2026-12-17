import { getAbout, getExperiences, getPosts, getProjects } from "@/lib/content";
import { formatMonth } from "@/lib/format";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** A plain summary for AI assistants, as proposed at llmstxt.org. */
export async function GET() {
	const [about, experiences, projects, posts] = await Promise.all([
		getAbout(),
		getExperiences(),
		getProjects(),
		getPosts(),
	]);
	const tools = projects
		.filter((p) => p.command)
		.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
	const text = `# ${site.name}

> ${site.description}
${about.now ? `\nNow (${formatMonth(about.now.updated)}): ${about.now.items.map((i) => `${i.label}, ${i.text}`).join(". ")}.\n` : ""}
## Work

${experiences
	.map(
		(e) =>
			`- ${e.role}, [${e.company}](${e.url}) (${e.start.getFullYear()} to ${e.end ? e.end.getFullYear() : "now"}): ${e.body}`
	)
	.join("\n")}

## Open source

${tools.map((p) => `- [${p.name}](${p.url}): ${p.body}`).join("\n")}

## Writing

${posts
	.map((p) => `- [${p.title}](${site.url}/posts/${p.slug}): ${p.description}`)
	.join("\n")}

## Links

- [Home](${site.url})
- [Colophon, how this site is made](${site.url}/colophon)
- [Uses, the tools on my machine](${site.url}/uses)
- [GitHub](${site.links.github})
- [LinkedIn](${site.links.linkedin})
`;
	return new Response(text, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}
