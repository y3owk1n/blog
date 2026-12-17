import { formatMonth } from "@/lib/format";

/**
 * What I'm on right now, as a Vim statusline pinned to the bottom of the
 * home page. A mode block, one segment per side of the work, and the date
 * where Vim keeps the cursor position.
 */
export function Statusline({
	items,
	updated,
}: {
	items: { label: string; text: string }[];
	updated: Date;
}) {
	return (
		<aside
			aria-label="Now"
			className="statusline fixed inset-x-0 bottom-0 z-30 flex bg-rule font-mono text-sm leading-7 print:hidden"
		>
			<span className="bg-mark px-3 font-semibold text-mark-ink">
				NOW
			</span>
			<p className="min-w-0 flex-1 truncate px-3">
				{items.map((item, i) => (
					// A phone has room for the first item only.
					<span
						className={i > 0 ? "hidden sm:inline" : ""}
						key={item.label}
					>
						{i > 0 ? (
							<span aria-hidden className="px-2 text-mute">
								│
							</span>
						) : null}
						<span>{item.label}</span>
						<span className="text-mute"> {item.text}</span>
					</span>
				))}
			</p>
			<span className="hidden px-3 text-mute sm:block">
				{formatMonth(updated)}
			</span>
		</aside>
	);
}
