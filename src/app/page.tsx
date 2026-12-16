import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { Hello } from "@/components/hello";
import { JsonLd } from "@/components/json-ld";
import { Markdown } from "@/components/markdown";
import { Marker } from "@/components/marker";
import { Portrait } from "@/components/portrait";
import { PostRow } from "@/components/post-row";
import { DatedRow, Section } from "@/components/section";
import { Typed } from "@/components/typed";
import {
	getAbout,
	getExperiences,
	getPosts,
	getProjects,
	type Post,
	type Project,
	topicSlug,
} from "@/lib/content";
import { formatMonth, formatYears } from "@/lib/format";
import { pageMetadata, personId, site } from "@/lib/site";

/** A link to a tool's posts, when it has any. */
function PostCount({ topic, count }: { topic: string; count: number }) {
	if (!count) return null;
	return (
		<Link
			className="link block w-fit text-mute text-sm"
			href={`/posts/topic/${topicSlug(topic)}`}
		>
			{count} {count === 1 ? "post" : "posts"}
		</Link>
	);
}

/** Tools as name, what it does, and one real command. Plugins share a row. */
function OpenSource({
	projects,
	posts,
}: {
	projects: Project[];
	posts: Post[];
}) {
	const tools = projects
		.filter((p) => p.command)
		.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
	const plugins = projects.filter((p) => !p.command);
	const row = "grid gap-x-6 gap-y-1 sm:grid-cols-[7rem_1fr]";
	return (
		<ul className="space-y-6">
			{tools.map((p) => (
				<li className={row} key={p.slug}>
					<div>
						<a className="link font-medium font-mono" href={p.url}>
							{p.name}
						</a>
						<PostCount
							count={
								posts.filter(
									(post) =>
										topicSlug(post.topic) ===
										topicSlug(p.name)
								).length
							}
							topic={p.name}
						/>
					</div>
					<div>
						<p>{p.body}</p>
						<code className="mt-1 block pl-[2ch] font-mono text-mute text-sm [text-indent:-2ch]">
							<span aria-hidden>$ </span>
							{p.command}
						</code>
					</div>
				</li>
			))}
			<li className={row}>
				<span className="font-mono text-mute">*.nvim</span>
				<div>
					<p>{plugins.length} plugins for Neovim.</p>
					<p className="mt-1 font-mono text-sm">
						{plugins.map((p, i) => (
							<Fragment key={p.slug}>
								{i > 0 && ", "}
								<a
									className="link whitespace-nowrap"
									href={p.url}
								>
									{p.name.replace(/\.nvim$/, "")}
								</a>
							</Fragment>
						))}
					</p>
				</div>
			</li>
		</ul>
	);
}

function ProjectList({ projects }: { projects: Project[] }) {
	return (
		<ul className="space-y-4">
			{projects.map((p) => (
				<li key={p.slug}>
					<a className="link font-medium" href={p.url}>
						{p.name}
					</a>
					<p className="text-[0.94rem] text-mute">{p.body}</p>
				</li>
			))}
		</ul>
	);
}

export const metadata: Metadata = {
	...pageMetadata({
		title: site.title,
		description: site.description,
		path: "/",
		openGraph: { type: "profile", firstName: "Kyle", lastName: "Wong" },
	}),
	title: { absolute: site.title },
};

export default async function Home() {
	const [about, experiences, projects, posts] = await Promise.all([
		getAbout(),
		getExperiences(),
		getProjects(),
		getPosts(),
	]);

	const current = experiences.find((e) => !e.end);

	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "ProfilePage",
					url: site.url,
					name: site.title,
					description: site.description,
					inLanguage: "en",
					mainEntity: {
						"@type": "Person",
						"@id": personId,
						name: site.name,
						url: site.url,
						image: `${site.url}${site.photo}`,
						description: site.description,
						jobTitle: current?.role,
						worksFor: current && {
							"@type": "Organization",
							name: current.company,
							url: current.url,
						},
						knowsAbout: [
							"Marketing strategy",
							"Digital marketing",
							"Growth marketing",
							"Brand strategy",
							"Marketing technology",
							"Software development",
						],
						sameAs: [site.links.github, site.links.linkedin],
					},
				}}
			/>
			<header className="relative">
				<Hello />
				<Portrait />
				<h1 className="display text-[clamp(3.75rem,15vw,8rem)]">
					<Marker play="load" text={site.name} />
				</h1>
				<p className="rise mt-7 font-medium text-[clamp(1.4rem,3.5vw,1.75rem)] leading-tight tracking-[-0.01em]">
					{about.role}
				</p>
				<p className="mt-2 font-mono text-[clamp(1.2rem,3vw,1.5rem)] leading-tight">
					<Typed play="load" text={about.code} />
				</p>
				{/* The links, spelled out, for the printed CV. */}
				<p className="mt-4 hidden max-w-[60%] flex-wrap gap-x-6 text-mute print:flex">
					{[site.url, site.links.github, site.links.linkedin].map(
						(u) => (
							<span key={u}>
								{u
									.replace(/^https:\/\/(www\.)?/, "")
									.replace(/\/$/, "")}
							</span>
						)
					)}
				</p>
			</header>

			{about.now ? (
				<p className="mt-12 max-w-[36rem]">
					<span className="font-medium">Now.</span> {about.now.text}{" "}
					<span className="whitespace-nowrap text-mute text-sm">
						Updated {formatMonth(about.now.updated)}
					</span>
				</p>
			) : null}
			<Markdown
				className={about.now ? "mt-6" : "mt-12"}
				source={about.body}
			/>

			<Section title="Work">
				<ol className="space-y-6">
					{experiences.map((e) => (
						<DatedRow
							date={formatYears(e.start, e.end)}
							key={e.slug}
						>
							<p className="font-medium">
								{e.role},{" "}
								<a className="link" href={e.url}>
									{e.company}
								</a>
							</p>
							<p className="mt-1 max-w-[36rem] text-[0.94rem] text-mute">
								{e.body}
							</p>
						</DatedRow>
					))}
				</ol>
				<p className="mt-6 text-[0.94rem] sm:pl-[8.5rem]">
					<a className="link" href={site.links.linkedin}>
						Full history on LinkedIn
					</a>
				</p>
			</Section>

			<Section className="print:hidden" title="Client work" voice="code">
				<ProjectList projects={projects.filter((p) => !p.repo)} />
			</Section>

			<Section title="Open source" voice="code">
				<OpenSource
					posts={posts}
					projects={projects.filter((p) => p.repo)}
				/>
			</Section>

			<Section className="print:hidden" title="Writing">
				<ol className="space-y-3">
					{posts.slice(0, 4).map((post) => (
						<PostRow key={post.slug} post={post} />
					))}
				</ol>
				<p className="mt-6 text-[0.94rem] sm:pl-[8.5rem]">
					<Link className="link" href="/posts">
						All {posts.length} posts
					</Link>
				</p>
			</Section>
		</>
	);
}
