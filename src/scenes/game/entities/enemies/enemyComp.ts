import { Comp } from "kaplay";
import GLOBAL_STATE from "../../../../globalState.ts";
import { k } from "../../../../kaplay.ts";
import { GameObj } from "kaplay";

export interface EnemyComp extends Comp {
	xSpeed: number;
}

export function enemy(): EnemyComp {
	return {
		xSpeed: 1,
		id: "enemy",
		require: ["pos"],
		update(this: GameObj) {
			this.pos.x -= GLOBAL_STATE.speed * 400 * this.xSpeed * k.dt();
		},
	};
}
