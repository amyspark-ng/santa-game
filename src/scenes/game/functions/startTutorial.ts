import GLOBAL_STATE from "../../../globalState.ts";
import { k } from "../../../kaplay.ts";
import { addDodger } from "../entities/enemies/dodger.ts";
import { addJumper } from "../entities/enemies/jumpers/jumper.ts";
import { addWall } from "../entities/enemies/wall.ts";
import { SantaObj } from "../entities/santa.ts";
import { timerObj } from "../game.ts";

export function startTutorial(santa: SantaObj) {
	const tutorial = k.add(["tutorial"]);
	santa.canJump = false;
	santa.canDash = false;
	santa.canMove = false;

	timerObj.wait(1, () => {
		const jumper = addJumper();
		jumper.pos.x = k.width();
		jumper.pos.y = k.center().y + 300;
		k.wait(0.1, () => jumper.out());
		let paused = false;
		const ev = k.onUpdate(() => {
			if (Math.abs(jumper.pos.x - santa.pos.x) < 200 && !paused) {
				paused = true;
				k.get("*").forEach((obj) => obj.paused = true);
				santa.canJump = true;

				const rect = k.add([
					k.rect(400, 50, { radius: 10 }),
					k.pos(santa.pos.add(0, -200)),
					k.color(k.BLACK),
					k.anchor("center"),
					k.z(999),
				]);

				const advice = rect.add([
					k.text("Press SPACE to jump", { align: "center" }),
					k.pos(),
					k.color(k.WHITE),
					k.anchor("center"),
					k.z(999),
				]);

				const buttonEv = k.onButtonPress("jump", () => {
					k.get("*").forEach((obj) => obj.paused = false);
					buttonEv.cancel();
					santa.jump();
					rect.destroy();
				});
			}

			if (jumper.pos.x <= 0) {
				ev.cancel();
				k.wait(1, () => tutorial.trigger("dodger"));
			}
		});
	});

	tutorial.on("dodger", () => {
		// add the dodger
		const dodger = addDodger(santa);
		dodger.pos.x = k.width();
		dodger.pos.y = k.center().y - 125;

		let dodgerShoot = false;
		const ev = k.onUpdate(() => {
			if (Math.abs(dodger.pos.x - santa.pos.x) < 10 && !dodgerShoot) {
				dodgerShoot = true;
				k.wait(0.25, () => {
					k.get("*").forEach((obj) => obj.paused = true);

					const rect = k.add([
						k.rect(400, 80, { radius: 10 }),
						k.pos(santa.pos.add(0, -200)),
						k.color(k.BLACK),
						k.anchor("center"),
						k.z(999),
					]);

					const advice = rect.add([
						k.text("hold LEFT or RIGHT to dodge", { align: "center", width: 400 }),
						k.pos(),
						k.color(k.WHITE),
						k.anchor("center"),
						k.z(999),
					]);

					const buttonEv = k.onButtonPress((button) => {
						if (!(button == "left" || button == "right")) return;
						k.get("*").forEach((obj) => obj.paused = false);
						buttonEv.cancel();
						rect.destroy();

						const dir = button == "left" ? -1 : 1;

						// moving
						const ev = k.onUpdate(() => {
							santa.pos.x += santa.xSpeed * dir * k.dt();
						});

						k.wait(0.25, () => {
							ev.cancel();
							santa.canMove = true;
						});
					});
				});
			}

			if (dodger.pos.x <= 0) {
				ev.cancel();
				k.wait(1, () => tutorial.trigger("wall"));
			}
		});
	});

	tutorial.on("wall", () => {
		// add the wall
		const wall = addWall(santa);
		wall.pos.x = k.width();
		wall.pos.y = k.center().y + 300;

		let wallSoon = false;
		const ev = k.onUpdate(() => {
			if (Math.abs(wall.pos.x - santa.pos.x) < 180 && !wallSoon) {
				wallSoon = true;
				k.get("*").forEach((obj) => obj.paused = true);

				const rect = k.add([
					k.rect(400, 80, { radius: 10 }),
					k.pos(santa.pos.add(0, -200)),
					k.color(k.BLACK),
					k.anchor("center"),
					k.z(999),
				]);

				const advice = rect.add([
					k.text("Press Z to DASH", { align: "center", width: 400 }),
					k.pos(),
					k.color(k.WHITE),
					k.anchor("center"),
					k.z(999),
				]);

				const buttonEv = k.onButtonPress((button) => {
					if (!(button == "dash")) return;
					santa.canDash = true;
					k.get("*").forEach((obj) => obj.paused = false);
					buttonEv.cancel();
					rect.destroy();
					santa.dash();
				});
			}

			if (wall.pos.x <= 0) {
				ev.cancel();
			}
		});
	});
}
