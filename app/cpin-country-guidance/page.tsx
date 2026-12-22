import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { FAQSection } from "@/components/ui/FAQSection";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createMetadata } from "@/lib/metadata";
import { CPIN_CHECKED, CPIN_COLLECTION_URL, countryGuidance, cpinFaqs, cpinNotes, withdrawnNotes } from "@/data/cpin-notes";
import { profilePages } from "@/data/profile-pages";

export const metadata = createMetadata({
  title: "Pakistan CPIN 2026: Current Home Office Notes",
  description:
    "Every current Pakistan CPIN, with dates, versions and what each says, plus the notes withdrawn in 2025 and 2026 and the country guidance cases still in force.",
  path: "/cpin-country-guidance",
});

const crumbs = [{ label: "Home", href: "/" }, { label: "Pakistan CPINs" }];
const h2 = "font-display text-2xl font-semibold text-[#191D18]";
const link = "text-[#801F37] underline underline-offset-2";

export default function CpinPage() {
  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} faqs={cpinFaqs} />
      <PageShell
        title="Pakistan CPINs and country guidance: what is current"
        subtitle="The Home Office notes used to decide Pakistani asylum claims, what each one says, and which have been withdrawn."
        breadcrumbs={crumbs}
      >
        <p className="leading-relaxed text-[#3F433E]">
          Four of the eight current notes were published in 2026, and three older ones have gone since April 2025. Checked
          against the{" "}
          <a href={CPIN_COLLECTION_URL} className={link} rel="noopener">
            gov.uk collection
          </a>{" "}
          on {CPIN_CHECKED}. Always confirm the version there before you file.
        </p>

        <h2 className={`mt-10 ${h2}`}>Current Pakistan CPINs</h2>
        <ul className="mt-4 border-t border-[#CCD1C5]">
          {cpinNotes.map((n) => (
            <li key={n.title} className="border-b border-[#CCD1C5] py-5">
              <h3 className="font-display text-lg font-semibold text-[#191D18]">{n.title}</h3>
              <p className="mt-1 text-sm text-[#801F37]">
                {n.date}, Version {n.version}
              </p>
              <p className="mt-2 leading-relaxed text-[#3F433E]">{n.says}</p>
              <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                <a href={n.href} className={link} rel="noopener">
                  Read the note on gov.uk
                </a>
                {n.profile ? (
                  <Link href={`/asylum-profiles/${n.profile}`} className={link}>
                    Expert evidence for these claims
                  </Link>
                ) : null}
              </p>
            </li>
          ))}
        </ul>

        <h2 className={`mt-10 ${h2}`}>Withdrawn notes to watch for</h2>
        <p className="mt-4 leading-relaxed text-[#3F433E]">
          Older refusals, skeleton arguments and expert reports may still cite these. They are no longer current Home Office
          policy.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-[#3F433E] marker:text-[#801F37]">
          {withdrawnNotes.map((n) => (
            <li key={n.title}>
              <strong className="font-semibold text-[#191D18]">{n.title}.</strong> {n.detail}
            </li>
          ))}
        </ul>

        <h2 className={`mt-10 ${h2}`}>Country guidance cases</h2>
        <ul className="mt-4 border-t border-[#CCD1C5]">
          {countryGuidance.map((c) => (
            <li key={c.name} className="border-b border-[#CCD1C5] py-4">
              <p className="font-semibold text-[#191D18]">{c.name}</p>
              <p className="mt-1 leading-relaxed text-[#3F433E]">{c.note}</p>
            </li>
          ))}
        </ul>

        <h2 className={`mt-10 ${h2}`}>Where expert evidence goes further than a CPIN</h2>
        <p className="mt-4 leading-relaxed text-[#3F433E]">
          The two September 2026 notes speak about Pakistan in general. Both leave the outcome to the individual facts, and
          that is where a country expert helps: the appellant&rsquo;s own district, community and profile, what the local
          police have done in similar cases, and whether a named city is a realistic place to live. An expert can also say
          what has changed since a note&rsquo;s sources were collected.
        </p>

        <FAQSection faqs={cpinFaqs} title="Pakistan CPIN questions" />
        <RelatedLinks links={profilePages.map((p) => ({ label: p.label, href: `/asylum-profiles/${p.slug}` }))} />
      </PageShell>
    </>
  );
}
