import { TimerController } from "kaplay";
import { k } from "../../../kaplay.ts";
import { addParticles } from "../../../utils.ts";

export function addSanta() {
	const santa = k.add([
		k.sprite("santa"),
		k.anchor("center"),
		k.pos(k.center()),
		k.area({ scale: k.vec2(0.75), isSensor: true }),
		k.body({ gravityScale: 1.67 }),
		k.rotate(),
		k.z(99),
		k.health(5, 5),
		k.opacity(),
		k.color(),
		{
			invincible: false,
			canMove: true,
			dashing: false,
			dash() {},
			blink() {},
		},
	]);

	let santaDashTween: TimerController;
	santa.dash = () => {
		santa.dashing = true;
		santa.canMove = false;
		santa.color = k.RED;
		santaDashTween = k.tween(santa.pos.x, santa.pos.x + 300, 0.075, (p) => santa.pos.x = p);
		// TODO: make some way so that every tween loop and wait is pausable by doing k.get("*") or do some pauseEverything() that pauses everything including timers
		// maybe make a global object that is a timer and do something like getTimer().tween()
		k.tween(santa.color, k.WHITE, 0.15, (p) => santa.color = p);
		k.wait(0.15, () => {
			santa.canMove = true;
			santa.dashing = false;
		});
	};

	santa.blink = () => {
		let times = 0;
		const totalTimes = 5;
		const l = k.loop(0.25 / totalTimes, () => {
			if (santa.opacity == 0) santa.opacity = 1;
			else if (santa.opacity == 1) santa.opacity = 0;
			if (times > totalTimes) {
				santa.opacity = 1;
				l.cancel();
			}
			times++;
		});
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
		if (!santa.canMove || santa.dashing) return;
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

	santa.onCollide("enemy", (enemy) => {
		if (santa.invincible) return;
		if (enemy.is("wall") && santa.dashing) {
			santaDashTween.cancel();
			k.tween(santa.pos.x, santa.pos.x + 100, 0.075, (p) => santa.pos.x = p);
			return;
		}
		santa.hp--;
		if (santa.hp == 0) santa.trigger("death");
	});

	santa.onHurt(() => {
		santa.invincible = true;
		k.get("*", { liveUpdate: true }).forEach((obj) => {
			obj.paused = true;
		});

		k.wait(0.25, () => {
			santa.blink();
			k.get("*", { liveUpdate: true }).forEach((obj) => {
				obj.paused = false;
				k.wait(0.5, () => santa.invincible = false);
			});
		});

		const hurtHeart = k.get("heart").find((heart) => heart.i == santa.hp);
		if (!hurtHeart) return;
		hurtHeart.frame = 1;
		k.wait(0.25, () => {
			k.shake(k.vec2(25, 0));
			hurtHeart?.destroy();
			addParticles(hurtHeart.pos, k.randi(10, 15));
		});
	});

	santa.onUpdate(() => {
		if (!santa.isGrounded()) santa.frame = 0;
		santa.pos.x = k.clamp(santa.pos.x, 70, k.width() - 70);
	});

	santa.onDeath(() => {
		// TODO: pause everything, santa jumps and then the game over screen jumps from top to down like deltarune screen maybe? santa machacado
		k.get("*", { liveUpdate: true }).forEach((obj) => {
			obj.paused = true;
			santa.frame = 0;
		});
	});

	return santa;
}

export type SantaObj = ReturnType<typeof addSanta>;
