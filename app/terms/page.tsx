import { PageShell } from "@/components/layout/PageShell";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Terms of Use | Pakistan Expert Reports",
  description: "Terms of use for pakistanexpertreports.com",
  path: "/terms",
  noindex: true,
  follow: true,
});

export default function TermsPage() {
  const crumbs = [{ label: "Home", href: "/" }, { label: "Terms" }];

  return (
    <>
      <PageJsonLd breadcrumbs={crumbs} />
      <PageShell title="Terms of Use" breadcrumbs={crumbs}>
        {/* Replaced 23 Dec 2026: through our service operate independently and owe their primary duty to the tribunal under Immigration Tribunal Practice Direction paragraph 10. */}
        <p className="text-[#3D4654] leading-relaxed">
          Pakistan Expert Reports is a service connecting immigration solicitors with qualified
          Pakistan country experts. We are not a law firm and do not provide legal advice. Expert reports instructed
          through our service operate independently and owe their primary duty to the tribunal under section 9
          of the First-tier Tribunal Practice Direction of 1 November 2024.
        </p>
        <p className="mt-4 text-[#3D4654] leading-relaxed">
          Fees quoted are indicative and confirmed on instruction. Cancellation terms are agreed between the instructing
          solicitor and the expert at the point of engagement.
        </p>
      </PageShell>
    </>
  );
}
