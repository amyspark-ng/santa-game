import { k } from "../../../kaplay.ts";

export function createGameOver() {
	const screen = k.add([
		k.sprite("gameover"),
		k.pos(0, -k.height()),
		k.stay(),
		k.timer(),
	]);

	k.tween(screen.pos.y, 0, 1, (p) => screen.pos.y = p, k.easings.easeOutBounce);

	k.onButtonPress("dash", () => {
		k.go("game");
		screen.tween(screen.pos.y, -k.height(), 0.5, (p) => screen.pos.y = p, k.easings.easeOutQuint).onEnd(() => {
			screen.destroy();
		});
	});
}
