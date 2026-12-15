import { ChevronLeftIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { notFound } from "next/navigation";
import PublishedDate from "@/components/date";
import Markdown from "@/components/markdown";
import { getPost, getPosts } from "@/lib/content";
import { cn } from "@/utils/cn";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
	return (await getPosts()).map(({ slug }) => ({ slug }));
}

export default async function Page({ params }: PageProps<"/posts/[slug]">) {
	const { slug } = await params;
	const post = await getPost(slug);

	if (!post) {
		return notFound();
	}

	return (
		<>
			<Link
				className="group mb-10 flex items-center gap-2 font-medium text-foreground"
				href="/posts"
			>
				<ChevronLeftIcon className="h-4 w-4" />
				<span
					className={cn(
						"transition-all group-hover:underline group-hover:underline-offset-4",
					)}
				>
					Back
				</span>
			</Link>
			<h3 className="mt-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
				{post.title}
			</h3>
			{post.date ? (
				<div className="my-4 text-sm text-muted-foreground">
					<PublishedDate date={post.date} />
				</div>
			) : null}

			<Markdown source={post.body} />
		</>
	);
}
