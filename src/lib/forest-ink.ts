/**
 * Forest Ink, my base16 scheme, as a shiki theme for code blocks. The
 * palette lives in oku-config (oku.toml, [vars.theme]). Scopes follow the
 * usual base16 mapping, except comments use base04 so they stay readable.
 */
const base = {
	"00": "#0c1410",
	"02": "#1f3025",
	"04": "#7a9e7e",
	"05": "#c2d6ba",
	"08": "#e06c75",
	"09": "#d09040",
	"0A": "#c8b860",
	"0B": "#7ec688",
	"0C": "#5ab5a0",
	"0D": "#6aadcf",
	"0E": "#c595d4",
};

const scopes: [string[], string][] = [
	[["comment", "punctuation.definition.comment"], base["04"]],
	[["variable", "entity.name.tag", "markup.deleted"], base["08"]],
	[
		[
			"constant",
			"constant.numeric",
			"keyword.other.unit",
			"entity.other.attribute-name",
			"variable.parameter",
		],
		base["09"],
	],
	[
		[
			"entity.name.type",
			"entity.name.class",
			"support.type",
			"support.class",
		],
		base["0A"],
	],
	[["string", "markup.inserted", "markup.inline.raw"], base["0B"]],
	[
		["constant.character.escape", "string.regexp", "support.constant"],
		base["0C"],
	],
	[
		["entity.name.function", "support.function", "meta.function-call"],
		base["0D"],
	],
	[["keyword", "storage", "keyword.operator.new"], base["0E"]],
	[["punctuation", "keyword.operator", "meta.brace"], base["05"]],
];

export const forestInk = {
	name: "forest-ink",
	type: "dark" as const,
	colors: {
		"editor.background": base["00"],
		"editor.foreground": base["05"],
		"editor.selectionBackground": base["02"],
	},
	tokenColors: scopes.map(([scope, foreground]) => ({
		scope,
		settings: { foreground },
	})),
};
