import { k } from "../../../../../kaplay.ts";
import { timerObj } from "../../../game.ts";
import { enemy } from "../enemyComp.ts";

export function addJumper() {
	const jumper = k.add([
		k.sprite("jumper"),
		k.anchor("bot"),
		k.pos(k.center()),
		k.area({ isSensor: true }),
		k.rotate(),
		k.z(1),
		k.scale(1, 0),
		k.color(),
		enemy(),
		"enemy",
		{
			out(this: typeof jumper) {
				timerObj.tween(0, 1, 0.25, (p) => this.scale.y = p, k.easings.easeOutBack);
			},
		},
	]);

	return jumper;
}
