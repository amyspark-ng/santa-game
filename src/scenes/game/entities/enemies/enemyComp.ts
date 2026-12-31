import { Comp } from "kaplay";
import GLOBAL_STATE from "../../../../globalState.ts";
import { k } from "../../../../kaplay.ts";
import { GameObj } from "kaplay";

export function enemy(): Comp {
	return {
		id: "enemy",
		require: ["pos"],
		update(this: GameObj) {
			this.pos.x -= GLOBAL_STATE.speed * 400 * k.dt();
		},
	};
}
