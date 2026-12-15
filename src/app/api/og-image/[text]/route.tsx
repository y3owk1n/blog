import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export async function GET(
	_request: Request,
	{ params }: RouteContext<"/api/og-image/[text]">,
): Promise<ImageResponse> {
	const { text } = await params;

	return new ImageResponse(
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				width: "100%",
				height: "100%",
				padding: 88,
				background: "#f6f7f5",
				color: "#1b2220",
			}}
		>
			<div style={{ display: "flex", fontSize: 30, color: "#5d6964" }}>
				{site.name}
			</div>
			<div
				style={{
					display: "flex",
					fontSize: 68,
					fontWeight: 600,
					lineHeight: 1.15,
					letterSpacing: -1.5,
					maxWidth: 960,
				}}
			>
				{decodeURIComponent(text)}
			</div>
			<div
				style={{
					display: "flex",
					width: 72,
					height: 10,
					background: "#f3d54e",
				}}
			/>
		</div>,
		{ width: 1200, height: 630 },
	);
}
