import kaplay from "kaplay";

export const k = kaplay({
	width: 1280,
	height: 800,
	scale: import.meta.env.DEV ? 0.75 : 1,
});
