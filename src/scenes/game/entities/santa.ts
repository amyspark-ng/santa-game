import { TimerController } from "kaplay";
import { k } from "../../../kaplay.ts";
import { addParticles } from "../../../utils.ts";
import { timerObj } from "../game.ts";
import { createGameOver } from "../functions/createGameOver.ts";

export function addSanta() {
	const santa = k.add([
		k.sprite("santa"),
		k.anchor("bot"),
		k.pos(k.center()),
		k.area({ scale: k.vec2(0.65), offset: k.vec2(0, -40), isSensor: true }),
		k.body({ gravityScale: 1.67, jumpForce: 1000 }),
		k.rotate(),
		k.z(99),
		k.health(5, 5),
		k.opacity(),
		k.color(),
		{
			xSpeed: 600,
			invincible: false,
			canMove: true,
			canJump: true,
			canDash: true,
			dashing: false,
			dash() {},
			blink() {},
		},
	]);

	let santaDashTween: TimerController;
	santa.dash = () => {
		if (santa.dashing && !santa.dead) return;
		santa.dashing = true;
		santa.canMove = false;
		santa.color = k.RED;
		santaDashTween = timerObj.tween(santa.pos.x, santa.pos.x + 300 * (k.isButtonDown("left") ? -1 : 1), 0.075, (p) => santa.pos.x = p);
		timerObj.tween(santa.color, k.WHITE, 0.15, (p) => santa.color = p);
		timerObj.wait(0.15, () => {
			santa.canMove = true;
			santa.dashing = false;
		});
	};

	santa.blink = () => {
		let times = 0;
		const totalTimes = 5;
		const l = timerObj.loop(0.25 / totalTimes, () => {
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
		santa.pos.x += santa.xSpeed * k.dt();
	});

	santa.onButtonDown("left", () => {
		if (!santa.canMove) return;
		santa.pos.x -= santa.xSpeed * k.dt();
	});

	santa.onButtonPress("dash", () => {
		if (!santa.canMove || santa.dashing || !santa.canDash) return;
		santa.dash();
	});

	santa.onButtonPress("jump", () => {
		if (!santa.canMove || !santa.canJump) return;
		if (!santa.isGrounded()) return;
		santa.jump();
	});

	santa.onButtonRelease("jump", () => {
		if (santa.vel.y < 0) {
			santa.vel.y *= 0.6;
		}
	});

	santa.onCollide("enemy", (enemy) => {
		if (santa.invincible) return;
		if (enemy.is("wall") && santa.dashing) {
			santaDashTween.cancel();
			timerObj.tween(santa.pos.x, santa.pos.x + 100, 0.075, (p) => santa.pos.x = p);
			return;
		}
		santa.hp--;
	});

	santa.onHurt(() => {
		const hurtHeart = k.get("heart").find((heart) => heart.i == santa.hp);
		if (!hurtHeart) return;
		hurtHeart.frame = 1;
		k.wait(0.25, () => {
			k.shake(k.vec2(25, 0));
			hurtHeart?.destroy();
			addParticles(hurtHeart.pos, k.randi(10, 15));
		});

		// if santa is dead now, don't do the hurt animation, just straight up kill him
		if (santa.hp == 0) return;
		santa.invincible = true;
		k.get("*", { liveUpdate: true }).forEach((obj) => {
			obj.paused = true;
		});

		k.wait(0.25, () => {
			santa.blink();
			k.get("*", { liveUpdate: true }).forEach((obj) => {
				obj.paused = false;
				k.wait(0.75, () => santa.invincible = false);
			});
		});
	});

	santa.onUpdate(() => {
		if (!santa.isGrounded()) santa.frame = 0;
		if (!santa.dead) santa.pos.x = k.clamp(santa.pos.x, 70, k.width() - 70);
	});

	santa.onDeath(() => {
		k.get("*").forEach((obj) => {
			obj.paused = true;
			santa.frame = 0;
			k.wait(0.5, () => {
				santa.paused = false;
				santa.collisionIgnore = ["*"];
				santa.anchor = "center";
				santa.jump(1500);
				k.tween(santa.angle, -180, 1, (p) => santa.angle = p, k.easings.easeOutQuint);
				santa.vel.x = -500;

				k.wait(1, () => {
					createGameOver(); // this is really awkward
				});
			});
		});
	});

	return santa;
}

export type SantaObj = ReturnType<typeof addSanta>;
