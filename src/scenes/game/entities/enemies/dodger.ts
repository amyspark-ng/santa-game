import { k } from "../../../../kaplay.ts";
import { addParticles } from "../../../../utils.ts";
import { SantaObj } from "../santa.ts";
import { enemy } from "./enemyComp.ts";

export function addDodger(santa: SantaObj) {
	const dodger = k.add([
		k.sprite("dodger"),
		k.anchor("bot"),
		k.pos(k.center()),
		k.rotate(),
		k.z(1),
		k.color(),
		enemy(),
		{
			shoot() {
				const spike = k.add([
					k.sprite("spike"),
					k.pos(dodger.pos),
					k.area({ scale: k.vec2(0.75), isSensor: true }),
					k.body({ gravityScale: 1.67 }),
					"enemy",
				]);

				spike.onCollide((obj) => {
					spike.destroy();
					addParticles(spike.pos, k.randi(10, 15));
				});
			},
		},
	]);

	let shoot = false;
	dodger.onUpdate(() => {
		if (Math.abs(dodger.pos.x - santa.pos.x) < 10 && !shoot) {
			shoot = true;
			dodger.shoot();
		}
	});

	return dodger;
}
