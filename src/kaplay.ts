import kaplay from "kaplay";

export const k = kaplay({
	width: 1280,
	height: 800,
	scale: import.meta.env.DEV ? 0.75 : 1,
	buttons: {
		"left": { "keyboard": ["left"] },
		"right": { "keyboard": ["right"] },
		"jump": { "keyboard": ["up", "space"] },
		"dash": { keyboard: ["shift", "z"] },
		"return": { "keyboard": ["escape", "backspace"] },
	},
});
