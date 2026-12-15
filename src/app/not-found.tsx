import type { Metadata } from "next";
import Link from "next/link";
import { DidYouMean } from "@/components/did-you-mean";
import { Marker } from "@/components/marker";
import { Typed } from "@/components/typed";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = { title: "Page not found" };

export default async function NotFound() {
	const pages = [
		{ path: "/posts", title: "All posts" },
		...(await getPosts()).map((p) => ({
			path: `/posts/${p.slug}`,
			title: p.title,
		})),
	];
	return (
		<>
			<h1 className="display text-[clamp(3rem,11vw,6rem)]">
				<Marker play="load" text="Not found" />
			</h1>
			<p className="mt-6 font-mono text-[clamp(1rem,2.5vw,1.2rem)] text-mute">
				<Typed play="load" text="404: no such page" />
			</p>
			<DidYouMean pages={pages} />
			<p className="mt-10 max-w-[36rem]">
				The link may be old, or the post was renamed. Try the{" "}
				<Link className="link" href="/">
					home page
				</Link>{" "}
				or{" "}
				<Link className="link" href="/posts">
					all posts
				</Link>
				.
			</p>
		</>
	);
}
