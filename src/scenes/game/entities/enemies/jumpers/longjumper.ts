import { k } from "../../../../../kaplay.ts";
import { timerObj } from "../../../game.ts";
import { enemy } from "../enemyComp.ts";

export function addLongJumper() {
	const longJumper = k.add([
		k.sprite("longjumper"),
		k.anchor("bot"),
		k.pos(k.center()),
		k.area({ scale: k.vec2(0.9, 0.9), isSensor: true }),
		k.rotate(),
		k.z(1),
		k.scale(1, 0),
		k.color(),
		enemy(),
		"enemy",
		{
			out(this: typeof longJumper) {
				timerObj.tween(0, 1, 0.25, (p) => this.scale.y = p, k.easings.easeOutBack);
			},
		},
	]);

	return longJumper;
}
