import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../../../components/sections/PageHeader";
import ContentSection from "../../../components/sections/ContentSection";
import BulletList from "../../../components/sections/BulletList";
import Callout from "../../../components/sections/Callout";
import FAQSection from "../../../components/sections/FAQSection";
import RelatedLinks from "../../../components/sections/RelatedLinks";
import GuideImage from "../../../components/sections/GuideImage";
import ComparisonTable from "../../../components/sections/ComparisonTable";
import { notFound } from "next/navigation";
import { isPublished } from "../../../lib/publish-gate";

const TITLE = "Spin Rummy vs Yono Arcade: What's the Difference?";
const DESCRIPTION =
  "Spin Rummy pairs a spin-wheel icon with the rummy format and hasn't confirmed a bonus a month after launch. Here's how it actually compares to Yono Arcade.";
const URL = "https://allyonoarcade.com/blog/spin-rummy-vs-yono-arcade";
const IMAGE = "https://allyonoarcade.com/images/guides/spin-rummy-vs-yono-arcade.webp";
const PUBLISHED = "2026-11-29";
const LAST_REVIEWED = "2026-11-29";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: [{ url: IMAGE }] },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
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
  dateModified: LAST_REVIEWED,
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://allyonoarcade.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://allyonoarcade.com/blog" },
    { "@type": "ListItem", position: 3, name: "Spin Rummy vs Yono Arcade", item: URL },
  ],
};

export default function SpinRummyVsYonoArcadePage() {
  if (!isPublished(PUBLISHED)) {
    notFound();
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <PageHeader
        eyebrow="App Comparisons"
        title="Spin Rummy vs Yono Arcade: What's the Difference?"
        answer="Spin Rummy is a rummy-format app that launched 30 October 2026 and has now been live for a month — it still hasn't confirmed a welcome bonus, promo code, or independent APK check in that time. Yono Arcade, the subject of this site, has a documented Mall section, APK guide, and a promo-code tracker rechecked three times a day. Being listed in the same directory is the only thing connecting them."
      />

      <div className="mx-auto max-w-[760px] px-4 sm:px-6 -mt-2 mb-2 text-[12.5px] text-[var(--color-ink-400)]">
        Published: November 29, 2026 · Last reviewed: November 29, 2026
      </div>

      <RelatedLinks />

      <GuideImage
        src="/images/guides/spin-rummy-vs-yono-arcade.webp"
        alt="Spin Rummy vs Yono Arcade comparison graphic"
        className="mx-auto max-w-[760px] px-4 sm:px-6 mt-2"
      />

      <ContentSection heading="Overview">
        <p>
          Spin Rummy is a rummy-category app distributed from spinrummy.cx. The name is slightly
          misleading on its own: its icon pairs a spin-wheel with playing cards, but the app itself
          runs the rummy format, not a spin-wheel game — one of the few apps in this network where
          the icon and the category don&apos;t match on first glance. It launched 30 October 2026,
          carries the same green-diamond branding used elsewhere in the network, and is now a month
          into release without a confirmed welcome bonus.
        </p>
        <p>
          Yono Arcade, the subject of this site, is documented in more depth here: a broader app
          spanning rummy, slots, spin and arcade titles, organized around an in-app Mall section,
          with its own APK guide and promo-code tracking.
        </p>
        <p>
          Both names turn up in the same directory. That&apos;s the extent of the connection —
          nothing here suggests shared ownership.
        </p>
      </ContentSection>

      <ContentSection heading="Spin Rummy vs Yono Arcade: quick comparison">
        <ComparisonTable
          headers={["Comparison point", "Spin Rummy", "Yono Arcade"]}
          rows={[
            ["Main category", "Rummy, despite the spin-wheel icon", "Rummy, slots, spin, arcade"],
            ["Operator named in app", "Not stated", "Not stated in these terms"],
            ["Current download domain", "spinrummy.cx", "Tracked separately on this site"],
            ["Welcome bonus, one month post-launch", "Still not confirmed", "Not currently listed, checked regularly"],
            ["Promo code", "None confirmed since 30 Oct launch", "Status page rechecked 3x daily"],
            ["In-app Mall", "Not documented", "Documented as an in-app section"],
            ["APK verification", "Package name, permissions, signing certificate not yet independently checked", "Guide published, naming variants documented"],
            ["Branding", "Green-diamond style shared with several other network apps", "Own branding, documented separately"],
          ]}
        />
        <p>Read this as a snapshot of what&apos;s public, not a safety approval for either app.</p>
      </ContentSection>

      <ContentSection heading="Is Spin Rummy the same as Yono Arcade?">
        <p>
          No. Nothing on record connects the two beyond appearing in the same tracked directory —
          different download domain, no shared operator name, no matching package details.
        </p>
        <p>
          Worth separating two different confusions here. First: Spin Rummy&apos;s own name causes
          a mix-up before Yono Arcade even comes into it — the spin-wheel icon suggests a spin
          game, but it&apos;s built as a rummy app. Second, the Yono Arcade question itself: a
          shared directory listing doesn&apos;t mean shared ownership. Several apps with similar
          coin-and-card branding in this space come from unrelated publishers. The{" "}
          <Link href="/all-games">Yono Arcade games list</Link> is where this site keeps what&apos;s
          actually been confirmed, separate from what&apos;s merely listed nearby.
        </p>
        <p>Fields that would need to line up before treating any two of these apps as related:</p>
        <BulletList
          items={[
            "Package ID",
            "APK signing certificate",
            "Publisher or developer name",
            "Support contact details",
            "Privacy-policy owner",
            "Download domain",
          ]}
        />
        <p>None of those match here, so there&apos;s no connection to report.</p>
      </ContentSection>

      <ContentSection heading="One month in: what's still unconfirmed">
        <p>
          Spin Rummy launched 30 October 2026. By this review it&apos;s been live for a full
          month, and the list of unconfirmed items hasn&apos;t moved: no welcome bonus figure, no
          working promo code, and no independent check of the APK&apos;s package name,
          permissions, or signing certificate. That&apos;s a longer stretch without basic
          disclosure than most new listings in this network get before at least a bonus figure
          surfaces.
        </p>
        <p>
          Yono Arcade runs this differently: its{" "}
          <Link href="/promo-codes">promo-code status page</Link> gets rechecked three times a day
          and will say &quot;not released yet&quot; outright rather than leaving the question open.
        </p>
        <p>
          If Spin Rummy does publish a bonus or code, the details worth checking before trusting
          it: eligibility, minimum deposit, how long the offer runs, any wagering requirement, and
          whether it pays out as withdrawable money or sits locked inside the app as credit.
        </p>
      </ContentSection>

      <ContentSection heading="Key differences">
        <div className="space-y-4">
          <div>
            <p className="mb-1 font-semibold text-[#f3f5ff]">1. What&apos;s actually documented</p>
            <p>
              Yono Arcade has a Mall guide, an APK guide, and live promo-code tracking on this
              site. Spin Rummy has its own{" "}
              <Link href="/blog/spin-rummy-apk-download">download and status page</Link>, but a
              month past launch that page still can&apos;t confirm a bonus or a verified APK.
            </p>
          </div>
          <div>
            <p className="mb-1 font-semibold text-[#f3f5ff]">2. Category versus branding</p>
            <p>
              Spin Rummy&apos;s icon reads as a spin game; the app itself is a rummy app. Yono
              Arcade spans rummy, slots, spin and arcade under one listing, so there&apos;s no
              icon/category mismatch to untangle.
            </p>
          </div>
          <div>
            <p className="mb-1 font-semibold text-[#f3f5ff]">3. Disclosure speed</p>
            <p>
              A month without a bonus figure or promo code is slow even by this network&apos;s
              standard. Yono Arcade&apos;s tracker is checked on a fixed schedule, so &quot;nothing
              yet&quot; there is a verified answer, not silence.
            </p>
          </div>
        </div>
      </ContentSection>

      <ContentSection heading="Checks before using either app">
        <BulletList
          items={[
            "Confirm the domain you land on is the current one before entering anything.",
            "Pull the package ID and publisher name from the APK before trusting it.",
            "Go through permission requests one at a time — a rummy app has no legitimate reason to ask for SMS or contacts access.",
            "Treat any bonus or promo code nobody has verified as not real yet.",
            "Neither app should ever ask for your OTP, password, or payment PIN outside itself.",
          ]}
        />
        <p>
          This site&apos;s broader methodology for Yono Arcade specifically:{" "}
          <Link href="/is-yono-arcade-safe">Is Yono Arcade safe?</Link>
        </p>
      </ContentSection>

      <ContentSection heading="Final verdict">
        <p>
          Treat Spin Rummy and Yono Arcade as separate, unconnected apps — nothing on record says
          otherwise. Spin Rummy carries the same green-diamond branding seen elsewhere in this
          network and is now a month past launch without a bonus figure, promo code, or
          independent APK check. Yono Arcade has the fuller public record here already: a Mall
          guide, an APK guide, and promo-code tracking that&apos;s actually kept current.
        </p>
        <p>
          It&apos;s a documentation gap on Spin Rummy&apos;s side, not a verdict on which app is
          safer or better to use.
        </p>
      </ContentSection>

      <Callout tone="info" title="Independent, unofficial comparison">
        <p>
          AllYonoArcade.com does not operate Spin Rummy or Yono Arcade. Read the full{" "}
          <Link href="/disclaimer">disclaimer</Link> for how this site handles third-party app
          information and verification labels.
        </p>
      </Callout>

      <FAQSection
        heading="Spin Rummy vs Yono Arcade questions"
        items={[
          {
            question: "Is Spin Rummy the same as Yono Arcade?",
            answer:
              "No. They're distributed from different domains with no matching package ID, publisher, or signing certificate found between them.",
          },
          {
            question: "Is Spin Rummy a spin-wheel game?",
            answer: "No — despite the name and icon, Spin Rummy runs the rummy card format.",
          },
          {
            question: "Has Spin Rummy confirmed a welcome bonus or promo code?",
            answer: "Not as of this review, a month after its 30 October 2026 launch.",
          },
          {
            question: "Has the Spin Rummy APK been independently checked?",
            answer: "Not yet — package name, permissions, and signing certificate remain unverified.",
          },
          {
            question: "Does Yono Arcade have more documentation than Spin Rummy?",
            answer:
              "Yes — this site already has a Mall guide, an APK guide, and a three-times-daily promo-code check for Yono Arcade; Spin Rummy has only its own download-status page.",
          },
          {
            question: "Does AllYonoArcade.com operate either platform?",
            answer:
              "Neither. This is an independent, unofficial guide — no account handling, payments, or withdrawals happen here for Spin Rummy or Yono Arcade.",
          },
        ]}
      />
    </>
  );
}
