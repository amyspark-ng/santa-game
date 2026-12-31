import { Frame } from "kaplay";
import { k } from "../../kaplay.ts";
import { addJumper } from "./entities/enemies/jumper.ts";
import { addSanta } from "./entities/santa.ts";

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
			k.area({ scale: k.vec2(1, 0.5) }),
			k.anchor("center"),
			k.z(0),
			k.body({ isStatic: true }),
			"heart",
			{
				i,
			},
		]);
	}

	const jumper = addJumper();
	jumper.pos.x = k.width();
	jumper.pos.y = k.center().y + 300;
	k.wait(k.rand(0.1, 0.5), () => jumper.out());

	santa.onHurt(() => {
		const hurtHeart = k.get("heart").find((heart) => heart.i == santa.hp);
		if (!hurtHeart) return;
		hurtHeart.frame = 1;
		k.wait(0.25, () => {
			k.shake(k.vec2(25, 0));
			hurtHeart?.destroy();
			const particleSpeed = k.vec2(0, 500);
			const dirtData = k.getSprite("heart")?.data?.frames[0] as Frame;
			const splatter = k.add([
				k.z(2),
				k.pos(hurtHeart.pos),
				k.particles({
					max: 20,
					speed: [particleSpeed.x, particleSpeed.y],
					acceleration: [particleSpeed.scale(2), particleSpeed.scale(2)],
					lifeTime: [2, 4],
					colors: [k.WHITE],
					opacities: [1.0],
					scales: [0.25],
					angle: [90, 0],
					texture: dirtData.tex,
					quads: [dirtData.q],
				}, {
					lifetime: 5,
					rate: 0,
					direction: -90,
					spread: 30,
					position: k.vec2(),
				}),
			]);
			splatter.emit(k.randi(10, 15));
			splatter.onEnd(() => splatter.destroy());
		});
	});
});
