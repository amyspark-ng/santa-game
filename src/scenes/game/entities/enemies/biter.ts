import { k } from "../../../../kaplay.ts";
import { timerObj } from "../../game.ts";
import { enemy } from "./enemyComp.ts";

export function addBiter() {
	const biter = k.add([
		k.anchor("bot"),
		k.pos(k.center()),
		k.z(1),
		enemy(),
		"enemy",
		{
			open(this: typeof biter) {
				timerObj.tween(0.25, k.rand(0.95, 1.3), 0.25, (p) => jaw.scale.y = p, k.easings.easeOutElastic);
			},
		},
	]);

	biter.add([
		k.sprite("biterbot"),
		k.anchor("bot"),
		k.area({ isSensor: true, scale: k.vec2(1, 0.8) }),
		k.pos(),
		"enemy",
	]);

	const jaw = biter.add([
		k.sprite("biterjaw"),
		k.scale(1, 0.25),
		k.anchor("bot"),
	]);

	const top = biter.add([
		k.sprite("bitertop"),
		k.anchor("bot"),
		k.pos(),
		k.area({ isSensor: true, scale: k.vec2(1, 0.9) }),
		"enemy",
		{
			update(this: typeof top) {
				this.pos.y = -(jaw.height * jaw.scale.y) + 20;
			},
		},
	]);

	return biter;
}
