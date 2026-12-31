import { k } from "../../../../kaplay.ts";
import { addParticles } from "../../../../utils.ts";
import { SantaObj } from "../santa.ts";
import { enemy } from "./enemyComp.ts";

export function addWall(santa: SantaObj) {
	const wall = k.add([
		k.sprite("wall"),
		k.anchor("bot"),
		k.pos(k.center()),
		k.rotate(),
		k.area({ isSensor: true }),
		k.z(1),
		k.color(),
		enemy(),
		"enemy",
		"wall",
	]);

	wall.onCollide((obj) => {
		if (obj == santa && santa.dashing) {
			wall.destroy();
			k.shake(10);
			addParticles(wall.pos, k.randi(20, 25));
		}
	});

	return wall;
}
