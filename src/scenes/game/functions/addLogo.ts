import { k } from "../../../kaplay.ts";
import { timerObj } from "../game.ts";

export function addLogo() {
	const parent = k.add([k.anchor("center"), k.pos(k.center())]);
	parent.add([
		k.sprite("logo"),
		k.anchor("center"),
	]);
	parent.add([
		k.text(`Press "Z" to play`),
		k.anchor("center"),
		k.color(k.BLACK),
		k.pos(0, 60),
	]);

	return {
		...parent,
		exit() {
			return timerObj.tween(parent.pos.y, -100, 0.35, (p) => parent.pos.y = p, k.easings.easeOutQuint);
		},
	};
}
