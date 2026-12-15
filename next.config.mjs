/** @type {import("next").NextConfig} */
const config = {
	reactStrictMode: true,
	// lets `next dev` serve its scripts to other machines on the tailnet
	allowedDevOrigins: ["**.ts.net"],
};

export default config;
