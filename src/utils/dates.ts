import dayjs from "dayjs";

function formatMonth(date: Date | undefined): string {
	return date ? dayjs(date).format("MMM YYYY") : "PRESENT";
}

export function formatDateRange(start: Date, end: Date | undefined): string {
	return `${formatMonth(start)} - ${formatMonth(end)}`;
}
