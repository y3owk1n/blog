const day = new Intl.DateTimeFormat("en-GB", {
	day: "numeric",
	month: "long",
	year: "numeric",
	timeZone: "UTC",
});
const month = new Intl.DateTimeFormat("en-GB", {
	month: "short",
	year: "numeric",
	timeZone: "UTC",
});

/** 1 March 2025 */
export const formatDay = (date: Date): string => day.format(date);

/** Mar 2025 */
export const formatMonth = (date: Date): string => month.format(date);

/** Year range, ending in "now" when there is no end. */
export function formatYears(start: Date, end?: Date): string {
	const from = start.getUTCFullYear();
	if (!end) return `${from}–now`;
	const to = end.getUTCFullYear();
	return from === to ? String(from) : `${from}–${to}`;
}
