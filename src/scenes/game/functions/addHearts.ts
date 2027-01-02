import { k } from "../../../kaplay.ts";
import { timerObj } from "../game.ts";

export function addHearts() {
	// hearts
	for (let i = 0; i < 5; i++) {
		const heart = k.add([
			k.sprite("heart"),
			k.pos(80 + 100 * i, 80),
			k.anchor("center"),
			k.z(0),
			"heart",
			{
				i,
			},
		]);

		timerObj.tween(-100, 80, 0.35 + 0.35 * i, (p) => heart.pos.y = p, k.easings.easeOutQuint);
	}
}
