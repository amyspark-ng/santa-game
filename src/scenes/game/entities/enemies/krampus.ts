import { k } from "../../../../kaplay.ts";
import { addParticles } from "../../../../utils.ts";
import { timerObj } from "../../game.ts";
import { SantaObj } from "../santa.ts";
import { enemy } from "./enemyComp.ts";

export function addKrampus(santa: SantaObj) {
	const krampus = k.add([
		k.sprite("krampus"),
		k.anchor("center"),
		k.pos(),
		{
			enter() {
				krampus.pos.y = k.center().y - 100;
				krampus.pos.x = k.width() + 100;
				return timerObj.tween(krampus.pos.x, k.width() - 200, 1, (p) => krampus.pos.x = p, k.easings.easeOutQuint);
			},
			throwCoal(this: typeof krampus, times: number, moveKrampus = false) {
				let timesDone = 0;
				const l = timerObj.loop(1, () => {
					timesDone++;
					for (let i = 0; i < k.randi(3, 4); i++) {
						if (moveKrampus) timerObj.tween(krampus.pos.x, santa.pos.x, 0.35, (p) => krampus.pos.x = p, k.easings.easeOutQuint);
						const coal = k.add([
							k.sprite("coal"),
							k.pos(this.pos),
							k.area({ scale: k.vec2(0.8), collisionIgnore: ["coal", "floor"] }),
							k.body({ isStatic: false, gravityScale: 1.5 }),
							k.rotate(0),
							k.anchor("center"),
							k.scale(k.rand(0.75, 1.25)),
							"coal",
							"enemy",
						]);

						const santaMap = k.map(santa.pos.x, 70, k.width() - 70, -1, 1);
						const X_SPEED = k.rand(400, 600) * santaMap;
						coal.jump(k.rand(500, 1000));
						coal.onUpdate(() => {
							coal.pos.x += X_SPEED * k.dt();
						});

						coal.onBeforePhysicsResolve((col) => {
							col.preventResolution();
						});
					}

					if (timesDone > times) {
						l.cancel();
						krampus.trigger("coalEnd");
					}
				});
				return {
					onEnd(action: () => void) {
						const ev = krampus.on("coalEnd", () => {
							ev.cancel();
							action();
						});
						return ev;
					},
				};
			},
			dashGoblin() {
				const goblin = k.add([
					k.sprite("goblin"),
					k.anchor("bot"),
					k.pos(k.center()),
					k.rotate(),
					k.area({ isSensor: true }),
					k.z(1),
					k.color(),
					enemy(),
					"enemy",
					"wall",
				]);

				let timesHit = 0;
				goblin.onCollide((obj) => {
					if (obj == santa) {
						if (santa.dashing) {
							goblin.xSpeed += 0.1;
							timerObj.tween(goblin.pos.x, goblin.pos.x + 400, 0.075, (p) => goblin.pos.x = p);
							k.shake(10);

							timesHit++;
							if (timesHit > 2) {
								goblin.destroy();
								krampus.trigger("goblinEnd");
								addParticles(goblin.pos, k.randi(20, 25));
							}
						}
						else {
							krampus.trigger("goblinEnd");
						}
					}
				});

				return {
					...goblin,
					onEnd(action: () => void) {
						const ev = krampus.on("goblinEnd", () => {
							ev.cancel();
							action();
						});
						return ev;
					},
				};
			},
		},
	]);

	return krampus;
}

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
