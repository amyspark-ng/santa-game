import { k } from "../../kaplay.ts";
import { addSanta } from "./entities/santa.ts";
import { addLogo } from "./functions/addLogo.ts";
import { addHearts } from "./functions/addHearts.ts";
import { GameObj, TimerComp } from "kaplay";
import GLOBAL_STATE from "../../globalState.ts";
import { startTutorial } from "./functions/startTutorial.ts";
import { startSpawning } from "./functions/startSpawning.ts";

export let timerObj = undefined as unknown as GameObj<TimerComp>;
export let progressToBoss = 1;

k.scene("game", () => {
	k.setGravity(1400);
	timerObj = k.add([k.timer()]);
	const santa = addSanta();
	santa.pos.y = k.center().y + 350;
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

		timerObj.tween(santa.pos.x, k.center().x - 250, 0.35, (p) => santa.pos.x = p, k.easings.easeOutQuint).onEnd(() => {
			santa.canMove = true;
			// if (GLOBAL_STATE.gameSave.firstTime) startTutorial(santa);
			startSpawning(santa);
		});
	});
});
