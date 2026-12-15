import type { Metadata, Viewport } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { ConsoleNote } from "@/components/console-note";
import { LinkHints } from "@/components/link-hints";
import { SiteFooter } from "@/components/site-footer";
import { ogImage, site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "@/styles/globals.css";

const sans = Instrument_Sans({
	subsets: ["latin"],
	axes: ["wdth"],
	variable: "--font-instrument",
});

const mono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-jetbrains",
});

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#f6f7f5" },
		{ media: "(prefers-color-scheme: dark)", color: "#141918" },
	],
};

export const metadata: Metadata = {
	metadataBase: new URL(site.url),
	title: { default: site.title, template: `%s - ${site.name}` },
	description: site.description,
	authors: [{ name: site.name, url: site.url }],
	// Shared defaults only. Pages set their own canonical and Open Graph
	// with pageMetadata, so pages without one (the 404) claim no URL.
	alternates: {
		types: {
			"application/rss+xml": [
				{ url: "/feed.xml", title: `Writing by ${site.name}` },
			],
		},
	},
	openGraph: {
		type: "website",
		locale: site.locale,
		siteName: site.name,
		images: [ogImage(site.title)],
	},
	twitter: { card: "summary_large_image" },
	manifest: "/site.webmanifest",
	formatDetection: { email: false, address: false, telephone: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			className={`${sans.variable} ${mono.variable}`}
			lang="en"
			suppressHydrationWarning
		>
			<head>
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: our own script, it must run before paint
					dangerouslySetInnerHTML={{ __html: themeScript }}
				/>
			</head>
			<body>
				<a
					className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:bg-mark focus:px-2 focus:text-mark-ink"
					href="#content"
				>
					Skip to content
				</a>
				<div className="mx-auto max-w-[46rem] px-6 pt-16 pb-12 sm:px-10 sm:pt-24 lg:mr-auto lg:ml-[max(4rem,calc(50vw-34rem))]">
					{/* biome-ignore lint/correctness/useUniqueElementIds: the skip link targets this one main */}
					<main id="content">{children}</main>
					<SiteFooter />
				</div>
				<LinkHints />
				<ConsoleNote />
				{process.env.NODE_ENV === "production" && (
					<Script
						data-website-id="420ddc93-aa75-44aa-89a8-096469720716"
						src="https://5oddwdpyqe.kylewong.my/script.js"
						strategy="lazyOnload"
					/>
				)}
			</body>
		</html>
	);
}
