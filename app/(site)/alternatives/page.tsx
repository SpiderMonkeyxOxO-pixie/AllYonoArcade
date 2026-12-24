import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../../components/sections/PageHeader";
import ContentSection from "../../components/sections/ContentSection";
import BulletList from "../../components/sections/BulletList";
import Callout from "../../components/sections/Callout";
import FAQSection from "../../components/sections/FAQSection";
import RelatedLinks from "../../components/sections/RelatedLinks";
import GuideImage from "../../components/sections/GuideImage";
import ApkCheckTable from "../../components/sections/ApkCheckTable";
import { APK_CHECKED, APK_CHECKS } from "../../lib/apk-checks";
import { LAW_SENTENCE } from "../../lib/legal";

const COUNT = APK_CHECKS.length;
const TITLE = "Yono Arcade and Similar Apps: 28 APKs Compared";
const DESCRIPTION =
  "Is Yono Arcade connected to Jaiho Arcade, Club INR or Win Rummy? We opened 28 app files and found one signing key. See each package name.";
const URL = "https://allyonoarcade.com/alternatives";
const IMAGE = "/images/guides/yono-apps-same-signing-key.webp";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, images: [{ url: `https://allyonoarcade.com${IMAGE}` }] },
  twitter: { title: TITLE, description: DESCRIPTION },
};

export default function AlternativesPage() {
  return (
    <>
      <PageHeader
        eyebrow="App comparison"
        title="Is Yono Arcade Connected to Other Yono Apps?"
        answer={`At the file level, yes. On ${APK_CHECKED} we opened the Android files of Yono Arcade and ${COUNT - 1} similar apps, and all ${COUNT} were signed with the same key. They still install as separate apps, and the files don't say who owns each brand.`}
      />

      <div className="mx-auto max-w-[760px] px-4 sm:px-6 -mt-2 mb-2 text-[12.5px] text-[var(--color-ink-400)]">
        Files checked: {APK_CHECKED}. We read them on a computer and did not install or play the apps.
      </div>

      <GuideImage
        src={IMAGE}
        alt="App icons for Yono Arcade, Spin Gold, Club INR, Win Rummy, Maha Games and other apps joined by lines to one signing key"
        className="mx-auto max-w-[760px] px-4 sm:px-6 mt-2"
      />

      <ContentSection heading="What the files have in common">
        <p>
          We opened each app&apos;s download page, saved the APK it offered and read the file. Four
          things matched across all {COUNT}:
        </p>
        <BulletList
          items={[
            <><strong>Signing certificate.</strong> Every file carries a certificate named &quot;lamislot&quot; with the same SHA-256 fingerprint, starting 5c:bb:22 and ending a8:ee:ea.</>,
            <><strong>Permissions.</strong> Each asks for the same nine, none of which cover SMS, contacts, camera or location.</>,
            <><strong>Download server.</strong> The sites have different addresses, but every file came from one storage host.</>,
            <><strong>Download method.</strong> Each site reads a visitor ID from your browser and then hands you a file tagged for that visit.</>,
          ]}
        />
        <p>
          The contents overlap too. Of the 1,930 files packed inside Yono Arcade, about 85% are
          byte-for-byte identical in 26 of the other apps. DhanGame is the exception: it has the
          same signature, but only 311 of those files match, so it looks like a different build.
        </p>
      </ContentSection>

      <ContentSection heading={`All ${COUNT} apps we checked`}>
        <ApkCheckTable />
        <p>
          Versions change, and these brands move between web addresses, so treat the last two
          columns as a record of {APK_CHECKED}. The package name is the part that should stay the
          same.
        </p>
      </ContentSection>

      <ContentSection heading="What a shared key does and doesn't tell you">
        <p>
          An Android app is signed with a private key, and an update only installs if it is signed
          with that same key. So whoever holds this one can issue updates for every app in the
          table.
        </p>
        <p>
          That could be one company running all the brands. It could also be a software supplier that
          builds and signs apps for separate operators. The certificate gives no company name we can
          trace, so we can&apos;t say which. YonoArcade.com itself names{" "}
          <Link href="/blog/who-operates-yono-arcade">Yono Tech Private Limited</Link> as its
          operator.
        </p>
      </ContentSection>

      <Callout tone="warning" title="A matching certificate doesn't prove you have Yono Arcade">
        <p>
          The same certificate is on {`${COUNT - 1} other apps`}, so on its own it can&apos;t tell them apart.
          Check the package name as well: Yono Arcade is <code>com.arcade.games.yo</code>.
        </p>
      </Callout>

      <ContentSection heading={'Why so many of these sites say "60+ Games"'}>
        <p>
          The download pages are largely one template with the name and colours changed. The line
          &quot;Play over 60+ Games and Win Cash&quot; appears on 22 of them, including sites for
          apps with &quot;Rummy&quot; in the name. So do the same eight game pictures: Rummy, Teen
          Patti, Texas Poker, Domino, Ludo, Dragon &amp; Tiger, Andar Bahar and Up Down.
        </p>
        <p>
          We wouldn&apos;t choose between two of these apps on that number. YonoArcade.com uses a
          different page and says &quot;25+ games&quot;; the ten it names are in our{" "}
          <Link href="/all-games">Yono Arcade games list</Link>.
        </p>
      </ContentSection>

      <ContentSection heading="Names that don't match what you'd install">
        <BulletList
          items={[
            <><strong>KKK Rummy.</strong> The page says KKK Rummy, but the file installs as Saga Slots.</>,
            <><strong>Jaiho Spin.</strong> The browser tab on jaihospinss.com reads &quot;Rummy Zip&quot;, while the file it serves is Jaiho Spin.</>,
            <><strong>Arcade 91 and Spin Arcade.</strong> We searched for both in November 2026 and found no official site, store listing or APK for either. If someone offers you one, there is nothing here to compare it with.</>,
          ]}
        />
        <p>
          Jaiho Arcade has the closest name to Yono Arcade, and we compared the two in more detail
          in <Link href="/blog/jaiho-arcade-vs-yono-arcade">Jaiho Arcade vs Yono Arcade</Link>.
        </p>
      </ContentSection>

      <Callout tone="info" title="Real money and the law">
        <p>These apps are promoted as real-money games. {LAW_SENTENCE} 18+ only.</p>
      </Callout>

      <RelatedLinks />

      <FAQSection
        heading="Questions about similar apps"
        items={[
          {
            question: "Are Yono Arcade and Club INR, Rummy 91 or Win Rummy the same app?",
            answer:
              "No. Each has its own package name, so they install separately. Their files were signed with the same key as Yono Arcade's and share most of the same contents.",
          },
          {
            question: "Do all these apps belong to one company?",
            answer:
              "We can't confirm that. The shared key shows that one party signed all the files. It doesn't show who owns or runs each brand.",
          },
          {
            question: "Can I use a Yono Arcade promo code or account in another app?",
            answer:
              "We haven't tested it. Treat accounts, balances and codes as separate unless the app itself says otherwise.",
          },
          {
            question: "Does this check mean the apps are safe?",
            answer:
              "No. It covers how the files were signed and what they ask for. It says nothing about payouts, fairness, support or how your data is handled.",
          },
        ]}
      />
    </>
  );
}
