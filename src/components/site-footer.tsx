import { LocalTime } from "@/components/local-time";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";

const links = [
	{ label: "Writing", href: "/posts", me: false },
	{ label: "GitHub", href: site.links.github, me: true },
	{ label: "LinkedIn", href: site.links.linkedin, me: true },
	{ label: "RSS", href: "/feed.xml", me: false },
	{ label: "Colophon", href: "/colophon", me: false },
	{ label: "Uses", href: "/uses", me: false },
];

export function SiteFooter() {
	return (
		<footer className="mt-24 print:hidden flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-rule pt-6 text-sm text-mute">
			<ul className="flex flex-wrap gap-x-5 gap-y-2">
				{links.map((l) => (
					<li key={l.href}>
						<a
							className="link"
							href={l.href}
							rel={l.me ? "me" : undefined}
						>
							{l.label}
						</a>
					</li>
				))}
				<li>
					<ThemeToggle />
				</li>
			</ul>
			<div className="flex flex-wrap gap-x-8 gap-y-3">
				<LocalTime />
				<p className="hidden [@media(hover:hover)]:block">
					Press{" "}
					<kbd className="rounded-[3px] bg-mark px-1 font-mono text-[0.75rem] font-semibold text-mark-ink">
						f
					</kbd>{" "}
					to jump to any link.
				</p>
			</div>
		</footer>
	);
}
