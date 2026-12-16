import Link from "next/link";
import { site } from "@/lib/site";

/** The pages above this one, from home down, each a link. */
export function Trail({
	items = [],
}: {
	items?: { label: string; href: string }[];
}) {
	return (
		<nav aria-label="Breadcrumb" className="text-mute">
			<ol className="flex flex-wrap gap-x-2">
				{[{ label: site.name, href: "/" }, ...items].map((item, i) => (
					<li className="flex gap-x-2" key={item.href}>
						{i > 0 ? <span aria-hidden>/</span> : null}
						<Link className="link" href={item.href}>
							{item.label}
						</Link>
					</li>
				))}
			</ol>
		</nav>
	);
}
