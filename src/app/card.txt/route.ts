import { getAbout } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// The site's paper, ink and yellow, as 24-bit terminal colours.
const mark = "\x1b[1;38;2;12;20;16;48;2;233;200;67m";
const yellow = "\x1b[38;2;233;200;67m";
const dim = "\x1b[2m";
const reset = "\x1b[0m";

const indent = "  ";

function wrap(text: string, width: number, pad: string) {
	const lines = [""];
	for (const word of text.split(" ")) {
		const last = lines.length - 1;
		const line = lines[last] ?? "";
		if (line && line.length + word.length + 1 > width) lines.push(word);
		else lines[last] = line ? `${line} ${word}` : word;
	}
	return lines.join(`\n${pad}`);
}

/** A card for the terminal. next.config.mjs sends `curl /` here. */
export async function GET() {
	const about = await getAbout();
	const links = [
		["web", site.url],
		["writing", `${site.url}/posts`],
		["github", site.links.github],
		["linkedin", site.links.linkedin],
		["rss", `${site.url}/feed.xml`],
	];
	const card = [
		"",
		`${indent}${mark} ${site.name} ${reset}`,
		"",
		`${indent}${about.role}`,
		`${indent}${dim}$${reset} ${about.code}${yellow}█${reset}`,
		...(about.now
			? [
					"",
					`${indent}${dim}now${reset}  ${wrap(about.now.items.map((i) => `${i.label}, ${i.text}`).join(". "), 56, `${indent}     `)}`,
				]
			: []),
		"",
		...links.map(
			([label, url]) => `${indent}${dim}${label?.padEnd(9)}${reset}${url}`
		),
		"",
		`${indent}${dim}The rest is in a browser. Press f there.${reset}`,
		"",
		"",
	].join("\n");
	return new Response(card, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}
