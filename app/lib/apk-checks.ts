/**
 * Results of our own static check of each app's Android file: opened the app's
 * public download page, saved the APK it offered, and read its package name,
 * version and signing certificate. Nothing was installed or run.
 *
 * All 28 files carried the same certificate ("lamislot", SHA-256
 * 5cbb225fff2ab9db2ce018bcbadbd378151f7ed8fcbd3ec9dbeae6cc1ca8eeea), requested
 * the same nine permissions and came from the same download host.
 * To add an app, repeat the check first. Never add a row from a listing alone.
 */
export const APK_CHECKED = "24 December 2026";

export type ApkCheck = {
  name: string;
  packageName: string;
  version: string;
  /** Site whose public page served the file. */
  site: string;
  /** Matches the slug in PLATFORMS when the app has a page here. */
  slug?: string;
};

export const APK_CHECKS: ApkCheck[] = [
  { name: "Yono Arcade", packageName: "com.arcade.games.yo", version: "1.2.1", site: "yonoarcade.com" },
  { name: "101z", packageName: "com.lol.seize.games", version: "1.2.1", site: "101z18.com", slug: "101z" },
  { name: "123 Rummy", packageName: "com.rummy.games.ott", version: "1.0.1", site: "123rummy2.com", slug: "123-rummy" },
  { name: "Bingo 101", packageName: "com.bingo.slots.game", version: "1.2.2", site: "bingo101.com" },
  { name: "Boss Rummy", packageName: "com.boss.rummy.games", version: "1.1.0", site: "bossrummyv.com" },
  { name: "Cash Rummy", packageName: "com.cash.rmy.offcial", version: "1.0.2", site: "cashrummy99.com", slug: "cash-rummy" },
  { name: "Club INR", packageName: "com.club.inr.games", version: "1.1.3", site: "clubinrsvip1.net", slug: "club-inr" },
  { name: "DhanGame", packageName: "com.dhan.fun.games", version: "1.0.6", site: "dhanwinplay.com", slug: "dhangame" },
  { name: "Gold Rummy", packageName: "com.oficl.gdrmy.games", version: "1.0.5", site: "goldrummy20.com", slug: "gold-rummy" },
  { name: "Jaiho Arcade", packageName: "com.jaiho.fun.games", version: "1.1.8", site: "jaihoarcade48.com" },
  { name: "Jaiho Play", packageName: "com.jaiho.play.games", version: "1.0.3", site: "jaihoplay17.com", slug: "jaiho-play" },
  { name: "Jaiho Spin", packageName: "com.jaiho.spins.fun", version: "1.1.8", site: "jaihospinss.com" },
  { name: "Jeet Spin", packageName: "com.jeetsp.game.joys", version: "1.0.3", site: "jeetspin26.com", slug: "jeet-spin" },
  { name: "Joy Rummy", packageName: "com.joy.rummy.games", version: "1.1.0", site: "joyrummyup.com" },
  { name: "KKK Rummy (installs as Saga Slots)", packageName: "com.joysaga.slots.games", version: "1.1.6", site: "sagaslots22.com", slug: "kkk-rummy" },
  { name: "Maha Games", packageName: "com.funplay.games.maha", version: "1.2.2", site: "mahagames49.com" },
  { name: "MBM Bet", packageName: "com.mbm.game.ag", version: "1.3.0", site: "mbmbet21.com" },
  { name: "Money Rummy", packageName: "com.mon.rum.games", version: "1.0.4", site: "moneyrummyd.com", slug: "money-rummy" },
  { name: "Rummy 91", packageName: "com.rmyno.free.games", version: "1.1.8", site: "rummy91q.bet", slug: "rummy-91" },
  { name: "Rush Gala", packageName: "com.rush.gala.games", version: "1.0.1", site: "rushgala.club", slug: "rush-gala" },
  { name: "Spin Dost", packageName: "com.dost.games.spi", version: "1.0.1", site: "spindostagentagent.com", slug: "spin-dost" },
  { name: "Spin Gold", packageName: "com.spin.glg.games", version: "1.2.1", site: "spingoldvipagent.cc" },
  { name: "Spin Rummy", packageName: "com.spin.games.rmy", version: "1.0.2", site: "spinrummy.cx", slug: "spin-rummy" },
  { name: "Spin Winner", packageName: "com.spin.winner.game", version: "1.2.3", site: "spinwinneree.com" },
  { name: "VIP Rummy", packageName: "com.vip.rmy.jgame", version: "1.0.3", site: "viprummy6.com", slug: "vip-rummy" },
  { name: "Win Rummy", packageName: "com.winrmy.joy.games", version: "1.0.5", site: "winrummy43.com", slug: "win-rummy" },
  { name: "Yn 777", packageName: "com.ynsss.slot.games", version: "1.1.7", site: "y754.com" },
  { name: "Yono 777", packageName: "com.yono.ssseven.game", version: "1.3.2", site: "yono777refer2026.com", slug: "yono-777" },
];

export function getApkCheck(slug: string): ApkCheck | undefined {
  return APK_CHECKS.find((a) => a.slug === slug);
}
