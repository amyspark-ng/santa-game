import { Comp } from "kaplay";
import GLOBAL_STATE from "../../../../globalState.ts";
import { k } from "../../../../kaplay.ts";
import { GameObj } from "kaplay";

export interface EnemyComp extends Comp {
	xSpeed: number;
	probability: number;
	out?: () => void;
}

export function enemy(): EnemyComp {
	return {
		xSpeed: 1,
		probability: 40,
		id: "enemy",
		require: ["pos"],
		update(this: GameObj) {
			this.pos.x -= GLOBAL_STATE.speed * 800 * this.xSpeed * k.dt();
		},
	};
}
