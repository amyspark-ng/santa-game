import { k } from "../../kaplay.ts";
import { addSanta } from "./entities/santa.ts";

k.scene("game", () => {
	k.setGravity(1400);
	const santa = addSanta();

	// floor
	k.add([
		k.sprite("floor"),
		k.pos(0, k.height()),
		k.area({ scale: k.vec2(1, 0.5) }),
		k.anchor("botleft"),
		k.body({ isStatic: true }),
		k.color(k.BLACK.lerp(k.WHITE, 0.5)),
	]);
});
