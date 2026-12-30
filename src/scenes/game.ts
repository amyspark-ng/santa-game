import { k } from "../kaplay.ts";

k.scene("game", () => {
	k.debug.log("hello from game!!");

	k.add([
		k.sprite("santa"),
		k.anchor("center"),
		k.pos(k.center()),
	]);
});
