"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-GB", {
	hour: "numeric",
	minute: "2-digit",
	hour12: true,
	timeZone: "Asia/Kuala_Lumpur",
});

const hour = new Intl.DateTimeFormat("en-GB", {
	hour: "numeric",
	hourCycle: "h23",
	timeZone: "Asia/Kuala_Lumpur",
});

// From 1am to 7am a reply can wait.
const asleep = (date: Date) => {
	const h = Number(hour.format(date));
	return h >= 1 && h < 7;
};

/** My time of day, so a visitor knows when I'm likely to reply. */
export function LocalTime() {
	const [now, setNow] = useState<Date>();

	useEffect(() => {
		let timer: ReturnType<typeof setTimeout>;
		const tick = () => {
			setNow(new Date());
			timer = setTimeout(tick, 60_000 - (Date.now() % 60_000));
		};
		tick();
		return () => clearTimeout(timer);
	}, []);

	// The page is static, so the time only exists in the browser.
	if (!now) return null;
	return (
		<p>
			{clock.format(now).toLowerCase()} in Malaysia
			{asleep(now) ? ", I'm probably asleep" : ""}
		</p>
	);
}
