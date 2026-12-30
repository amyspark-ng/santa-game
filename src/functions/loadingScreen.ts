import { k } from "../kaplay.ts";

k.onLoading((progress) => {
	k.drawRect({
		width: k.width(),
		height: k.height(),
		color: k.BLACK,
	});

	k.drawText({
		text: `LOADING ${Math.round(progress * 100)}%`,
		pos: k.center(),
		color: k.WHITE,
		anchor: "center",
		font: "lambda",
	});
});
