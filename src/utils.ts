import { Frame, Vec2 } from "kaplay";
import { k } from "./kaplay.ts";

export function addParticles(pos: Vec2, amount: number) {
	const particleSpeed = k.vec2(0, 500);
	const dirtData = k.getSprite("heart")?.data?.frames[0] as Frame;
	const splatter = k.add([
		k.z(999),
		k.pos(pos),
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
	splatter.emit(amount);
	splatter.onEnd(() => splatter.destroy());
}
