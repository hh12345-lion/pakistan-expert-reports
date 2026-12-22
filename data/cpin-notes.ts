import type { FAQ } from "@/lib/schema";

/** The gov.uk Pakistan collection as it stood on 22 December 2026 (page last updated 25 September 2026). */
export const CPIN_COLLECTION_URL = "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes";
export const CPIN_CHECKED = "22 December 2026";

export type CpinNote = { title: string; date: string; version: string; says: string; href: string; profile?: string };

export const cpinNotes: CpinNote[] = [
  { title: "Sufficiency of protection", date: "September 2026", version: "5.0", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-sufficiency-of-protection-pakistan-september-2026-accessible",
    says: "In general, a person who fears a non-state actor or a rogue state actor is likely to be able to obtain protection. Replaces the note on actors of protection." },
  { title: "Internal relocation", date: "September 2026", version: "3.0", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-internal-relocation-pakistan-september-2026-accessible",
    says: "In general, a person who fears a non-state or rogue state actor is likely to be able to move to another part of Pakistan." },
  { title: "Christians and Christian converts", date: "July 2026", version: "6.0", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-christians-and-christian-converts-pakistan-july-2026-accessible", profile: "blasphemy-accusations-pakistan",
    says: "Christians by birth are unlikely to be at real risk in general. Open converts from Islam may be, as may people facing formal blasphemy charges." },
  { title: "Political parties and affiliation", date: "February 2026", version: "3.0", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-political-parties-and-affiliation-pakistan-february-2026-accessible",
    says: "High-profile opposition leaders and vocal critics are likely to be at risk from the state. Ordinary members and supporters are unlikely to be." },
  { title: "Sexual orientation and gender identity", date: "November 2025", version: "6.0", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-sexual-orientation-and-gender-identity-or-expression-pakistan-november-2025-accessible", profile: "lgbtq-asylum-pakistan",
    says: "LGBT+ people are likely to face persecution from non-state actors. Protection is unlikely for lesbian, gay and bisexual people." },
  { title: "Women fearing gender-based violence", date: "October 2025", version: "6.0", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-women-fearing-gender-based-violence-pakistan-november-2022-accessible", profile: "women-honour-based-violence",
    says: "Women form a particular social group. Protection is said to be likely in general, though enforcement is recorded as inconsistent." },
  { title: "Ahmadis", date: "March 2025", version: "6.0", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-ahmadis-pakistan-march-2025-accessible", profile: "ahmadi-muslims-pakistan",
    says: "Ahmadis who practise openly are likely to be at real risk from the state, which is able but unwilling to protect them." },
  { title: "Healthcare and medical treatment", date: "July 2024", version: "3.0", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-healthcare-and-medical-treatment-pakistan-july-2024-accessible",
    says: "Country information on medical treatment, used mainly in Article 3 health claims." },
];

export const withdrawnNotes = [
  { title: "Actors of protection", detail: "Removed 25 September 2026. The note on sufficiency of protection now covers the subject." },
  { title: "Hazaras (July 2022)", detail: "Removed 15 April 2026 as no longer valid." },
  { title: "Shia Muslims", detail: "Removed 24 April 2025, with no plans to update it." },
  { title: "Documentation", detail: "Removed 9 July 2024 as out of date." },
];

export const countryGuidance = [
  { name: "MN and others (Ahmadis) [2012] UKUT 389 (IAC)", note: "Read with WA (Pakistan) [2019] EWCA Civ 302, which removed the \u201cparticular importance\u201d test." },
  { name: "SM (lone women - ostracism) [2016] UKUT 67 (IAC)", note: "Lone women, relocation and access to shelters." },
  { name: "KA and Others (domestic violence) [2010] UKUT 216 (IAC)", note: "Confirmed as still valid in SM. The 2025 note on women records newer information on honour killing." },
  { name: "AH (Sufficiency of Protection, Sunni Extremists) [2002] UKIAT 05862", note: "Cited in the September 2026 protection note, with the reported case of AW [2011] UKUT 31 (IAC)." },
];

export const cpinFaqs: FAQ[] = [
  {
    question: "What is a CPIN?",
    answer:
      "A Country Policy and Information Note. The Home Office publishes them for its own decision makers. Each one sets out country information and the Home Office\u2019s general view on risk, protection and relocation for a type of claim.",
  },
  {
    question: "Which Pakistan CPINs are current?",
    answer:
      "Eight are listed on gov.uk: sufficiency of protection and internal relocation (September 2026), Christians and Christian converts (July 2026), political parties (February 2026), sexual orientation and gender identity (November 2025), women fearing gender-based violence (October 2025), Ahmadis (March 2025) and healthcare (July 2024).",
  },
  {
    question: "Is a CPIN binding on the tribunal?",
    answer:
      "No. It is Home Office policy and evidence, not law. Country guidance cases carry more weight, and a tribunal can prefer independent expert evidence that is better reasoned or more specific to the appellant.",
  },
  {
    question: "What should be checked before relying on a Pakistan CPIN?",
    answer:
      "Its version number and date, whether it is still published, the cut-off date for its sources, and whether it deals with the appellant\u2019s own profile and area rather than Pakistan in general.",
  },
];
