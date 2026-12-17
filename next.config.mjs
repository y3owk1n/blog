/** @type {import("next").NextConfig} */
const config = {
	reactStrictMode: true,
	// lets `next dev` serve its scripts to other machines on the tailnet
	allowedDevOrigins: ["**.ts.net"],
	async rewrites() {
		return {
			// `curl kylewong.my` gets a card for the terminal, not HTML
			beforeFiles: [
				{
					source: "/",
					has: [
						{
							type: "header",
							key: "user-agent",
							value: "(curl|Wget|HTTPie|xh)/.*",
						},
					],
					destination: "/card.txt",
				},
			],
			// Safari and iOS ask for these by convention, whatever the page links
			afterFiles: [
				{
					source: "/apple-touch-icon.png",
					destination: "/apple-icon.png",
				},
				{
					source: "/apple-touch-icon-precomposed.png",
					destination: "/apple-icon.png",
				},
			],
		};
	},
};

export default config;
