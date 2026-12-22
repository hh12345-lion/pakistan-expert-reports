import type { FAQ } from "@/lib/schema";

/**
 * Full pages for the main Pakistani asylum profiles (/asylum-profiles/<slug>).
 * Checked against the Home Office Pakistan CPIN collection on 22 December 2026. Recheck when a note changes.
 */
export type ProfilePage = {
  slug: string;
  label: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
  sources: { label: string; href: string }[];
  faqs: FAQ[];
};

const CPIN = "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes";

export const profilePages: ProfilePage[] = [
  {
    slug: "ahmadi-muslims-pakistan",
    label: "Ahmadi asylum claims",
    metaTitle: "Ahmadi Asylum Claims: Pakistan Country Expert Evidence",
    metaDescription:
      "Country expert evidence for Ahmadi asylum claims from Pakistan: the March 2025 CPIN, MN and Others, WA (Pakistan), open practice of faith, and state protection.",
    h1: "Ahmadi asylum claims: Pakistan country evidence",
    intro:
      "Most Ahmadi appeals turn on how the appellant would practise their faith on return, and why. Country evidence shows what open practice leads to in the place they would live.",
    sections: [
      {
        heading: "The current Home Office position",
        paragraphs: [
          "The March 2025 CPIN (Version 6.0) says Ahmadis who openly practise their faith, beyond what domestic law permits, are likely to face a real risk of persecution or serious harm from the state. In general it treats the state as able but unwilling to provide effective protection.",
          "It also says internal relocation is unlikely to be reasonable for a person who wishes to practise openly, because the anti-Ahmadi laws apply across the country.",
        ],
      },
      {
        heading: "Country guidance: MN and Others, read with WA (Pakistan)",
        paragraphs: [
          "MN and others (Ahmadis - country conditions - risk) Pakistan CG [2012] UKUT 389 (IAC) remains the country guidance. It separates Ahmadis who practise openly from those who practise on a restricted basis that does not break Pakistani law.",
          "One part should no longer be followed. In WA (Pakistan) v SSHD [2019] EWCA Civ 302, the Court of Appeal held that open practice does not have to be of \u201cparticular importance\u201d to the claimant. If a material reason for living quietly would be to avoid persecution, the claim is likely to be a valid one.",
        ],
      },
      {
        heading: "What a country expert can address",
        bullets: [
          "How sections 298B and 298C of the Pakistan Penal Code, and section 295C, are used against Ahmadis in practice",
          "What happens to people who preach, worship openly or are known locally as Ahmadi",
          "Conditions in the appellant\u2019s own district, and in any city proposed for relocation",
          "Whether the claimed events fit what is known of the area and the period",
          "How local police respond to threats, attacks on places of worship and blasphemy complaints",
        ],
      },
      {
        heading: "What to send with the brief",
        bullets: [
          "The refusal letter, interview records and witness statement",
          "Evidence of religious practice in Pakistan and in the UK",
          "Any letter from the Ahmadiyya Muslim Association UK",
          "The home town and any place the Home Office says the appellant could move to",
        ],
      },
    ],
    sources: [
      { label: "Home Office CPIN: Ahmadis, Pakistan, March 2025", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-ahmadis-pakistan-march-2025-accessible" },
      { label: "MN and others (Ahmadis) Pakistan CG [2012] UKUT 389 (IAC)", href: "https://tribunalsdecisions.service.gov.uk/utiac/2012-ukut-389" },
    ],
    faqs: [
      {
        question: "Does an Ahmadi have to show that open practice is of particular importance to them?",
        answer:
          "No. That wording in MN and Others was disapproved by the Court of Appeal in WA (Pakistan) [2019] EWCA Civ 302. The question is whether avoiding persecution would be a material reason for the person living quietly on return.",
      },
      {
        question: "Can an Ahmadi be expected to relocate within Pakistan?",
        answer:
          "The March 2025 CPIN says relocation is unlikely to be reasonable for a person who wishes to practise their faith openly, because the restrictions apply nationwide. Each case still turns on its own facts.",
      },
    ],
  },
  {
    slug: "women-honour-based-violence",
    label: "Honour-based violence",
    metaTitle: "Honour Based Violence in Pakistan: Asylum Expert Evidence",
    metaDescription:
      "Country expert evidence on honour based violence in Pakistan for asylum appeals: the October 2025 CPIN, SM and KA country guidance, protection, shelters and relocation.",
    h1: "Honour based violence in Pakistan: country evidence for asylum appeals",
    intro:
      "These appeals usually come down to three questions: who the threat comes from, whether the police and courts would help in practice, and whether the woman could live safely somewhere else.",
    sections: [
      {
        heading: "The current Home Office position",
        paragraphs: [
          "The CPIN on women fearing gender-based violence was updated in October 2025 (Version 6.0). It accepts that women in Pakistan form a particular social group and that honour-based practices, forced marriage and domestic violence are reported across the country.",
          "It also says a woman who fears a non-state actor is likely to obtain protection. That is the point many appeals have to meet, and the same note records the difficulties: weak enforcement, low conviction rates, and shelters that are often overcrowded or press women to return to the family.",
        ],
      },
      {
        heading: "Country guidance",
        paragraphs: [
          "SM (lone women - ostracism) Pakistan CG [2016] UKUT 67 (IAC) and KA and Others (domestic violence - risk on return) Pakistan CG [2010] UKUT 216 (IAC) remain the country guidance.",
          "KA said the risk of an honour killing was likely to be confined to tribal areas and unlikely to affect married women. The October 2025 CPIN records that more recent information does not support that limit. Up-to-date expert evidence on the family\u2019s area can matter a great deal here.",
        ],
      },
      {
        heading: "What a country expert can address",
        bullets: [
          "Whether the threat described fits the family\u2019s community, region and social position",
          "The part played by a jirga or panchayat, where one is said to have been involved",
          "How police in that area treat complaints by women against relatives",
          "What a woman without family support would face in Karachi, Lahore or Islamabad",
          "How far the family could realistically trace her",
        ],
      },
      {
        heading: "Relocation: the question to put to the expert",
        paragraphs: [
          "The CPIN says relocation to a large city is likely to be reasonable for a woman with family support, a male guardian or the means to support herself, and more difficult without them. Ask the expert to deal with the appellant\u2019s actual position: children, education, work history, money and who would help.",
        ],
      },
    ],
    sources: [
      { label: "Home Office CPIN: women fearing gender-based violence, Pakistan, October 2025", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-women-fearing-gender-based-violence-pakistan-november-2022-accessible" },
      { label: "All current Home Office Pakistan notes", href: CPIN },
    ],
    faqs: [
      {
        question: "Are women in Pakistan a particular social group?",
        answer:
          "The October 2025 CPIN says women in Pakistan are considered to form a particular social group under the Refugee Convention. The appellant still has to show a real risk on her own facts.",
      },
      {
        question: "Is honour killing only a risk in tribal areas?",
        answer:
          "KA and Others said so in 2010. The October 2025 CPIN records more recent information that the risk is not restricted to tribal areas or to unmarried women, though its extent is hard to measure because cases are under-reported.",
      },
    ],
  },
  {
    slug: "shia-muslims-pakistan",
    label: "Shia Muslims and Hazaras",
    metaTitle: "Shia Muslims in Pakistan: Asylum Country Expert Evidence",
    metaDescription:
      "Country expert evidence for Shia Muslim and Hazara asylum claims from Pakistan. The Home Office has withdrawn both notes, so current evidence has to come from elsewhere.",
    h1: "Shia Muslims in Pakistan: country evidence for asylum appeals",
    intro:
      "There is no longer a Home Office note on Shia Muslims or Hazaras in Pakistan. A refusal or a bundle that relies on the old ones is relying on withdrawn material.",
    sections: [
      {
        heading: "What was withdrawn, and when",
        bullets: [
          "Shia Muslims: removed on 24 April 2025, with no plans to maintain or update the guidance",
          "Hazaras (July 2022): removed on 15 April 2026 as no longer valid",
        ],
      },
      {
        heading: "What decision makers use instead",
        paragraphs: [
          "Shia and Hazara claims now fall back on the general notes on sufficiency of protection and internal relocation, both published in September 2026. In general terms these say that protection and relocation are likely to be available to a person who fears a non-state actor.",
          "Those are country-wide statements. They do not assess sectarian risk in Quetta, Parachinar or a particular part of Karachi. The protection note itself quotes a source saying that successful prosecutions for sectarian violence were rare.",
        ],
      },
      {
        heading: "What a country expert can address",
        bullets: [
          "The current position of the armed sectarian groups in the appellant\u2019s area",
          "Whether the appellant\u2019s role raises their profile, for example as a cleric, organiser, professional or known activist",
          "Hazara appellants: visibility, movement in and out of Quetta, and safety in other cities",
          "Whether police protection has been offered in practice, and to whom",
        ],
      },
      {
        heading: "Practical point for the bundle",
        paragraphs: [
          "Check the date of every source on sectarian violence. With no current CPIN, the tribunal will need recent, attributable evidence, and the expert should say plainly how conditions have changed since the older reports.",
        ],
      },
    ],
    sources: [
      { label: "Home Office Pakistan notes, including the record of withdrawals", href: CPIN },
      { label: "Home Office CPIN: sufficiency of protection, Pakistan, September 2026", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-sufficiency-of-protection-pakistan-september-2026-accessible" },
    ],
    faqs: [
      {
        question: "Is there a current CPIN on Shia Muslims in Pakistan?",
        answer:
          "No. The Home Office removed it on 24 April 2025 and said it had no plans to maintain or update it. The July 2022 note on Hazaras was removed on 15 April 2026.",
      },
      {
        question: "Can the withdrawn Shia note still be cited?",
        answer:
          "It is no longer current Home Office policy, so it should not be presented as such. If a refusal relies on it, that is worth raising, and up-to-date country evidence should take its place.",
      },
    ],
  },
  {
    slug: "blasphemy-accusations-pakistan",
    label: "Blasphemy accusations",
    metaTitle: "Blasphemy in Pakistan: Asylum Country Expert Evidence",
    metaDescription:
      "Country expert evidence on blasphemy accusations in Pakistan for asylum appeals: section 295-C, false allegations, mob violence, police conduct and risk after acquittal.",
    h1: "Blasphemy accusations in Pakistan: country evidence for asylum appeals",
    intro:
      "A blasphemy allegation can put a person at risk from the courts and from the crowd at the same time. Country evidence helps the tribunal see which risk applies, and whether it ends if the case does.",
    sections: [
      {
        heading: "The law",
        paragraphs: [
          "The offences sit in sections 295 to 298C of the Pakistan Penal Code. Section 295-C provides for death or life imprisonment, with a fine, for defiling the name of the Prophet Muhammad, and its wording does not require intent. Sections 298B and 298C apply specifically to Ahmadis.",
        ],
      },
      {
        heading: "The current Home Office position",
        paragraphs: [
          "There is no separate CPIN on blasphemy. The subject is covered in the notes on Christians and Christian converts (July 2026) and on Ahmadis (March 2025).",
          "The July 2026 note says Christians by birth are unlikely to face a real risk in general, but that a person may be able to establish one where the state is actively pursuing a blasphemy allegation by bringing charges. It also reports rising accusations, weak procedural safeguards and misuse in personal disputes or for gain.",
        ],
      },
      {
        heading: "What a country expert can address",
        bullets: [
          "Whether the account of the accusation fits how such cases usually begin and spread",
          "The likely origin of the complaint: a dispute over land, work, money or a relationship",
          "Whether documents such as a First Information Report look consistent with local practice",
          "How police and lower courts in that district have handled similar cases",
          "The continuing risk where no charge was brought, or after an acquittal",
        ],
      },
      {
        heading: "What to send with the brief",
        bullets: [
          "Any First Information Report, court papers or lawyer\u2019s letter, with translations",
          "Social media posts or messages said to have caused the accusation",
          "Names of the people or groups behind it, and the town where it happened",
        ],
      },
    ],
    sources: [
      { label: "Home Office CPIN: Christians and Christian converts, Pakistan, July 2026", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-christians-and-christian-converts-pakistan-july-2026-accessible" },
      { label: "Home Office CPIN: Ahmadis, Pakistan, March 2025", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-ahmadis-pakistan-march-2025-accessible" },
    ],
    faqs: [
      {
        question: "Is there a Home Office CPIN on blasphemy in Pakistan?",
        answer:
          "Not a separate one. Blasphemy is dealt with in the notes on Christians and Christian converts (July 2026) and on Ahmadis (March 2025).",
      },
      {
        question: "Does an acquittal end the risk?",
        answer:
          "Not necessarily. An acquittal deals with the criminal charge. Whether private actors still pose a risk depends on the publicity, the people involved and the area, which is a question an expert can address.",
      },
    ],
  },
  {
    slug: "lgbtq-asylum-pakistan",
    label: "LGBTQ+ asylum",
    metaTitle: "LGBT Asylum Pakistan: Country Expert Evidence",
    metaDescription:
      "Country expert evidence for LGBT asylum claims from Pakistan: the November 2025 CPIN, section 377, HJ (Iran), family and community violence, and relocation.",
    h1: "LGBT asylum claims from Pakistan: country evidence",
    intro:
      "The Home Office now accepts a good deal about the risk to LGBT people in Pakistan. In many appeals the live issues are credibility, how the person would live on return, and why.",
    sections: [
      {
        heading: "The current Home Office position",
        paragraphs: ["The CPIN on sexual orientation and gender identity was updated in November 2025 (Version 6.0). It says that:"],
        bullets: [
          "LGBT+ people in Pakistan form a particular social group",
          "They are unlikely to face persecution from the state, and prosecutions are rare, although police use the law to extort money or sexual favours",
          "They are likely to face persecution from non-state actors, including family",
          "Protection and relocation are not likely to be available to lesbian, gay and bisexual people",
          "Protection is generally available to trans people, and relocation may be reasonable for them",
        ],
      },
      {
        heading: "Where the note leaves room for expert evidence",
        paragraphs: [
          "The view on trans people is the one most open to challenge. The same note records that trans women are often shunned and denied housing, and that parts of the Transgender Persons (Protection of Rights) Act 2018 were declared un-Islamic by the Federal Shariat Court in 2023.",
          "Lesbian and bisexual women raise separate issues, including forced marriage and honour-based violence, which general evidence about gay men in large cities does not answer.",
        ],
      },
      {
        heading: "Concealment and HJ (Iran)",
        paragraphs: [
          "Under HJ (Iran) [2010] UKSC 31, a person who would hide their sexuality because they fear persecution is not to be refused on the ground that they could be discreet. An expert can explain what being open would mean in the appellant\u2019s family, class and city, and what pressures lead people to conceal.",
        ],
      },
      {
        heading: "What a country expert can address",
        bullets: [
          "Whether the account of discovery and family reaction is plausible for the area and background",
          "The use of dating apps for blackmail and violence",
          "The position of khawaja sira communities in the appellant\u2019s province",
          "Pressure to marry, and what follows a refusal",
        ],
      },
    ],
    sources: [
      { label: "Home Office CPIN: sexual orientation and gender identity or expression, Pakistan, November 2025", href: "https://www.gov.uk/government/publications/pakistan-country-policy-and-information-notes/country-policy-and-information-note-sexual-orientation-and-gender-identity-or-expression-pakistan-november-2025-accessible" },
      { label: "All current Home Office Pakistan notes", href: CPIN },
    ],
    faqs: [
      {
        question: "Is homosexuality illegal in Pakistan?",
        answer:
          "Consensual same-sex acts are criminalised for men, with penalties ranging from a fine to life imprisonment. There is no specific law on sexual activity between women. The November 2025 CPIN says prosecutions are rare.",
      },
      {
        question: "Does the Home Office accept that gay people cannot relocate within Pakistan?",
        answer:
          "The November 2025 CPIN says relocation is not likely to be reasonable for lesbian, gay and bisexual people, but may be for trans people. Individual facts still matter in every case.",
      },
    ],
  },
];

export function getProfilePage(slug: string): ProfilePage | undefined {
  return profilePages.find((p) => p.slug === slug);
}
