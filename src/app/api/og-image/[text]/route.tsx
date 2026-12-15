import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

const ink = "#1b2220";
const mark = "#f3d54e";

const assets = Promise.all([
	readFile(join(process.cwd(), "assets/InstrumentSans-CondensedBold.ttf")),
	readFile(join(process.cwd(), "assets/InstrumentSans-Medium.ttf")),
	readFile(join(process.cwd(), "public/images/portrait-light.svg"), "utf8"),
]);

/** The site's share card: the name in marker, the title, the portrait. */
export async function GET(
	_request: Request,
	{ params }: RouteContext<"/api/og-image/[text]">
): Promise<ImageResponse> {
	const { text } = await params;
	const [display, medium, portrait] = await assets;
	// The home page title starts with the name, which the card already shows.
	const title = decodeURIComponent(text).replace(`${site.name} - `, "");

	return new ImageResponse(
		<div
			style={{
				display: "flex",
				width: "100%",
				height: "100%",
				background: "#f6f7f5",
				color: ink,
				fontFamily: "Instrument Sans",
			}}
		>
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					flex: 1,
					padding: "72px 0 64px 80px",
				}}
			>
				<div
					style={{
						display: "flex",
						position: "relative",
						alignSelf: "flex-start",
					}}
				>
					<div
						style={{
							position: "absolute",
							left: -4,
							right: -4,
							top: "55%",
							bottom: "10%",
							background: mark,
						}}
					/>
					<span
						style={{ fontSize: 64, fontWeight: 700, lineHeight: 1 }}
					>
						{site.name}
					</span>
				</div>
				<div
					style={{
						display: "flex",
						fontSize: title.length > 48 ? 72 : 88,
						fontWeight: 700,
						lineHeight: 0.95,
						letterSpacing: -1.5,
						maxWidth: 700,
					}}
				>
					{title}
				</div>
				<div style={{ display: "flex", fontSize: 26, fontWeight: 500 }}>
					kylewong.my
				</div>
			</div>
			<img
				alt=""
				height={630}
				src={`data:image/svg+xml;base64,${Buffer.from(portrait).toString("base64")}`}
				style={{ alignSelf: "flex-end" }}
				width={390}
			/>
		</div>,
		{
			width: 1200,
			height: 630,
			fonts: [
				{ name: "Instrument Sans", data: display, weight: 700 },
				{ name: "Instrument Sans", data: medium, weight: 500 },
			],
		}
	);
}
