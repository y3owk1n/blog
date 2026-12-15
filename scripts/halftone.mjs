// Turns a portrait photo into the halftone SVGs in public/images.
//
//   node scripts/halftone.mjs photo.png public/images/portrait 8
//
// writes portrait-light.svg (ink dots) and portrait-dark.svg (light
// dots). The photo should sit on a black or clear backdrop, which is
// dropped. Needs Playwright, which is not a dependency, so add it for
// the run (pnpm add -D playwright) and remove it after.
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const [src, outBase, step = "8"] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage();
const data = `data:image/png;base64,${readFileSync(src).toString("base64")}`;
const res = await p.evaluate(
	async ({ data, step }) => {
		const img = new Image();
		img.src = data;
		await img.decode();
		const c = document.createElement("canvas");
		c.width = img.width;
		c.height = img.height;
		const x = c.getContext("2d");
		x.drawImage(img, 0, 0);
		const d = x.getImageData(0, 0, c.width, c.height).data;
		const lum = (i, j) => {
			const k = (j * c.width + i) * 4;
			return d[k + 3] < 128
				? -1
				: (0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2]) / 255;
		};
		// backdrop = dark or clear pixels reachable from the edge
		const W = c.width,
			H = c.height,
			bgm = new Uint8Array(W * H),
			q = [];
		const dark = (i, j) => {
			const L = lum(i, j);
			return L < 0 || L < 0.1;
		};
		for (let i = 0; i < W; i++) {
			q.push([i, 0], [i, H - 1]);
		}
		for (let j = 0; j < H; j++) {
			q.push([0, j], [W - 1, j]);
		}
		while (q.length) {
			const [i, j] = q.pop();
			if (
				i < 0 ||
				j < 0 ||
				i >= W ||
				j >= H ||
				bgm[j * W + i] ||
				!dark(i, j)
			)
				continue;
			bgm[j * W + i] = 1;
			q.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]);
		}
		const dots = [];
		for (let j = 0, row = 0; j < c.height; j += step, row++) {
			for (let i = ((row % 2) * step) / 2; i < c.width; i += step) {
				// average a cell
				let s = 0,
					n = 0,
					bg = 0;
				for (let v = 0; v < step; v += 2)
					for (let u = 0; u < step; u += 2) {
						const xi = Math.max(
								0,
								Math.min(W - 1, Math.floor(i + u - step / 2))
							),
							yj = Math.min(H - 1, Math.floor(j + v));
						if (bgm[yj * W + xi]) bg++;
						else {
							s += lum(xi, yj);
							n++;
						}
					}
				if (n < bg) continue; // backdrop or outside the circle
				dots.push([i, j + step / 2, s / n]);
			}
		}
		return { w: c.width, h: c.height, dots };
	},
	{ data, step: Number(step) }
);
await b.close();
const r = Number(step) * 0.56;
const Ls = res.dots.map((d) => d[2]).sort((a, b) => a - b);
const lo = Ls[Math.floor(Ls.length * 0.03)],
	hi = Ls[Math.floor(Ls.length * 0.98)];
const lev = (L) => Math.max(0, Math.min(1, (L - lo) / (hi - lo)));
const xs = res.dots.map((d) => d[0]),
	ys = res.dots.map((d) => d[1]);
const pad = Number(step);
const vb = [
	Math.min(...xs) - pad,
	Math.min(...ys) - pad,
	Math.max(...xs) - Math.min(...xs) + 2 * pad,
	Math.max(...ys) - Math.min(...ys) + 2 * pad,
].map((v) => Math.round(v));
for (const [name, color, dark] of [
	["light", "#1b2220", false],
	["dark", "#e3e8e5", true],
]) {
	const circles = res.dots
		.map(([cx, cy, L]) => {
			const t = dark ? lev(L) : 1 - lev(L); // ink where the photo is dark, or light in dark mode
			const rad =
				r *
				Math.sqrt(0.03 + 0.97 * Math.max(0, Math.min(1, t ** 1.25)));
			return rad < 0.5
				? ""
				: `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rad.toFixed(2)}"/>`;
		})
		.join("");
	writeFileSync(
		`${outBase}-${name}.svg`,
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(" ")}" fill="${color}">${circles}</svg>`
	);
}
console.log(res.dots.length, "dots");
