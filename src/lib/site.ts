import type { Metadata } from "next";

export const site = {
	photo: "/images/kyle-wong.png",
	name: "Kyle Wong",
	title: "Kyle Wong - Head of Marketing and Programmer",
	description:
		"Kyle Wong is Head of Marketing at Parlo Tours, a listed travel company in Malaysia, and builds open source tools like Neru after hours.",
	locale: "en_US",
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

/** The id that ties every page's structured data to one person. */
export const personId = `${site.url}/#person`;

/** The OG image for a title, 1200 by 630. */
export function ogImage(title: string) {
	return {
		url: `/api/og-image/${encodeURIComponent(title)}`,
		width: 1200,
		height: 630,
		alt: title,
	};
}

/**
 * Metadata for one page. Next replaces openGraph rather than merging it
 * with the layout's, so every page sets the shared fields again.
 */
export function pageMetadata({
	title,
	description,
	path,
	openGraph = { type: "website" },
}: {
	title: string;
	description: string;
	path: string;
	openGraph?: NonNullable<Metadata["openGraph"]>;
}): Metadata {
	const image = ogImage(title);
	return {
		// Search results cut titles at about 60 characters, so a long one
		// drops the " - Kyle Wong" the layout adds.
		title:
			`${title} - ${site.name}`.length > 60 ? { absolute: title } : title,
		description,
		alternates: {
			canonical: path,
			types: {
				"application/rss+xml": [
					{ url: "/feed.xml", title: `Writing by ${site.name}` },
				],
			},
		},
		openGraph: {
			...openGraph,
			title,
			description,
			url: path,
			siteName: site.name,
			locale: site.locale,
			images: [image],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [image],
		},
	};
}
