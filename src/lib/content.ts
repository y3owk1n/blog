import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";
import YAML from "yaml";
import { z } from "zod";

const root = join(process.cwd(), "content");

const date = z.coerce.date();

const postSchema = z.object({
	title: z.string(),
	description: z.string(),
	date,
	// What the post is about, shown before its title in lists.
	topic: z.string(),
	cover: z.string().optional(),
	// Shown in dev only, left out of the production build.
	draft: z.boolean().optional(),
});

const projectSchema = z.object({
	name: z.string(),
	url: z.url(),
	repo: z.url().optional(),
	image: z.string().optional(),
	// Open source tools only. One real command, and where it sits in the list.
	command: z.string().optional(),
	order: z.number().int().optional(),
});

const experienceSchema = z.object({
	role: z.string(),
	company: z.string(),
	url: z.url(),
	start: date,
	end: date.optional(),
	tags: z.array(z.string()).default([]),
});

export type Post = z.infer<typeof postSchema> & { slug: string; body: string };
export type Project = z.infer<typeof projectSchema> & {
	slug: string;
	body: string;
};
export type Experience = z.infer<typeof experienceSchema> & {
	slug: string;
	body: string;
};

/** Split a markdown file into its frontmatter and body. */
function parse(source: string): { data: unknown; body: string } {
	const match = /^---\n([\s\S]*?)\n---\n?/.exec(source);
	if (!match) return { data: {}, body: source };
	return {
		data: YAML.parse(match[1] ?? ""),
		body: source.slice(match[0].length).trim(),
	};
}

async function collection<T extends z.ZodType<object>>(
	dir: string,
	schema: T
): Promise<(z.infer<T> & { slug: string; body: string })[]> {
	const files = (await readdir(join(root, dir))).filter((f) =>
		f.endsWith(".md")
	);
	return Promise.all(
		files.map(async (file) => {
			const path = join(root, dir, file);
			const { data, body } = parse(await readFile(path, "utf8"));
			const result = schema.safeParse(data);
			if (!result.success) {
				throw new Error(
					`Invalid frontmatter in ${path}: ${result.error}`
				);
			}
			return { ...result.data, slug: file.replace(/\.md$/, ""), body };
		})
	);
}

/** Posts, newest first. Drafts only in dev. */
export const getPosts = cache(async (): Promise<Post[]> => {
	const posts = await collection("posts", postSchema);
	return posts
		.filter((p) => !p.draft || process.env.NODE_ENV === "development")
		.sort((a, b) => b.date.getTime() - a.date.getTime());
});

/** A topic's URL segment, "Neru" to "neru". */
export function topicSlug(topic: string): string {
	return topic.toLowerCase().replace(/\s+/g, "-");
}

/**
 * The static params of /posts/[slug] and /posts/topic/[topic]. Each page
 * and its share card export them, since the card's route can't see the
 * page's.
 */
export async function postParams() {
	return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function topicParams() {
	const topics = new Set((await getPosts()).map((p) => topicSlug(p.topic)));
	return [...topics].map((topic) => ({ topic }));
}

export const getPost = cache(
	async (slug: string): Promise<Post | undefined> =>
		(await getPosts()).find((post) => post.slug === slug)
);

export const getProjects = cache(
	(): Promise<Project[]> => collection("projects", projectSchema)
);

/** Experiences, latest start first. */
export const getExperiences = cache(async (): Promise<Experience[]> => {
	const items = await collection("experiences", experienceSchema);
	return items.sort((a, b) => b.start.getTime() - a.start.getTime());
});

const aboutSchema = z.object({
	role: z.string(),
	code: z.string(),
	now: z
		.object({
			items: z
				.array(z.object({ label: z.string(), text: z.string() }))
				.min(1),
			updated: z.coerce.date(),
		})
		.optional(),
});

export const getAbout = cache(
	async (): Promise<z.infer<typeof aboutSchema> & { body: string }> => {
		const path = join(root, "about.md");
		const { data, body } = parse(await readFile(path, "utf8"));
		const result = aboutSchema.safeParse(data);
		if (!result.success) {
			throw new Error(`Invalid frontmatter in ${path}: ${result.error}`);
		}
		return { ...result.data, body };
	}
);

const pageSchema = z.object({ title: z.string(), description: z.string() });

/** A standalone page from content/<name>.md, such as the colophon. */
export const getPage = cache(
	async (
		name: string
	): Promise<z.infer<typeof pageSchema> & { body: string }> => {
		const path = join(root, `${name}.md`);
		const { data, body } = parse(await readFile(path, "utf8"));
		const result = pageSchema.safeParse(data);
		if (!result.success) {
			throw new Error(`Invalid frontmatter in ${path}: ${result.error}`);
		}
		return { ...result.data, body };
	}
);
