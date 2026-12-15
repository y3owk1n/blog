import dayjs from "dayjs";

function PublishedDate({ date }: { date: Date }): JSX.Element {
	return (
		<time dateTime={date.toISOString()}>
			{dayjs(date).format("MMMM D, YYYY")}
		</time>
	);
}

export default PublishedDate;
