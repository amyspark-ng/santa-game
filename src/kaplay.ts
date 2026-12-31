import kaplay from "kaplay";

export const k = kaplay({
	width: 1280,
	height: 800,
	scale: import.meta.env.DEV ? 0.75 : 1,
	buttons: {
		"left": { "keyboard": ["left", "a"] },
		"right": { "keyboard": ["right", "d"] },
		"jump": { "keyboard": ["up", "w", "space"] },
		"dash": { keyboard: ["shift"] },
		"return": { "keyboard": ["escape", "backspace"] },
		"accept": { keyboard: ["space", "enter"] },
	},
});
