export function Section({
	title,
	children,
}: {
	title: string;
	children: React.ReactNode;
}) {
	const id = title.toLowerCase().replaceAll(" ", "-");
	return (
		<section aria-labelledby={id} className="mt-28">
			<h2 className="display mb-8 text-[clamp(2.5rem,8vw,4rem)]" id={id}>
				{title}
			</h2>
			{children}
		</section>
	);
}

/** A row with a date in the gutter, stacked on small screens. */
export function DatedRow({
	date,
	children,
}: {
	date: string;
	children: React.ReactNode;
}) {
	return (
		<li className="grid gap-x-6 sm:grid-cols-[7rem_1fr]">
			<span className="text-sm text-mute tabular-nums sm:pt-[0.15rem]">
				{date}
			</span>
			<div>{children}</div>
		</li>
	);
}
