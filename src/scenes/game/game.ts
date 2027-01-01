import { k } from "../../kaplay.ts";
import { addSanta } from "./entities/santa.ts";
import { addKrampus } from "./entities/enemies/krampus.ts";
import { addLogo } from "./logo.ts";
import { addHearts } from "./hearts.ts";

k.scene("game", () => {
	k.setGravity(1400);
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

		k.tween(santa.pos.x, k.center().x - 500, 0.35, (p) => santa.pos.x = p, k.easings.easeOutQuint).onEnd(() => {
			santa.canMove = true;
		});

		k.wait(1, () => {
			const krampus = addKrampus(santa);
			krampus.enter().onEnd(() => {
				k.wait(0.5, () => {
					krampus.frame = 1;
					k.tween(krampus.pos.x, k.center().x, 0.35, (p) => krampus.pos.x = p, k.easings.easeOutQuint);
					krampus.throwCoal(10, false).onEnd(() => {
						k.wait(1, () => {
							const goblin = krampus.dashGoblin();
							goblin.pos.x = k.width();
							goblin.pos.y = k.center().y + 300;
							goblin.onEnd(() => {
								krampus.throwCoal(10, true);
							});
						});
					});
				});
			});
		});
	});
});
