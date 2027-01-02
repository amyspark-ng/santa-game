import { k } from "../../../kaplay.ts";
import { addBiter } from "../entities/enemies/biter.ts";
import { addDodger } from "../entities/enemies/dodger.ts";
import { addBigJumper } from "../entities/enemies/jumpers/bigjumper.ts";
import { addJumper } from "../entities/enemies/jumpers/jumper.ts";
import { addLongJumper } from "../entities/enemies/jumpers/longjumper.ts";
import { addWall } from "../entities/enemies/wall.ts";
import { SantaObj } from "../entities/santa.ts";
import { progressToBoss, timerObj } from "../game.ts";

const frequencyFromProgress = () => 1.5 + k.rand(1, 3) * (progressToBoss / 2) / 2;

export function startSpawning(santa: SantaObj) {
	let lastEnemyName = "";

	const enemies = {
		"jumper": addJumper,
		"bigjumper": addBigJumper,
		"longjumper": addLongJumper,
		"biter": addBiter,
		"dodger": addDodger,
		"wall": addWall,
	};

	let timer = 0;
	timerObj.onUpdate(() => {
		const BASE_FREQUENCy = k.rand(1.5, 3.5);
		timer += k.dt();

		// add a random jumper
		if (timer > BASE_FREQUENCy / frequencyFromProgress()) {
			timer = 0;
			const name = k.choose(Object.keys(enemies));
			lastEnemyName = lastEnemyName;
			const enemy = enemies[name](santa);
			enemy.pos.x = k.width();
			enemy.pos.y = k.center().y + 300;
			if (enemy.out) enemy.out();
		}
	});
}
