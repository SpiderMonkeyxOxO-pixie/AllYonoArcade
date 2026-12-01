import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../../../components/sections/PageHeader";
import ContentSection from "../../../components/sections/ContentSection";
import Callout from "../../../components/sections/Callout";
import FAQSection from "../../../components/sections/FAQSection";
import RelatedLinks from "../../../components/sections/RelatedLinks";
import GuideImage from "../../../components/sections/GuideImage";

const TITLE = "Spin Dost APK Download & Promo Code — Live Now";
const META_TITLE = "Spin Dost APK Download & Promo Code — Live Now";
const DESCRIPTION =
  "Spin Dost launched 1 Dec 2026 on the Yono network. Download link, bonus status, and an honest note on what we still don't know about the game type.";
const URL = "https://allyonoarcade.com/blog/spin-dost-apk-download";
const IMAGE = "https://allyonoarcade.com/images/guides/spin-dost-apk-download.webp";
const PUBLISHED = "2026-11-27";
const LAST_REVIEWED = "2026-12-01";
const REFERRAL_LINK = "https://spindostagenthub.me/?code=HVSPA1H57CQ&t=1796093073";
const EXTERNAL = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

const ANSWER =
  "Spin Dost went live 1 December 2026 at 8:00 AM IST on the Yono network. What it actually plays like is still an open question: the gold-and-green casino-marquee wordmark and the poker-chip icon with a spade on its face don't point clearly to one genre over another, and we haven't installed or tested the app ourselves yet. Everything below reflects what's confirmed (the name, the launch date, and the download link) rather than verified gameplay details.";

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
    { "@type": "ListItem", position: 3, name: "Spin Dost APK Download", item: URL },
  ],
};

export default function SpinDostApkDownloadPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <PageHeader eyebrow="Live Platform" title={TITLE} answer={ANSWER} />

      <div className="mx-auto max-w-[760px] px-4 sm:px-6 -mt-2 mb-2 text-[12.5px] text-[var(--color-ink-400)]">
        Published: November 27, 2026 &middot; Last reviewed: December 1, 2026
      </div>

      <RelatedLinks />

      <GuideImage
        src="/images/guides/spin-dost-apk-download.webp"
        alt="Spin Dost APK download and launch day status — promo code and welcome bonus status, game type still unconfirmed"
        className="mx-auto max-w-[760px] px-4 sm:px-6 mt-2"
      />

      <ContentSection heading="What is Spin Dost?">
        <p>
          Spin Dost is the newest app to join the Yono network, live as of 1 December 2026 at 8:00 AM
          IST. We don&apos;t have a confirmed answer yet for what kind of game it actually is. See the
          &quot;Game Type&quot; section below for why the branding doesn&apos;t settle that on its own.
          Nothing past the download link on this page comes from hands-on testing; it&apos;s
          what&apos;s confirmed from the launch itself.
        </p>
        <p>
          For the rest of the network, see the{" "}
          <Link href="/blog/all-yono-games">all Yono games directory</Link>.
        </p>
      </ContentSection>

      <ContentSection heading="Download Status">
        <p>
          Download Spin Dost here. It&apos;s not an official store listing, and we may earn a
          commission if you use it. AllYonoArcade.com does not host APK files or operate Spin Dost.
          File size hasn&apos;t been checked on our end yet, so we&apos;re not listing a number until
          we have one.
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
            Download Spin Dost
          </a>
        </p>
      </ContentSection>

      <ContentSection heading="Welcome Bonus — Not Yet Confirmed">
        <p>
          No welcome bonus figure has been checked on our side as of launch. Some other apps in this
          network list a randomized range at signup; we&apos;re not assuming Spin Dost follows the
          same pattern until we&apos;ve seen its own listing confirm one. This section will be filled
          in once that&apos;s verified.
        </p>
      </ContentSection>

      <ContentSection heading="Promo Code Status">
        <p>
          No fixed Spin Dost promo code has turned up yet. Check our{" "}
          <Link href="/promo-codes">promo codes page</Link> for daily-updated codes across all
          platforms; if one surfaces for Spin Dost, it will be added there.
        </p>
      </ContentSection>

      <ContentSection heading="Game Type — Still Unconfirmed">
        <p>
          Unlike some other launches in this network, Spin Dost&apos;s own branding doesn&apos;t
          settle what kind of game is inside the install. The marquee-style wordmark and jackpot
          framing would normally point toward a slots app, but the icon sitting alongside it is a
          poker chip stamped with a spade (the standard card-suit symbol), which points just as
          plausibly toward rummy or another card format instead. Those two signals pull in different
          directions, so we&apos;re not picking one. This section gets replaced with the actual answer
          once the app has been installed and checked.
        </p>
      </ContentSection>

      <ContentSection heading="What's Still Unverified">
        <p>
          Game type, welcome bonus, promo code and file size are all open as of launch; see the
          sections above for each. The APK itself hasn&apos;t been through our usual technical check
          either: package name, permission list, signing certificate, the same standard covered in our{" "}
          <Link href="/is-yono-arcade-safe">is Yono Arcade safe</Link> methodology. This page will be
          updated once that work is done.
        </p>
      </ContentSection>

      <Callout tone="info" title="Live, but several details are still pending">
        <p>
          AllYonoArcade.com does not develop, host, or operate Spin Dost or any other app in this
          directory. The download link above is live; the game type, bonus amount and file size on
          this page are not yet verified and will be updated as we check them.
        </p>
      </Callout>

      <FAQSection
        items={[
          {
            question: "Has Spin Dost launched?",
            answer: "Yes, it went live 1 December 2026 at 8:00 AM IST. The download link is above.",
          },
          {
            question: "Where can I download Spin Dost?",
            answer:
              "The link is now live. Use the download button in the \"Download Status\" section above.",
          },
          {
            question: "What kind of game is Spin Dost?",
            answer:
              "Still unconfirmed. The branding points in two different directions at once (slots-style framing, a card-suit icon) and we haven't installed the app ourselves yet. This will be updated once we know.",
          },
          {
            question: "What is Spin Dost's welcome bonus?",
            answer: "Not yet confirmed. Check back as we verify this post-launch.",
          },
          {
            question: "Is there a Spin Dost promo code?",
            answer: "No fixed code has turned up yet. Check our promo codes page for the current status.",
          },
          {
            question: "How big is the Spin Dost app?",
            answer: "Not yet confirmed. We'll add the file size once we've checked it ourselves.",
          },
        ]}
      />
    </>
  );
}
