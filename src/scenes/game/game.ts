import { Frame } from "kaplay";
import { k } from "../../kaplay.ts";
import { addJumper } from "./entities/enemies/jumper.ts";
import { addSanta } from "./entities/santa.ts";
import { addDodger } from "./entities/enemies/dodger.ts";
import { addParticles } from "../../utils.ts";
import { addWall } from "./entities/enemies/wall.ts";

k.scene("game", () => {
	k.setGravity(1400);
	const santa = addSanta();
	santa.pos.y = k.center().y + 200;
	santa.pos.x = k.center().x - 500;

	// floor
	k.add([
		k.sprite("floor"),
		k.pos(0, k.height()),
		k.area({ scale: k.vec2(1, 0.5) }),
		k.anchor("botleft"),
		k.z(0),
		k.body({ isStatic: true }),
		k.color(k.BLACK.lerp(k.WHITE, 0.5)),
	]);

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
	}

	// const jumper = addJumper();
	// jumper.pos.x = k.width();
	// jumper.pos.y = k.center().y + 300;
	// k.wait(k.rand(0.1, 0.5), () => jumper.out());

	// const dodger = addDodger(santa);
	// dodger.pos.x = k.width();
	// dodger.pos.y = k.center().y - 125;

	const wall = addWall(santa);
	wall.pos.x = k.width();
	wall.pos.y = k.center().y + 300;

	santa.onHurt(() => {
		const hurtHeart = k.get("heart").find((heart) => heart.i == santa.hp);
		if (!hurtHeart) return;
		hurtHeart.frame = 1;
		k.wait(0.25, () => {
			k.shake(k.vec2(25, 0));
			hurtHeart?.destroy();
			addParticles(hurtHeart.pos, k.randi(10, 15));
		});
	});
});
