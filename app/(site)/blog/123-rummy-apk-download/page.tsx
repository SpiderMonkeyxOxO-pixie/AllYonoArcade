import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../../../components/sections/PageHeader";
import ContentSection from "../../../components/sections/ContentSection";
import Callout from "../../../components/sections/Callout";
import FAQSection from "../../../components/sections/FAQSection";
import RelatedLinks from "../../../components/sections/RelatedLinks";
import GuideImage from "../../../components/sections/GuideImage";

const TITLE = "123 Rummy APK Download: Bonus, Game List & Promo Code";
const META_TITLE = "123 Rummy APK Download: Bonus, Game List & Promo Code";
const DESCRIPTION =
  "123 Rummy (123rummy) launched 16 Nov 2026 on the Yono network. Download link, the operator's stated bonus and game list, and what's still unverified.";
const URL = "https://allyonoarcade.com/blog/123-rummy-apk-download";
const IMAGE = "https://allyonoarcade.com/images/guides/123-rummy-apk-download.webp";
const PUBLISHED = "2026-11-10";
const LAST_REVIEWED = "2026-11-30";
const REFERRAL_LINK = "https://www.123rummy2.com/?code=HT9PS5WTMED&t=1794797556";
const EXTERNAL = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

const ANSWER =
  "123 Rummy launched 16 November 2026 at 8:00 AM IST on the Yono network, searched for as both \"123 Rummy\" and \"123rummy.\" The operator's own current landing page advertises it as a 60+ game platform — Rummy, Teen Patti, Texas Poker, Domino, Ludo, Dragon & Tiger, Andar Bahar and Up Down are the formats shown — not a rummy-only app, and states a signup bonus of 100 with no currency or range given. None of this comes from our own installation or testing. The APK still hasn't been through our package-name, permission, or signing-certificate check, so treat the figures above as the operator's claims, not confirmed facts.";

export const metadata: Metadata = {
  title: { absolute: META_TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: META_TITLE, description: DESCRIPTION, url: URL, images: [{ url: IMAGE }] },
  twitter: { title: META_TITLE, description: DESCRIPTION },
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
    { "@type": "ListItem", position: 3, name: "123 Rummy APK Download", item: URL },
  ],
};

export default function Rummy123ApkDownloadPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <PageHeader eyebrow="Live Platform" title={TITLE} answer={ANSWER} />

      <div className="mx-auto max-w-[760px] px-4 sm:px-6 -mt-2 mb-2 text-[12.5px] text-[var(--color-ink-400)]">
        Published: November 10, 2026 &middot; Last reviewed: November 30, 2026
      </div>

      <RelatedLinks />

      <GuideImage
        src="/images/guides/123-rummy-apk-download.webp"
        alt="123 Rummy APK download review — operator-stated bonus, game list and promo code status"
        className="mx-auto max-w-[760px] px-4 sm:px-6 mt-2"
      />

      <ContentSection heading="What is 123 Rummy?">
        <p>
          123 Rummy&apos;s icon pairs a gold crown over the number 123 with a slot-reel-style
          &quot;RUMMY&quot; banner on a green diamond background, the same visual family the rest of
          this network uses. The name points at a straightforward rummy app, but the operator&apos;s own
          landing page describes something broader: a tagline reading &quot;Play over 60+ Games and Win
          Cash,&quot; with icons for Rummy, Teen Patti, Texas Poker, Domino, Ludo, Dragon &amp; Tiger,
          Andar Bahar and Up Down all visible on the same page. Whether 123 Rummy is actually rummy-only
          or a multi-game app that kept a rummy-first name is unresolved from what&apos;s public so far.
        </p>
        <p>
          For the rest of the network, see the{" "}
          <Link href="/blog/all-yono-games">all Yono games directory</Link>.
        </p>
      </ContentSection>

      <ContentSection heading="Download Status">
        <p>
          Download 123 Rummy here. It is not an official store link, and we may earn a commission if you
          use it. AllYonoArcade.com does not host APK files or operate 123 Rummy. The operator&apos;s
          download page doesn&apos;t list an APK file size, unlike some other apps in this network.
        </p>
        <p>
          <a
            href={REFERRAL_LINK}
            {...EXTERNAL}
            className="btn-brand inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold"
            style={{
              background: "linear-gradient(135deg, var(--color-cyan-400), var(--color-magenta-400))",
              color: "#1a0e00",
            }}
          >
            Download 123 Rummy
          </a>
        </p>
      </ContentSection>

      <ContentSection heading="Signup Bonus — One Figure, No Currency Specified">
        <p>
          100 is the number the operator&apos;s landing page shows for a signup bonus, but it&apos;s
          presented with no currency symbol and no range. Unlike Rush Gala&apos;s clearly stated
          Rs.50-to-Rs.500 span, 123 Rummy&apos;s own listing doesn&apos;t say whether that 100 is
          rupees, points, or something else, and gives no minimum deposit or withdrawal figure alongside
          it. Nothing here is independently confirmed; it&apos;s what the operator&apos;s page currently
          says.
        </p>
      </ContentSection>

      <ContentSection heading="Game Lineup — If the Multi-Game Claim Holds">
        <p>
          Eight game icons appear on the operator&apos;s landing page &mdash; Rummy, Teen Patti, Texas
          Poker, Domino, Ludo, Dragon &amp; Tiger, Andar Bahar and Up Down &mdash; next to the
          &quot;60+ Games&quot; tagline that implies many more beyond those eight. Rummy, Teen Patti,
          Texas Poker and Domino are familiar card and tile formats; Ludo is a board race game; Dragon
          &amp; Tiger and Andar Bahar are two-outcome card-comparison games; Up Down looks like a dice or
          card-reveal format going by the name alone. We haven&apos;t installed 123 Rummy to confirm how
          many of these are actually playable versus listed for marketing, and the labels come from the
          operator&apos;s page rather than our own testing.
        </p>
      </ContentSection>

      <ContentSection heading="Promo Code Status">
        <p>
          No fixed 123 Rummy promo code has been confirmed yet. Check our{" "}
          <Link href="/promo-codes">promo codes page</Link> for daily-updated codes across all
          platforms &mdash; if a 123 Rummy code is released, it will be added there.
        </p>
      </ContentSection>

      <ContentSection heading="What's Still Unverified">
        <p>
          Several things about 123 Rummy remain unconfirmed on our end: the actual currency and range
          behind that &quot;100&quot; bonus figure, minimum deposit and withdrawal thresholds, the
          APK&apos;s file size, and whether it&apos;s really a rummy-only app or the multi-game platform
          its own tagline describes. We also haven&apos;t run our usual technical check &mdash; package
          name, permission list, signing certificate &mdash; the same standard covered in our{" "}
          <Link href="/is-yono-arcade-safe">is Yono Arcade safe</Link> methodology. This page will update
          once any of that gets confirmed.
        </p>
      </ContentSection>

      <Callout tone="info" title="Pre-launch listing no longer applies">
        <p>
          AllYonoArcade.com does not develop, host, or operate 123 Rummy or any other app in this
          directory. This page was originally a pre-launch listing; it now reflects the live app and
          will keep updating as package, permission, and bonus details get verified.
        </p>
      </Callout>

      <FAQSection
        items={[
          {
            question: "Has 123 Rummy launched?",
            answer: "Yes — it launched 16 November 2026 at 8:00 AM IST. The download link is above.",
          },
          {
            question: "Where can I download 123 Rummy?",
            answer:
              "The link is live — use the download button in the \"Download Status\" section above.",
          },
          {
            question: "Is 123 Rummy only a rummy app?",
            answer:
              "Its name suggests so, but the operator's own landing page advertises \"60+ Games\" with icons for Teen Patti, Texas Poker, Domino, Ludo, Dragon & Tiger, Andar Bahar and Up Down alongside Rummy. We haven't confirmed which of those are actually part of the app.",
          },
          {
            question: "What is 123 Rummy's welcome bonus?",
            answer:
              "The operator's listing shows a flat \"100\" with no currency or range stated, unlike some other apps in this network that specify a rupee range. Not independently verified.",
          },
          {
            question: "Is there a 123 Rummy promo code?",
            answer:
              "No fixed code has been confirmed yet. Check our promo codes page for the current status.",
          },
          {
            question: "Is \"123rummy\" the same thing as \"123 Rummy\"?",
            answer:
              "Yes — they're the same app. \"123rummy\" is simply how people type the name when searching, with no space.",
          },
        ]}
      />
    </>
  );
}
