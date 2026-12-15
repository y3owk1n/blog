import Link from "next/link";
import { Markdown } from "@/components/markdown";
import { DatedRow, Section } from "@/components/section";
import {
	getAbout,
	getExperiences,
	getPosts,
	getProjects,
	type Project,
} from "@/lib/content";
import { formatMonth, formatYears } from "@/lib/format";
import { site } from "@/lib/site";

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

export default async function Home() {
	const [about, experiences, projects, posts] = await Promise.all([
		getAbout(),
		getExperiences(),
		getProjects(),
		getPosts(),
	]);

	return (
		<>
			<header>
				<h1 className="font-bold font-mono text-[clamp(3rem,11vw,6.5rem)] leading-[0.95] tracking-[-0.05em]">
					{site.name}
					<span aria-hidden className="cursor" />
				</h1>
				<p className="mt-6 max-w-[34rem] text-pretty text-[1.3rem] text-mute leading-snug tracking-[-0.01em]">
					{about.headline}
				</p>
			</header>

			<Markdown className="mt-12" source={about.body} />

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

			<Section title="Open source">
				<ProjectList projects={projects.filter((p) => p.repo)} />
			</Section>

			<Section title="Writing">
				<ol className="space-y-3">
					{posts.slice(0, 4).map((post) => (
						<DatedRow date={formatMonth(post.date)} key={post.slug}>
							<Link className="link" href={`/posts/${post.slug}`}>
								{post.title}
							</Link>
						</DatedRow>
					))}
				</ol>
				<p className="mt-6 text-[0.94rem] sm:pl-[8.5rem]">
					<Link className="link" href="/posts">
						All {posts.length} posts
					</Link>
				</p>
			</Section>
			<Section title="Client work">
				<ProjectList projects={projects.filter((p) => !p.repo)} />
			</Section>
		</>
	);
}
