import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../../../components/sections/PageHeader";
import ContentSection from "../../../components/sections/ContentSection";
import ComparisonTable from "../../../components/sections/ComparisonTable";
import Callout from "../../../components/sections/Callout";
import FAQSection from "../../../components/sections/FAQSection";
import RelatedLinks from "../../../components/sections/RelatedLinks";
import GuideImage from "../../../components/sections/GuideImage";

const TITLE = "Complete List of All Yono-Network Apps (2026), Newest First";
const DESCRIPTION =
  "34 Yono-network apps in launch order, newest first, with what each app's own page says about games, bonus and price limits. Independent, unofficial.";
const URL = "https://allyonoarcade.com/blog/complete-list-of-all-yono-apps";
const IMAGE = "https://allyonoarcade.com/images/guides/complete-list-of-all-yono-apps.webp";
const PUBLISHED = "2026-11-28";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [{ url: IMAGE }],
  },
  twitter: {
    title: TITLE,
    description: DESCRIPTION,
  },
};

const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Every Yono-Network App We Track: The Complete List, Newest First",
  description: DESCRIPTION,
  image: IMAGE,
  author: { "@type": "Organization", name: "AllYonoArcade.com", url: "https://allyonoarcade.com" },
  publisher: {
    "@type": "Organization",
    name: "AllYonoArcade.com",
    url: "https://allyonoarcade.com",
    logo: { "@type": "ImageObject", url: "https://allyonoarcade.com/logo.png" },
  },
  datePublished: PUBLISHED,
  dateModified: "2026-12-24",
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://allyonoarcade.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://allyonoarcade.com/blog" },
    { "@type": "ListItem", position: 3, name: "Every Yono-Network App We Track: The Complete List", item: URL },
  ],
};

const DIWA_URL = "https://allyonoarcade.com/blog/diwa-apps-list-which-is-which";

const APP_ITEM_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Every Yono-Network App We Track, Newest First",
  itemListOrder: "https://schema.org/ItemListOrderDescending",
  numberOfItems: 34,
  itemListElement: [
    { "@type": "ListItem", position: 1, item: { "@type": "Thing", name: "KKK Rummy", url: "https://allyonoarcade.com/all-games/kkk-rummy" } },
    { "@type": "ListItem", position: 2, item: { "@type": "Thing", name: "Spin Dost", url: "https://allyonoarcade.com/all-games/spin-dost" } },
    { "@type": "ListItem", position: 3, item: { "@type": "Thing", name: "Rush Gala", url: "https://allyonoarcade.com/all-games/rush-gala" } },
    { "@type": "ListItem", position: 4, item: { "@type": "Thing", name: "123 Rummy", url: "https://allyonoarcade.com/all-games/123-rummy" } },
    { "@type": "ListItem", position: 5, item: { "@type": "Thing", name: "Cash Rummy", url: "https://allyonoarcade.com/all-games/cash-rummy" } },
    { "@type": "ListItem", position: 6, item: { "@type": "Thing", name: "Spin Rummy", url: "https://allyonoarcade.com/all-games/spin-rummy" } },
    { "@type": "ListItem", position: 7, item: { "@type": "Thing", name: "VIP Rummy", url: "https://allyonoarcade.com/all-games/vip-rummy" } },
    { "@type": "ListItem", position: 8, item: { "@type": "Thing", name: "Jaiho Play", url: "https://allyonoarcade.com/all-games/jaiho-play" } },
    { "@type": "ListItem", position: 9, item: { "@type": "Thing", name: "Jeet Spin", url: "https://allyonoarcade.com/all-games/jeet-spin" } },
    { "@type": "ListItem", position: 10, item: { "@type": "Thing", name: "Money Rummy", url: "https://allyonoarcade.com/all-games/money-rummy" } },
    { "@type": "ListItem", position: 11, item: { "@type": "Thing", name: "Gold Rummy" } },
    { "@type": "ListItem", position: 12, item: { "@type": "Thing", name: "101z" } },
    { "@type": "ListItem", position: 13, item: { "@type": "Thing", name: "Club INR" } },
    { "@type": "ListItem", position: 14, item: { "@type": "Thing", name: "DhanGame" } },
    { "@type": "ListItem", position: 15, item: { "@type": "Thing", name: "Rummy 91" } },
    { "@type": "ListItem", position: 16, item: { "@type": "Thing", name: "Win Rummy" } },
    { "@type": "ListItem", position: 17, item: { "@type": "Thing", name: "Yono 777" } },
    { "@type": "ListItem", position: 18, item: { "@type": "Thing", name: "Diwa777", url: DIWA_URL } },
    { "@type": "ListItem", position: 19, item: { "@type": "Thing", name: "DiwaAce", url: DIWA_URL } },
    { "@type": "ListItem", position: 20, item: { "@type": "Thing", name: "DiwaBonus", url: DIWA_URL } },
    { "@type": "ListItem", position: 21, item: { "@type": "Thing", name: "DiwaFun", url: DIWA_URL } },
    { "@type": "ListItem", position: 22, item: { "@type": "Thing", name: "DiwaGame", url: DIWA_URL } },
    { "@type": "ListItem", position: 23, item: { "@type": "Thing", name: "DiwaKing", url: DIWA_URL } },
    { "@type": "ListItem", position: 24, item: { "@type": "Thing", name: "DiwaLucky", url: DIWA_URL } },
    { "@type": "ListItem", position: 25, item: { "@type": "Thing", name: "DiwaPlay", url: DIWA_URL } },
    { "@type": "ListItem", position: 26, item: { "@type": "Thing", name: "DiwaRummy", url: DIWA_URL } },
    { "@type": "ListItem", position: 27, item: { "@type": "Thing", name: "DiwaSlot", url: DIWA_URL } },
    { "@type": "ListItem", position: 28, item: { "@type": "Thing", name: "DiwaSpin", url: DIWA_URL } },
    { "@type": "ListItem", position: 29, item: { "@type": "Thing", name: "DiwaTop", url: DIWA_URL } },
    { "@type": "ListItem", position: 30, item: { "@type": "Thing", name: "DiwaVIP", url: DIWA_URL } },
    { "@type": "ListItem", position: 31, item: { "@type": "Thing", name: "DiwaWin", url: DIWA_URL } },
    { "@type": "ListItem", position: 32, item: { "@type": "Thing", name: "DiwaWow", url: DIWA_URL } },
    { "@type": "ListItem", position: 33, item: { "@type": "Thing", name: "DiwaX", url: DIWA_URL } },
    { "@type": "ListItem", position: 34, item: { "@type": "Thing", name: "Goodslots", url: DIWA_URL } },
  ],
};

export default function CompleteListOfAllYonoAppsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_ITEM_LIST_SCHEMA) }} />

      <PageHeader
        eyebrow="App Guide"
        title="Every Yono-Network App We Track: The Complete List, Newest First"
        answer={
          "We track 34 apps from the same family as Yono Arcade. The newest is KKK Rummy, launched 21 December 2026, followed by Spin Dost on 1 December. Each is a separate install. All 17 outside the Diwa group were signed with the same key as Yono Arcade when we checked their files on 24 December 2026."
        }
      />

      <div className="mx-auto max-w-[760px] px-4 sm:px-6 -mt-2 mb-2 text-[12.5px] text-[var(--color-ink-400)]">
        Published: November 28, 2026 · Updated: December 24, 2026
      </div>

      <RelatedLinks />

      <GuideImage
        src="/images/guides/complete-list-of-all-yono-apps.webp"
        alt="A long vertical list of app icons from the Yono-network family, ordered from newest launch at the top to oldest at the bottom"
        className="mx-auto max-w-[760px] px-4 sm:px-6 mt-2"
      />

      <ContentSection heading="34 apps, one list">
        <p>
          This page puts every app in our directory in launch order, so new arrivals sit at the top.
          It also replaces the separate download posts we used to keep for each app, which mostly
          repeated each other. App names below link to their download page.
        </p>
      </ContentSection>

      <ContentSection heading="The full list, newest to oldest">
        <ComparisonTable
          headers={["App", "Launched", "Category"]}
          rows={[
            ["KKK Rummy", "21 Dec 2026", "Rummy"],
            ["Spin Dost", "1 Dec 2026", "Spin"],
            ["Rush Gala", "23 Nov 2026", "Games"],
            ["123 Rummy", "16 Nov 2026", "Rummy"],
            ["Cash Rummy", "5 Nov 2026", "Rummy"],
            ["Spin Rummy", "30 Oct 2026", "Rummy"],
            ["VIP Rummy", "20 Oct 2026", "Rummy"],
            ["Jaiho Play", "15 Oct 2026", "Games"],
            ["Jeet Spin", "30 Sep 2026", "Spin"],
            ["Money Rummy", "9 Sep 2026", "Rummy"],
            ["Gold Rummy", "19 Aug 2026", "Rummy"],
            ["101z", "Launch date not published", "Games"],
            ["Club INR", "Launch date not published", "Games"],
            ["DhanGame", "Launch date not published", "Games"],
            ["Rummy 91", "Launch date not published", "Rummy"],
            ["Win Rummy", "Launch date not published", "Rummy"],
            ["Yono 777", "Launch date not published", "Games"],
            [
              "Diwa777, DiwaAce, DiwaBonus, DiwaFun, DiwaGame, DiwaKing, DiwaLucky, DiwaPlay, DiwaRummy, DiwaSlot, DiwaSpin, DiwaTop, DiwaVIP, DiwaWin, DiwaWow, DiwaX, Goodslots (17 apps)",
              "Launch dates not published",
              "Mixed — see dedicated list below",
            ],
          ]}
        />
        <p className="text-[14px] text-[var(--color-ink-400)]">
          The first eleven rows have confirmed launch dates straight from each app&apos;s own page
          copy. The next six (101z through Yono 777) and the 17-app Diwa family don&apos;t have a
          publicly stated launch date anywhere we&apos;ve checked — that&apos;s stated as a fact,
          not filled in with a guess.
        </p>
      </ContentSection>

      <ContentSection heading="What we recorded about the 10 newest apps">
        <p>
          Bonus and withdrawal figures are the apps&apos; own claims, noted around launch. We
          haven&apos;t played these apps or tested a payout.
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong><Link href="/all-games/kkk-rummy">KKK Rummy</Link></strong>: 21 December 2026. The page says KKK Rummy, but the file it serves installs as Saga Slots.
          </li>
          <li>
            <strong><Link href="/all-games/spin-dost">Spin Dost</Link></strong>: 1 December 2026. No bonus figure was confirmed at launch.
          </li>
          <li>
            <strong><Link href="/all-games/rush-gala">Rush Gala</Link></strong>: 23 November 2026. Its listing names four formats: Slots, Fishing, Fly and Roulette. It also states a welcome bonus of ₹50 to ₹500.
          </li>
          <li>
            <strong><Link href="/all-games/123-rummy">123 Rummy</Link></strong>: 16 November 2026. The page states a signup bonus of 100 without saying 100 of what. It is not rummy-only: it shows eight card, dice and board games.
          </li>
          <li>
            <strong><Link href="/all-games/cash-rummy">Cash Rummy</Link></strong>: 5 November 2026. The listing states a ₹50 to ₹500 welcome bonus and a ₹100 minimum withdrawal.
          </li>
          <li>
            <strong><Link href="/all-games/spin-rummy">Spin Rummy</Link></strong>: 30 October 2026. No bonus or promo code had been confirmed a month after launch.
          </li>
          <li>
            <strong><Link href="/all-games/vip-rummy">VIP Rummy</Link></strong>: 20 October 2026. “Rummy VIP” is a different name, so don&apos;t treat a file called that as this app.
          </li>
          <li>
            <strong><Link href="/all-games/jaiho-play">Jaiho Play</Link></strong>: 15 October 2026. It opened with rummy and Teen Patti, a ₹50 to ₹100 minimum deposit and a ₹100 minimum withdrawal. The app names Yonotech Pvt. Ltd. as its operator.
          </li>
          <li>
            <strong><Link href="/all-games/jeet-spin">Jeet Spin</Link></strong>: 30 September 2026. No bonus or promo code was confirmed at our last review on 4 November.
          </li>
          <li>
            <strong><Link href="/all-games/money-rummy">Money Rummy</Link></strong>: 9 September 2026. Its operator calls it the 57th app on the Yono network, which we can&apos;t check.
          </li>
        </ul>
        <p>
          If a launch page promises &quot;60+ Games&quot;, that line is part of a shared page
          template. We found it on 22 of these app sites; see{" "}
          <Link href="/alternatives">how the apps compare</Link>.
        </p>
        <p>
          Gold Rummy, launched 19 August 2026, is the oldest app on this site with a confirmed
          public launch date; everything before it in our directory — 101z, Club INR, DhanGame,
          Rummy 91, Win Rummy, Yono 777, and the 17-app Diwa family — predates when we started
          recording launch dates at all, so we list them by category instead of date below.
        </p>
        <p>
          Three notes on the older names. <Link href="/all-games/101z">101z</Link> is an app, not a promo
          code, whatever it looks like. <Link href="/all-games/club-inr">Club INR</Link> is on our list
          but wasn&apos;t on Google Play when we looked. And{" "}
          <Link href="/all-games/yono-777">Yono 777</Link> is a separate install, not a mode inside
          Yono Arcade.
        </p>
      </ContentSection>

      <ContentSection heading="By category">
        <p>
          We sort each app into a category by a simple, mechanical rule: a keyword match on the
          name itself (does it contain &ldquo;rummy,&rdquo; &ldquo;spin,&rdquo;
          &ldquo;slot,&rdquo; and so on), not a judgment about what&apos;s actually inside the
          app. That keeps the sorting consistent, but it also means a name like Spin Rummy lands
          under Rummy, not Spin, because the rule checks for &ldquo;rummy&rdquo; first. Treat the
          category column as a naming-pattern label, not a verified feature list.
        </p>
        <ul className="list-disc pl-5 space-y-1 [&>li]:flex-none">
          <li>
            <strong>Rummy (10):</strong> KKK Rummy, Rummy 91, Win Rummy, Gold Rummy, Money Rummy, VIP Rummy,
            Cash Rummy, 123 Rummy, Spin Rummy, DiwaRummy
          </li>
          <li>
            <strong>Spin (3):</strong> Jeet Spin, Spin Dost, DiwaSpin
          </li>
          <li>
            <strong>Slots (2):</strong> DiwaSlot, Goodslots
          </li>
          <li>
            <strong>Games — everything else (19):</strong> 101z, Club INR, DhanGame, Yono 777,
            Jaiho Play, Rush Gala, Diwa777, DiwaAce, DiwaBonus, DiwaFun, DiwaGame, DiwaKing,
            DiwaLucky, DiwaPlay, DiwaTop, DiwaVIP, DiwaWin, DiwaWow, DiwaX
          </li>
        </ul>
      </ContentSection>

      <ContentSection heading="The 17-app Diwa family counts as one block here">
        <p>
          Seventeen of the 34 apps on this list — Diwa777, DiwaAce, DiwaBonus, DiwaFun, DiwaGame,
          DiwaKing, DiwaLucky, DiwaPlay, DiwaRummy, DiwaSlot, DiwaSpin, DiwaTop, DiwaVIP, DiwaWin,
          DiwaWow, DiwaX and Goodslots — share a name root and, in most cases, the same gold
          wordmark and tricolor swoosh. We&apos;ve already broken those 17 down one by one,
          including Android package names and what&apos;s visually different about each: see our{" "}
          <Link href="/blog/diwa-apps-list-which-is-which">full Diwa apps list</Link>. This page
          counts them as a single group so the list above stays readable; that one has the
          per-app detail.
        </p>
      </ContentSection>

      <ContentSection heading="What &ldquo;tracked&rdquo; does and doesn&apos;t mean">
        <p>
          Being on this list means an app shares branding or a claimed network connection with
          others in this family. For the 17 apps outside the Diwa group we can go one step further:
          their files were signed with the same key as Yono Arcade&apos;s. That still doesn&apos;t
          show who owns each brand. Our{" "}
          <Link href="/blog/yono-arcade-apps">Yono Arcade Apps identity guide</Link> covers the
          six checks we&apos;d want to see matched — developer name, package ID, installation
          source, privacy policy, permissions, and cross-referenced support details — before
          treating any two of these apps as the same thing.{" "}
          <Link href="/blog/who-operates-yono-arcade">Who actually operates Yono Arcade</Link>{" "}
          covers that question for the app this site is about.
        </p>
        <p>
          This list also isn&apos;t the same thing as the games inside Yono Arcade itself — Rummy,
          Ludo, Poker, Crash and the rest. Those are covered, with which are skill vs. chance, on
          our <Link href="/all-games">Yono Arcade games list</Link>. None of the 34 apps above are
          modes or sub-games inside Yono Arcade; they are separately installed Android apps with
          their own download pages.
        </p>
      </ContentSection>

      <Callout tone="warning" title="Play Store status gets stale fast">
        <p>
          We last checked Google Play listings on 28 September 2026. The six apps checked then —
          101z, Club INR, DhanGame, Rummy 91, Win Rummy, and Yono 777 — were not listed under
          their own names; search results returned unrelated apps or lookalikes from unconnected
          developers. Every app that launched after that date — Jeet Spin onward, including Rush
          Gala, Spin Dost and KKK Rummy — has not had its Play Store presence checked yet. Treat &ldquo;not
          checked yet&rdquo; as exactly that, not as confirmation either way.
        </p>
      </Callout>

      <Callout tone="info" title="Independent, unofficial listing">
        <p>
          AllYonoArcade.com does not operate any app named on this page. Download buttons on the
          linked pages are referral links, and we may earn a commission. This is 18+ real-money gaming content; online money games
          are prohibited under the Promotion and Regulation of Online Gaming Act, 2025, in force
          since 1 May 2026. Read our full <Link href="/disclaimer">disclaimer</Link>.
        </p>
      </Callout>

      <FAQSection
        heading="Complete list questions"
        items={[
          {
            question: "How many Yono-network apps does AllYonoArcade track?",
            answer:
              "34, as of 24 December 2026. KKK Rummy, launched 21 December 2026, is the newest.",
          },
          {
            question: "What's the newest app on this list?",
            answer:
              "KKK Rummy, launched 21 December 2026. Spin Dost came before it, on 1 December 2026.",
          },
          {
            question: "Are all 34 apps made by the same developer?",
            answer:
              "The 17 outside the Diwa group were all signed with one key, so one party signed those files. Whether one company owns every brand isn't something the files show. We haven't repeated the check on the Diwa apps.",
          },
          {
            question: "Does this list include the games inside Yono Arcade itself?",
            answer:
              "No. This is a list of separately installed apps, not playable titles or modes inside Yono Arcade. See our Yono Arcade games list for what's actually inside the app.",
          },
          {
            question: "Where are the 17 Diwa-branded apps on this list?",
            answer:
              "Counted together as one 17-app group in the category breakdown above. For the package name and visual differences of each one individually, see our full Diwa apps list.",
          },
        ]}
      />
    </>
  );
}
