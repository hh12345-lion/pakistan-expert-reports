import { profilePages } from "../../data/profile-pages";

/** Legacy and retired content routes → landing folio, FAQ, or brief form */
export const SEO_SLUG_REDIRECTS: Record<string, string> = {
  "/contact": "/send-brief",
  "/how-to-instruct": "/#process",
  "/guides": "/faq",
  "/guides/ahmadi-asylum-pakistan": "/asylum-profiles/ahmadi-muslims-pakistan",
  "/guides/ahmadi-asylum-pakistan-guide": "/asylum-profiles/ahmadi-muslims-pakistan",
  "/guides/blasphemy-pakistan-guide": "/asylum-profiles/blasphemy-accusations-pakistan",
  "/guides/blasphemy-pakistan-expert-guide": "/asylum-profiles/blasphemy-accusations-pakistan",
  "/guides/honour-based-violence": "/asylum-profiles/women-honour-based-violence",
  "/guides/honour-based-violence-pakistan": "/asylum-profiles/women-honour-based-violence",
  "/guides/pakistan-political-asylum": "/faq",
  "/guides/pakistan-political-asylum-guide": "/faq",
  "/guides/pakistan-cpin-guide": "/cpin-country-guidance",
  "/guides/instructing-pakistan-expert": "/#process",
  "/asylum-profiles": "/#profiles",
  "/asylum-profiles/ahmadi-muslims": "/asylum-profiles/ahmadi-muslims-pakistan",
  // "/asylum-profiles/ahmadi-muslims-pakistan": live page again (December 2026)
  "/asylum-profiles/blasphemy": "/asylum-profiles/blasphemy-accusations-pakistan",
  // "/asylum-profiles/blasphemy-accusations-pakistan": live page again (December 2026)
  "/asylum-profiles/women-hbv": "/asylum-profiles/women-honour-based-violence",
  // "/asylum-profiles/women-honour-based-violence": live page again (December 2026)
  "/asylum-profiles/lgbtq-pakistan": "/asylum-profiles/lgbtq-asylum-pakistan",
  // "/asylum-profiles/lgbtq-asylum-pakistan": live page again (December 2026)
  "/asylum-profiles/political-persecution": "/#profiles",
  "/asylum-profiles/political-persecution-pakistan": "/#profiles",
  // "/asylum-profiles/shia-muslims-pakistan": live page again (December 2026)
  "/asylum-profiles/christians-religious-minorities": "/#profiles",
  "/asylum-profiles/actors-of-protection-pakistan": "/#profiles",
  "/case-types": "/#process",
  "/case-types/asylum-appeal-ftt": "/#process",
  "/case-types/upper-tribunal-pakistan": "/#process",
  "/case-types/ahmadi-asylum-claims": "/asylum-profiles/ahmadi-muslims-pakistan",
  "/case-types/blasphemy-asylum": "/asylum-profiles/blasphemy-accusations-pakistan",
  "/case-types/blasphemy-asylum-pakistan": "/asylum-profiles/blasphemy-accusations-pakistan",
  "/case-types/hbv-pakistan": "/asylum-profiles/women-honour-based-violence",
  "/case-types/honour-based-violence-pakistan": "/asylum-profiles/women-honour-based-violence",
  "/case-types/deportation-removal-pakistan": "/#process",
  "/case-types/fresh-claims-pakistan": "/#process",
  "/case-types/political-claim": "/#profiles",
  "/case-types/political-claim-pakistan": "/#profiles",
  "/services": "/#reports",
  "/services/country-condition-reports": "/#reports",
  "/services/ahmadi-asylum-reports": "/asylum-profiles/ahmadi-muslims-pakistan",
  "/services/blasphemy-expert-reports": "/asylum-profiles/blasphemy-accusations-pakistan",
  "/services/honour-based-violence-reports": "/asylum-profiles/women-honour-based-violence",
  "/services/lgbtq-asylum-reports": "/asylum-profiles/lgbtq-asylum-pakistan",
  "/services/lgbtq-asylum-pakistan": "/asylum-profiles/lgbtq-asylum-pakistan",
  "/services/political-persecution-reports": "/#reports",
  "/services/cpin-challenge-reports": "/cpin-country-guidance",
  "/services/cpin-challenge": "/cpin-country-guidance",
  "/services/expert-oral-evidence": "/#reports",
  "/services/oral-evidence": "/#reports",
  // "/cpin-country-guidance": live page again (December 2026)
  "/qualifications": "/#evidence",
  "/glossary": "/faq",
  "/what-is-a-pakistan-expert-report": "/",
  "/what-is-a-pakistan-expert-witness": "/",
  "/fees": "/#process",
  "/experts": "/#evidence",
};

const PREFIX_REDIRECTS: { prefix: string; to: string }[] = [
  { prefix: "/asylum-profiles/", to: "/#profiles" },
  { prefix: "/case-types/", to: "/#process" },
  { prefix: "/services/", to: "/#reports" },
  { prefix: "/guides/", to: "/faq" },
];

/** Pages that exist, so the prefix rules above must not catch them. */
const LIVE_PATHS = new Set(["/cpin-country-guidance", ...profilePages.map((p) => `/asylum-profiles/${p.slug}`)]);

export function resolveLegacyRedirect(pathname: string): string | undefined {
  if (LIVE_PATHS.has(pathname)) return undefined;
  if (SEO_SLUG_REDIRECTS[pathname]) return SEO_SLUG_REDIRECTS[pathname];
  for (const { prefix, to } of PREFIX_REDIRECTS) {
    if (pathname.startsWith(prefix)) return to;
  }
  return undefined;
}
