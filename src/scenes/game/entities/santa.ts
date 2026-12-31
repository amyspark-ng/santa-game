import { k } from "../../../kaplay.ts";

export function addSanta() {
	const santa = k.add([
		k.sprite("santa"),
		k.anchor("center"),
		k.pos(k.center()),
		k.area(),
		k.body({ gravityScale: 1.67 }),
		k.rotate(),
		k.z(1),
		k.color(),
		{
			canMove: true,
			dash() {},
		},
	]);

	santa.dash = () => {
		santa.canMove = false;
		santa.color = k.RED;
		k.tween(santa.pos.x, santa.pos.x + 300, 0.075, (p) => santa.pos.x = p);
		k.tween(santa.color, k.WHITE, 0.15, (p) => santa.color = p);
		k.wait(0.15, () => santa.canMove = true);
	};

	santa.onGround(() => {
		santa.play("run");
	});

	santa.onButtonPress("left", () => {
		if (santa.getCurAnim()?.name != "run") santa.play("run");
	});

	santa.onButtonPress("right", () => {
		if (santa.getCurAnim()?.name != "run") santa.play("run");
	});

	santa.onButtonDown("right", () => {
		if (!santa.canMove) return;
		santa.pos.x += 10;
	});

	santa.onButtonDown("left", () => {
		if (!santa.canMove) return;
		santa.pos.x -= 10;
	});

	santa.onButtonPress("dash", () => {
		if (!santa.canMove) return;
		santa.dash();
	});

	santa.onButtonPress("jump", () => {
		if (!santa.canMove) return;
		if (!santa.isGrounded()) return;
		santa.jump(900);
	});

	santa.onButtonRelease("jump", () => {
		if (santa.vel.y < 0) {
			santa.vel.y *= 0.5;
		}
	});

	santa.onUpdate(() => {
		if (!santa.isGrounded()) santa.frame = 0;
		santa.pos.x = k.clamp(santa.pos.x, 70, k.width() - 70);
	});

	return santa;
}
