import { k } from "../../kaplay.ts";
import { addSanta } from "./entities/santa.ts";
import { addKrampus } from "./entities/enemies/krampus.ts";
import { addLogo } from "./logo.ts";
import { addHearts } from "./hearts.ts";
import { GameObj, TimerComp } from "kaplay";
import { addBigJumper } from "./entities/enemies/jumpers/bigjumper.ts";
import { addJumper } from "./entities/enemies/jumpers/jumper.ts";
import { addLongJumper } from "./entities/enemies/jumpers/longjumper.ts";
import { addBiter } from "./entities/enemies/biter.ts";

export let timerObj = undefined as unknown as GameObj<TimerComp>;

k.scene("game", () => {
	k.setGravity(1400);
	timerObj = k.add([k.timer()]);
	const santa = addSanta();
	santa.pos.y = k.center().y + 220;
	santa.pos.x = k.center().x - 500;
	santa.canMove = false;
	santa.pos.x = k.center().x;

	// floor
	k.add([
		k.sprite("floor"),
		k.pos(0, k.height()),
		k.area({ scale: k.vec2(1, 0.5) }),
		k.anchor("botleft"),
		k.z(0),
		k.body({ isStatic: true }),
		k.color(k.BLACK.lerp(k.WHITE, 0.5)),
		"floor",
	]);

	const logo = addLogo();
	const dashStart = k.onButtonPress("dash", () => {
		logo.exit();
		k.trigger("start", "a");
		dashStart.cancel();
	});

	k.add(["a"]).on("start", () => {
		addHearts();

		timerObj.tween(santa.pos.x, k.center().x - 500, 0.35, (p) => santa.pos.x = p, k.easings.easeOutQuint).onEnd(() => {
			santa.canMove = true;
		});

		timerObj.wait(1, () => {
			// const jumper = addJumper();
			// jumper.pos.x = k.width();
			// jumper.pos.y = k.center().y + 300;
			// jumper.out();

			// k.wait(1, () => {
			// 	const bigjumper = addBigJumper();
			// 	bigjumper.pos.x = k.width();
			// 	bigjumper.pos.y = k.center().y + 300;
			// 	bigjumper.out();

			// 	k.wait(1, () => {
			// 		const longJumper = addLongJumper();
			// 		longJumper.pos.x = k.width();
			// 		longJumper.pos.y = k.center().y + 300;
			// 		longJumper.out();
			// 	});
			// });

			// biter
			timerObj.loop(1, () => {
				const biter = addBiter();
				biter.pos.x = k.width();
				biter.pos.y = k.center().y + 300;
				k.wait(0.25, () => {
					biter.open();
				});
			});

			// const krampus = addKrampus(santa);
			// krampus.enter().onEnd(() => {
			// 	timerObj.wait(0.5, () => {
			// 		krampus.frame = 1;
			// 		timerObj.tween(krampus.pos.x, k.center().x, 0.35, (p) => krampus.pos.x = p, k.easings.easeOutQuint);
			// 		krampus.throwCoal(10, false).onEnd(() => {
			// 			timerObj.wait(1, () => {
			// 				const goblin = krampus.dashGoblin();
			// 				goblin.pos.x = k.width();
			// 				goblin.pos.y = k.center().y + 300;
			// 				goblin.onEnd(() => {
			// 					krampus.throwCoal(10, true);
			// 				});
			// 			});
			// 		});
			// 	});
			// });
		});
	});
});
