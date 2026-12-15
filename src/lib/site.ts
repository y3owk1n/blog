import type { Metadata } from "next";

export const site = {
	name: "Kyle Wong",
	title: "Kyle Wong - Head of Marketing and Programmer",
	description:
		"Kyle Wong leads marketing at Parlo Tours in Malaysia, and writes code after hours.",
	url:
		process.env.NODE_ENV === "development"
			? "http://localhost:3000"
			: "https://www.kylewong.my",
	links: {
		github: "https://github.com/y3owk1n",
		linkedin: "https://www.linkedin.com/in/kyle-wong-958a58115/",
		source: "https://github.com/y3owk1n/blog",
	},
};

/** Metadata for one page, with an OG image of its title. */
export function pageMetadata({
	title,
	description,
	path,
}: {
	title: string;
	description: string;
	path: string;
}): Metadata {
	const image = `/api/og-image/${encodeURIComponent(title)}`;
	return {
		title,
		description,
		alternates: { canonical: path },
		openGraph: { title, description, url: path, images: [image] },
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [image],
		},
	};
}
