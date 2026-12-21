// Registry of similarly-branded game platforms from the same visual
// "network" as Yono Arcade. Names come directly from the source asset
// filenames (or the logo artwork itself for two mislabeled duplicates) —
// nothing here is inferred or invented. Category is a mechanical keyword
// match on the name, used only for internal grouping (never shown as
// repeated prose). Each `description` is hand-written and unique per
// platform — describing what the name/icon itself suggests, hedged as
// unverified, never a fill-in-the-blank sentence.
//
// downloadUrl points to each platform's own site/agent link, provided
// directly by the site owner. These are external, third-party
// destinations we have not independently verified — every card using
// one is marked as an external link (new tab, rel=nofollow noopener
// noreferrer) rather than presented as something this site vouches for.
// Entries with no downloadUrl fall back to the internal guide page.
//
// These are NOT confirmed to be built by the same developer as Yono
// Arcade. Every inner page says so explicitly.

export type PlatformCategory =
  | "Rummy"
  | "Slots"
  | "Spin"
  | "Bingo"
  | "Betting"
  | "Arcade"
  | "Jackpot"
  | "Games";

/** One accent color per category so the grid reads at a glance, not just via the filter pill text. */
export const CATEGORY_COLORS: Record<PlatformCategory, string> = {
  Rummy: "var(--color-cyan-400)",
  Slots: "var(--color-coin-400)",
  Spin: "var(--color-magenta-400)",
  Bingo: "var(--color-violet-400)",
  Betting: "var(--color-danger-400)",
  Arcade: "var(--color-mint-400)",
  Jackpot: "var(--color-coin-500)",
  Games: "var(--color-ink-200)",
};

export type Platform = {
  slug: string;
  name: string;
  image: string;
  /** Optional 16:9 featured image shown under the page header. Only set when one exists. */
  heroImage?: string;
  heroImageAlt?: string;
  category: PlatformCategory;
  /** Unique, hand-written short description — never templated. */
  description: string;
  /** External download/agent link, if provided. Unverified third party. */
  downloadUrl?: string;
  /** Not yet released — hides the Download CTA in favor of a countdown, and
   *  excludes the entry from the promo codes grid until it actually exists. */
  comingSoon?: boolean;
  /** ISO 8601 timestamp (with offset) for comingSoon entries only. */
  releaseDate?: string;
  /** Optional link to a full blog write-up (bonus/promo code details, etc). */
  blogHref?: string;
  /** What a Google Play search for the name showed (see PLAY_CHECKED). */
  playCheck?: string;
  /** Just went live — keeps a launch-spotlight card in the homepage's
   *  coming-soon slot (no countdown, real download CTA) for a short window
   *  after launch instead of disappearing straight into the grid. Owner
   *  removes this flag by hand once the launch news is no longer novel. */
  justLaunched?: boolean;
};

/** Date of the Google Play checks recorded in `playCheck`. */
export const PLAY_CHECKED = "28 September 2026";

function categorize(name: string): PlatformCategory {
  const n = name.toLowerCase();
  if (n.includes("rummy")) return "Rummy";
  if (n.includes("bingo")) return "Bingo";
  if (n.includes("jackpot")) return "Jackpot";
  if (n.includes("arcade")) return "Arcade";
  if (n.includes("bet")) return "Betting";
  if (n.includes("slot")) return "Slots";
  if (n.includes("spin")) return "Spin";
  return "Games";
}

/** SEO title formula requested for every inner page: "{Name} Download APK, Promo Code & Guide" */
export function targetKeyword(name: string): string {
  return `${name} Download APK, Promo Code & Guide`;
}

// PHASE 3 WAVE 1 (see phase3/ALLYONOARCADE_COM_WAVE1_IMPLEMENTATION.md): 51 of the
// original 57 entries were removed here — every unassigned-brand entry that carried
// zero recorded GSC clicks/impressions across the full three-month Phase 2 window,
// per phase2/PORTFOLIO_WIDE_FINAL_DISPOSITION.md §16 Wave 1 and the confirmed-zero-signal
// list in phase2/ALLYONOARCADE_COM_PHASE2_DISPOSITION.md §7 row 8. The 6 remaining
// entries (101z, Club INR, DhanGame, Rummy 91, Win Rummy, Yono 777) were each confirmed
// to carry real GSC signal, or are themselves held pending cross-domain coordination
// (DhanGame, Win Rummy) — see phase3/HIGH_EQUITY_MIGRATION_HOLD.md — and are therefore
// explicitly NOT removed by this pass.
const RAW_PLATFORMS: {
  name: string;
  image: string;
  heroImage?: string;
  heroImageAlt?: string;
  description: string;
  downloadUrl?: string;
  comingSoon?: boolean;
  releaseDate?: string;
  blogHref?: string;
  playCheck?: string;
  justLaunched?: boolean;
}[] = [
  {
    name: "101z",
    playCheck: "Not listed. Search results showed only unrelated apps.",
    image: "/images/platforms/101z.webp",
    description:
      "101z pairs a short, code-like name with the same green-diamond icon style as its network — this page covers the 101z APK download and what we've verified about its promo codes.",
    downloadUrl: "https://101z19.com/?code=398FMU1E4UC&t=1781948650",
  },
  {
    name: "Club INR",
    playCheck: "Not listed. Search results showed only unrelated apps.",
    image: "/images/platforms/club-inr.webp",
    description:
      "Club INR names its currency directly, pointing at a real-money games app rather than one specific title — see our Club INR download and promo code notes.",
    downloadUrl: "https://clubinr2.top/?code=WZJ9KYQMY2X&t=1781949863",
  },
  {
    name: "DhanGame",
    playCheck: "Not listed. Two lookalikes use the name: AA Dhan Game (RAHAMAN FOOD WORKS PRIVATE LIMITED) and Dhan Game (muhammad Arshad).",
    image: "/images/platforms/dhangame.webp",
    description:
      "DhanGame pairs a crown-and-slot-reel icon with “Dhan” — Hindi for wealth — for its branding; here's the DhanGame APK download and what we've verified about its welcome bonus and promo codes.",
    downloadUrl: "https://dhanwinplay.com/?code=L2VRQRRF2UK&t=1784778249",
    blogHref: "/blog/dhangame-promo-code-bonus-guide",
  },
  {
    name: "Rummy 91",
    playCheck: "Not listed by this operator. Four lookalikes named Rummy 91 come from DAYALA TECH ENTERPRISES, DROPTI EDUCATION ACADEMY, Ridhi siddhi enterprise and 3NEX GLOBAL INDIA PRIVATE LIMITED.",
    image: "/images/platforms/rummy-91.webp",
    description:
      "Rummy 91 pairs the rummy format with India's international dialing code — this guide covers its download and promo code activity.",
    downloadUrl: "https://www.rummy91q.bet/?code=UXT67QH88MK&t=1781963162",
  },
  {
    name: "Win Rummy",
    playCheck: "Not listed. Search results showed only unrelated apps.",
    image: "/images/platforms/win-rummy.webp",
    description:
      "Win Rummy pairs an outcome-focused name with a crown-and-card-suit icon similar to others in this family — here's the Win Rummy APK download and what we've verified about its promo codes.",
    downloadUrl: "https://www.winrummy10.com/?code=8JT9D83WCC3&t=1785293043",
    blogHref: "/blog/win-rummy-apk-download",
  },
  {
    name: "Yono 777",
    playCheck: "Not listed. Searches return unrelated 777 casino apps.",
    image: "/images/platforms/yono-777.webp",
    description:
      "Yono 777 combines the Yono name with the classic slots jackpot number — this guide covers its APK download and promo code status.",
    downloadUrl: "https://yononewgames.vip/?code=SCHFQRY8DAS",
    blogHref: "/blog/yono-777-apk-download",
  },
  {
    name: "Gold Rummy",
    playCheck: "Not listed. Search results showed only unrelated apps.",
    image: "/images/platforms/gold-rummy.png",
    description:
      "Gold Rummy launched August 19, 2026 — here's the Gold Rummy APK download. No welcome bonus or promo code has been announced yet, and this page will update once that's confirmed.",
    downloadUrl: "https://goldrummy20.com/?code=JLX7LRP2YTG&t=1787111858",
    blogHref: "/blog/what-is-gold-rummy",
  },
  {
    name: "Money Rummy",
    playCheck: "Not listed. Search results showed only unrelated apps.",
    image: "/images/platforms/money-rummy.jpg",
    description:
      "Money Rummy launched September 9, 2026 — here's the Money Rummy APK download. Reported to be the 57th release on the Yono network. No welcome bonus or promo code has been announced yet, and this page will update once that's confirmed.",
    downloadUrl: "https://moneyrummyff.com/?code=T1XR7S7YJ9T&t=1788922546",
  },
  {
    name: "Jeet Spin",
    playCheck: "Not checked yet.",
    image: "/images/platforms/jeet-spin.webp",
    description:
      "Jeet Spin pairs a victory-themed name with a spin-wheel icon in the same green-diamond style as others in this network — launched 30 September 2026. Here's the Jeet Spin APK download and promo code status.",
    downloadUrl: "https://www.jeetspin12.com/?code=SYHPBD5M972&t=1790735445",
  },
  {
    name: "Jaiho Play",
    playCheck: "Not checked yet.",
    image: "/images/platforms/jaiho-play.webp",
    description:
      "Jaiho Play pairs the Jaiho name with a slot-reel “PLAY” banner and card-suit icons on a green-diamond background — launched 15 October 2026 with rummy and Teen Patti. Here's the Jaiho Play APK download and promo code status.",
    downloadUrl: "https://jaihogo.com/?code=E4VW58CDZFY&t=1792035058",
    blogHref: "/blog/jaiho-play-vs-jaiho-arcade",
    justLaunched: false,
  },
  {
    name: "VIP Rummy",
    playCheck: "Not checked yet.",
    image: "/images/platforms/vip-rummy.webp",
    description:
      "VIP Rummy pairs a crowned-rummy branding with a green-diamond background — launched 20 October 2026. Here's the VIP Rummy APK download and promo code status.",
    downloadUrl: "https://viprummy6.com/?code=XSDWNSC153Q&t=1792476153",
    blogHref: "/blog/vip-rummy-apk-download",
    justLaunched: false,
  },
  {
    name: "Cash Rummy",
    playCheck: "Not checked yet.",
    image: "/images/platforms/cash-rummy.webp",
    description:
      "Cash Rummy launched 5 November 2026 as a 10-game real-money platform on the Yono network, structurally similar to Yono Arcade's own multi-game model though independently operated — here's the Cash Rummy APK download and what we've verified about its welcome bonus and promo codes.",
    downloadUrl: "https://www.cashrummy99.com/?code=RS9XV2AA&t=1793849345",
    blogHref: "/blog/cash-rummy-apk-download",
    justLaunched: false,
  },
  {
    name: "123 Rummy",
    playCheck: "Not checked yet.",
    image: "/images/platforms/123-rummy.webp",
    description:
      "123 Rummy launched 16 November 2026 on the Yono network — its own listing now claims 60+ games, not just rummy — here's the 123 Rummy APK download and what we've verified about its welcome bonus and promo codes.",
    downloadUrl: "https://www.123rummy2.com/?code=HT9PS5WTMED&t=1794797556",
    blogHref: "/blog/123-rummy-apk-download",
    justLaunched: false,
  },
  {
    name: "Rush Gala",
    playCheck: "Not checked yet.",
    image: "/images/platforms/rush-gala.webp",
    description:
      "Rush Gala launched 23 November 2026 as a multi-game casino-style app on the Yono network — here's the Rush Gala APK download and what we've verified about its welcome bonus and promo codes.",
    downloadUrl: "https://rushgala.club/?code=MBZQC5NXWUP&t=1795408331",
    blogHref: "/blog/rush-gala-apk-download",
    justLaunched: false,
  },
  {
    name: "Spin Dost",
    playCheck: "Not checked yet.",
    image: "/images/platforms/spin-dost.webp",
    description:
      "Spin Dost launched 1 December 2026 on the Yono network — the download link is confirmed live, but its mixed slots/card-suit branding means we're not confirming a game type, welcome bonus or promo code yet.",
    downloadUrl: "https://spindostagenthub.me/?code=HVSPA1H57CQ&t=1796093073",
    blogHref: "/blog/spin-dost-apk-download",
    justLaunched: false,
  },
  {
    name: "KKK Rummy",
    playCheck: "Not checked yet.",
    image: "/images/platforms/kkk-rummy.webp",
    description:
      "KKK Rummy has been live since the morning of 21 December 2026 (8:00 AM IST). Rummy is in the name, yet the icon is built on slot reels, so we don't file it as rummy-only. The download page is branded Saga Slots and its file is named sagaslots; the operator confirmed it is the KKK Rummy link. We can't yet say who runs it, what games it offers, or whether a bonus or promo code exists.",
    downloadUrl: "https://www.sagaslots22.com/?code=LD5VVCWCXMS&t=1797826392",
    justLaunched: true,
    heroImage: "/images/platforms/kkk-rummy-featured.webp",
    heroImageAlt: "Arcade cabinet with slot reels and playing cards on its glowing screen, in purple and magenta neon",
  },
  {
    name: "Spin Rummy",
    playCheck: "Not checked yet.",
    image: "/images/platforms/spin-rummy.webp",
    description:
      "Spin Rummy pairs a spin-wheel icon with the rummy format in the same green-diamond branding as others in this network — launched 30 October 2026. Here's the Spin Rummy APK download and promo code status.",
    downloadUrl: "https://spinrummy.cx/?code=31X42Q6DH9P&t=1793332810",
    blogHref: "/blog/spin-rummy-apk-download",
    justLaunched: false,
  },
  {
    name: "Diwa777",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwa777.webp",
    description:
      "Diwa777 pairs the classic slots jackpot number with a plain gold wordmark and Indian tricolor swoosh — the same branding style shared across its network. Here's the Diwa777 APK download and what we've verified about its promo codes.",
    downloadUrl: "https://sharediwa777.top?pid=474948727&channel=2030501&pkg=com.diwa777diwa001.app",
    blogHref: "/blog/diwa777-apk-download",
  },
  {
    name: "DiwaAce",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwaace.webp",
    description:
      "DiwaAce frames a three-card slot reel — queen, ace, king — inside an ornate gold crown icon, more elaborate than its network's usual plain wordmark. Here's the DiwaAce APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwaaceshare.win?pid=307328239&channel=2010003&pkg=com.diwaace003.app",
    blogHref: "/blog/diwaace-apk-download",
  },
  {
    name: "DiwaBonus",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwabonus.webp",
    description:
      "DiwaBonus names its incentive directly in its branding rather than a specific game format. Here's the DiwaBonus APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwabonusshare.win?pid=498064801&channel=2010003&pkg=com.diwabonus003.com",
    blogHref: "/blog/diwabonus-apk-download",
  },
  {
    name: "DiwaFun",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwafun.webp",
    description:
      "DiwaFun keeps to the plain gold wordmark and tricolor swoosh shared across its network, without a game-type word attached to the name. Here's the DiwaFun APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwafunshare.cyou?pid=303955249&channel=2010005&pkg=com.diwafundiwa001.app",
    blogHref: "/blog/diwafun-apk-download",
  },
  {
    name: "DiwaGame",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwagame.webp",
    description:
      "DiwaGame uses the most generic name in its family, pointing at a multi-game app rather than one specific title. Here's the DiwaGame APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwagameshare.me?pid=528775003&channel=2010005&pkg=com.diwagamediwa001.app",
    blogHref: "/blog/diwagame-apk-download",
  },
  {
    name: "DiwaKing",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwaking.webp",
    description:
      "DiwaKing pairs a royalty-themed name with the plain gold wordmark and tricolor swoosh shared across its network. Here's the DiwaKing APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwakingshare.info?pid=421935348&channel=2010003&pkg=com.diwaking0003.com",
    blogHref: "/blog/diwaking-apk-download",
  },
  {
    name: "DiwaLucky",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwalucky.webp",
    description:
      "DiwaLucky frames a cherry-bell-cherry slot reel inside the same ornate gold icon style as DiwaAce and DiwaWin, rather than the plain wordmark used elsewhere in its network. Here's the DiwaLucky APK download and what we've verified about its promo codes.",
    downloadUrl: "https://share1diwaluck.vip?pid=482834010&channel=2010002&pkg=com.diwalucky2.app",
    blogHref: "/blog/diwalucky-apk-download",
  },
  {
    name: "DiwaPlay",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwaplay.webp",
    description:
      "DiwaPlay is the plainest name in its family, with no game-type word attached — just the shared gold wordmark and tricolor swoosh. Here's the DiwaPlay APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwaplayshare.cyou?pid=381588617&channel=2010001&pkg=com.diwaplay.app",
    blogHref: "/blog/diwaplay-apk-download",
  },
  {
    name: "DiwaRummy",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwarummy.webp",
    description:
      "DiwaRummy names the rummy format directly, pairing it with the same gold wordmark and tricolor swoosh as others in its network. Here's the DiwaRummy APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwarummyshare.cyou?pid=336927528&channel=2010005&pkg=com.diwarummytg.app",
    blogHref: "/blog/diwarummy-apk-download",
  },
  {
    name: "DiwaSlot",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwaslot.webp",
    description:
      "DiwaSlot names its game format directly, pairing it with the same plain gold wordmark as others in its network. Here's the DiwaSlot APK download and what we've verified about its promo codes.",
    downloadUrl: "https://sharediwaslot.vip?pid=274077973&channel=2030401&pkg=com.diwaslotdiwa001.app",
    blogHref: "/blog/diwaslot-apk-download",
  },
  {
    name: "DiwaSpin",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwaspin.webp",
    description:
      "DiwaSpin renders its network's usual gold wordmark with extra ornamentation — a starburst flare and heavier bevel — rather than the plain flat-gold style used elsewhere. Here's the DiwaSpin APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwaspinshare.win?pid=408505218&channel=2010004&pkg=com.diwaspin0004.com",
    blogHref: "/blog/diwaspin-apk-download",
  },
  {
    name: "DiwaTop",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwatop.webp",
    description:
      "DiwaTop's name doesn't point at any specific game format, unlike several others in its network. Here's the DiwaTop APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwatopshare.win?pid=526974857&channel=2010001&pkg=com.diwatop.app",
    blogHref: "/blog/diwatop-apk-download",
  },
  {
    name: "DiwaVIP",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwavip.webp",
    description:
      "DiwaVIP pairs an exclusivity-themed name with the plain gold wordmark and tricolor swoosh shared across its network. Here's the DiwaVIP APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwavipshare.win?pid=492244166&channel=2030402&pkg=com.diwavipdiwa001.app",
    blogHref: "/blog/diwavip-apk-download",
  },
  {
    name: "DiwaWin",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwawin.webp",
    description:
      "DiwaWin frames a 777 slot reel above a two-tone gold-and-silver wordmark with a star accent, more detailed than its network's usual plain wordmark. Here's the DiwaWin APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwawinshare.one?pid=396584296&channel=2020007&pkg=com.diwawin007.app",
    blogHref: "/blog/diwawin-apk-download",
  },
  {
    name: "DiwaWow",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwawow.webp",
    description:
      "DiwaWow frames a cherry-bell-seven slot reel above a two-tone wordmark — gold for \"Diwa,\" red gem-textured lettering for \"Wow.\" Here's the DiwaWow APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwawowshare.one?pid=310197642&channel=2010001&pkg=com.diwawow.app",
    blogHref: "/blog/diwawow-apk-download",
  },
  {
    name: "DiwaX",
    playCheck: "Not checked yet.",
    image: "/images/platforms/diwax.webp",
    description:
      "DiwaX frames a cherry-bell-seven slot reel above a wordmark that pairs gold \"Diwa\" lettering with a large red X. Here's the DiwaX APK download and what we've verified about its promo codes.",
    downloadUrl: "https://diwaxshare.one?pid=510040040&channel=2010003&pkg=com.diwax003.app",
    blogHref: "/blog/diwax-apk-download",
  },
  {
    name: "Goodslots",
    playCheck: "Not checked yet.",
    image: "/images/platforms/goodslots.webp",
    description:
      "Goodslots breaks from its network's usual gold-wordmark-and-tricolor look entirely — a blue background, a gold thumbs-up icon, and tile-style lettering for \"SLOTS\" — though its package name ties it to the same Diwa-branded family. Here's the Goodslots APK download and what we've verified about its promo codes.",
    downloadUrl: "https://sharegoodslots.club?pid=512559578&channel=2030506&pkg=com.goodslotsdiwa001.app",
    blogHref: "/blog/goodslots-apk-download",
  },
];

/**
 * Manually curated front-of-grid order (site owner's call, not alphabetical).
 * To bump a new platform to #1, add its exact `name` to the front of this
 * list — everything else shifts down automatically, no array surgery needed.
 * Entries not listed here keep their existing relative order, after these.
 *
 * PHASE 3 WAVE 1: "Max Rummy", "Yono Rummy", and "Yono Games" were removed from
 * this list because those platforms were removed from RAW_PLATFORMS above.
 */
const FEATURED_ORDER = ["KKK Rummy", "Spin Dost","Rush Gala", "123 Rummy", "Cash Rummy", "Spin Rummy", "VIP Rummy", "Jaiho Play", "Jeet Spin", "Money Rummy", "Gold Rummy", "Win Rummy", "Yono 777", "DhanGame"];

export const PLATFORMS: Platform[] = RAW_PLATFORMS.map((p) => ({
  slug: p.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, ""),
  name: p.name,
  image: p.image,
  heroImage: p.heroImage,
  heroImageAlt: p.heroImageAlt,
  category: categorize(p.name),
  description: p.description,
  downloadUrl: p.downloadUrl,
  comingSoon: p.comingSoon,
  releaseDate: p.releaseDate,
  blogHref: p.blogHref,
  playCheck: p.playCheck,
  justLaunched: p.justLaunched,
})).sort((a, b) => {
  const ai = FEATURED_ORDER.indexOf(a.name);
  const bi = FEATURED_ORDER.indexOf(b.name);
  if (ai === -1 && bi === -1) return 0;
  if (ai === -1) return 1;
  if (bi === -1) return -1;
  return ai - bi;
});

export function getPlatform(slug: string): Platform | undefined {
  return PLATFORMS.find((p) => p.slug === slug);
}

/** Whichever platform currently sits at #1 in FEATURED_ORDER — highlighted
 *  in the grid and on the promo codes page. Follows FEATURED_ORDER
 *  automatically, so it never needs updating by hand. */
export const TOP_FEATURED_SLUG = PLATFORMS[0]?.slug;

/**
 * Yono Arcade's own referral/agent link, supplied by the site owner. External
 * third-party destination: always opened in a new tab with rel="sponsored
 * nofollow noopener noreferrer" and disclosed next to the button.
 */
export const YONO_ARCADE_REFERRAL_URL =
  "https://uonoarcadeapp02.com/?code=96LU78NBU1W&t=1791090190";

export const REFERRAL_REL = "sponsored nofollow noopener noreferrer";

/**
 * Per-app pages allowed into Google's index. Empty by default: after the
 * December 2026 spam update, every /all-games/[slug] page shared one
 * near-identical template. Add a slug here only once that page has been
 * rewritten with genuinely unique, first-hand content.
 */
export const INDEXABLE_PLATFORM_SLUGS: ReadonlySet<string> = new Set<string>([]);

export function isIndexablePlatform(slug: string): boolean {
  return INDEXABLE_PLATFORM_SLUGS.has(slug);
}
