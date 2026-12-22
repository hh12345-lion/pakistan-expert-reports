import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { FAQSection } from "@/components/ui/FAQSection";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createMetadata } from "@/lib/metadata";
import { getProfilePage, profilePages } from "@/data/profile-pages";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return profilePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = getProfilePage((await params).slug);
  if (!page) return {};
  return createMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/asylum-profiles/${page.slug}`,
  });
}

export default async function ProfilePageRoute({ params }: Props) {
  const page = getProfilePage((await params).slug);
  if (!page) notFound();

  const crumbs = [{ label: "Home", href: "/" }, { label: "Profiles", href: "/#profiles" }, { label: page.label }];
  const links = [
    { label: "Current Pakistan CPINs and country guidance", href: "/cpin-country-guidance" },
    ...profilePages.filter((p) => p.slug !== page.slug).map((p) => ({ label: p.label, href: `/asylum-profiles/${p.slug}` })),
  ];

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} faqs={page.faqs} />
      <PageShell title={page.h1} subtitle={page.intro} breadcrumbs={crumbs}>
        {page.sections.map((section) => (
          <section key={section.heading} className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-[#191D18]">{section.heading}</h2>
            {section.paragraphs?.map((p) => (
              <p key={p.slice(0, 40)} className="mt-4 leading-relaxed text-[#3F433E]">
                {p}
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-[#3F433E] marker:text-[#801F37]">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <section className="border-t border-[#CCD1C5] pt-6 text-sm">
          <h2 className="font-display text-lg font-semibold text-[#191D18]">Sources</h2>
          <ul className="mt-3 space-y-2">
            {page.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="text-[#801F37] underline underline-offset-2" rel="noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <FAQSection faqs={page.faqs} title="Common questions" />
        <RelatedLinks links={links} />
      </PageShell>
    </>
  );
}
