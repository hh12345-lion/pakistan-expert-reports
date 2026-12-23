export type GlossaryTerm = {
  term: string;
  definition: string;
  link?: string;
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Ahmadiyya Muslim Association UK",
    definition:
      "The British branch of the Ahmadiyya Muslim community, which can provide verification of Ahmadi identity and membership for asylum proceedings. Verification is separate from independent expert country conditions evidence.",
    link: "/guides/ahmadi-asylum-pakistan-guide",
  },
  {
    term: "Ahmadi (Qadiani)",
    definition:
      "A member of the Ahmadiyya Muslim community, declared non-Muslim under Pakistan's Constitution and subject to restrictions under Ordinance XX 1984. Ahmadis face blasphemy accusations, social discrimination, and violence.",
    link: "/asylum-profiles/ahmadi-muslims-pakistan",
  },
  {
    term: "Blasphemy Laws (ss295-298 PPC)",
    definition:
      "Sections 295 to 298 of the Pakistan Penal Code criminalising offences against religion, including defiling the Quran and insulting the Prophet Muhammad. Accusations are frequently misused and carry severe penalties including the death sentence.",
    link: "/asylum-profiles/blasphemy-accusations-pakistan",
  },
  {
    term: "CPIN (Country Policy Information Note)",
    definition:
      "Country Policy and Information Notes: the Home Office's own view of conditions in Pakistan, issued by topic (Ahmadis, Shia Muslims and others) and relied on in refusal letters.",
    link: "/cpin-country-guidance",
  },
  {
    term: "Country Guidance (MN and Others [2012])",
    definition:
      "MN and Others (Ahmadis) Pakistan CG [2012] UKUT 00389, the leading Upper Tribunal country guidance case establishing that Ahmadis constitute a particular social group facing persecution in Pakistan.",
    link: "/cpin-country-guidance#mn-and-others-2012",
  },
  {
    term: "Enforced Disappearances",
    definition:
      "The arrest, detention, or abduction of persons by state agents or their proxies followed by refusal to acknowledge the deprivation of liberty. Enforced disappearances target political activists, journalists, and PTI supporters in Pakistan.",
    link: "/asylum-profiles/political-persecution-pakistan",
  },
  {
    term: "Expert Report",
    definition:
      // Replaced 23 Dec 2026: "An independent country condition report prepared by a qualified specialist for immigration tribunals, addressing profile-specific risk, state protection, internal relocation, and current CPIN positions under Immigration Tribunal Practice Direction paragraph 10.",
      "An independent country condition report prepared by a qualified specialist for immigration tribunals, addressing profile-specific risk, state protection, internal relocation, and current CPIN positions, and following section 9 of the First-tier Tribunal Practice Direction of 1 November 2024.",
    link: "/what-is-a-pakistan-expert-report",
  },
  {
    term: "FIR (First Information Report)",
    definition:
      "The initial police report registering a criminal complaint in Pakistan. FIRs are frequently used to initiate blasphemy prosecutions and may be lodged with minimal evidence in personal or sectarian disputes.",
    link: "/asylum-profiles/blasphemy-accusations-pakistan",
  },
  {
    term: "HJ (Iran) [2010]",
    definition:
      "HJ (Iran) [2010] UKSC 31: the Supreme Court held that a gay claimant cannot be refused on the basis that they could hide their sexuality. It frames every LGBTQ+ report on Pakistan.",
    link: "/asylum-profiles/lgbtq-asylum-pakistan",
  },
  {
    term: "Honour Killing",
    definition:
      "The murder of a family member, typically a woman, who is perceived to have brought dishonour on the family through behaviour such as refusing a forced marriage or seeking independence.",
    link: "/asylum-profiles/women-honour-based-violence",
  },
  {
    term: "Honour-Based Violence",
    definition:
      "Violence committed to protect or restore family honour, including honour killing, forced marriage, acid attacks, and isolation. Perpetrators are typically family members with limited state intervention.",
    link: "/asylum-profiles/women-honour-based-violence",
  },
  {
    term: "Jirga",
    definition:
      "A traditional tribal council that adjudicates disputes and may impose punishments including fines, isolation, or death sentences for honour-related offences, often bypassing formal courts.",
    link: "/asylum-profiles/women-honour-based-violence",
  },
  {
    term: "Khawaja Sira",
    definition:
      "A traditional South Asian term for transgender and third-gender communities. Khawaja sira face discrimination, violence, and police harassment in Pakistan despite partial legal recognition.",
    link: "/asylum-profiles/lgbtq-asylum-pakistan",
  },
  {
    term: "Legal Aid (Immigration)",
    definition:
      "State funding for asylum cases through the Legal Aid Agency. A report can be paid for this way once the LAA has granted prior authority.",
    link: "/how-to-instruct",
  },
  {
    term: "Non-State Actor Persecution",
    definition:
      "Harm perpetrated by entities other than the state, such as family, tribal councils, religious mobs, or militant groups, where state protection is unavailable or ineffective.",
    link: "/asylum-profiles/actors-of-protection-pakistan",
  },
  {
    term: "Ordinance XX 1984 (Ahmadis)",
    definition:
      "Pakistani law restricting Ahmadis from calling themselves Muslims, using Islamic terms, or practising Muslim worship in ways that could offend other Muslims. Violations carry imprisonment.",
    link: "/asylum-profiles/ahmadi-muslims-pakistan",
  },
  {
    term: "Particular Social Group (PSG)",
    definition:
      "A Convention reason for persecution. In Pakistani cases it is most often religion (Ahmadis, Shia, Christians), political opinion (PTI and others) or particular social group (women at risk of honour violence, LGBTQ+ people).",
    link: "/asylum-profiles/women-honour-based-violence",
  },
  {
    term: "PTI (Pakistan Tehreek-e-Insaf)",
    definition:
      "Political party led by Imran Khan. Since 2022, PTI supporters and activists have faced mass arrests, detention, and enforced disappearances.",
    link: "/asylum-profiles/political-persecution-pakistan",
  },
  {
    term: "Refugee Convention 1951",
    definition:
      "The 1951 Convention Relating to the Status of Refugees, which sets the definition of a refugee that every Pakistani asylum claim is measured against.",
    link: "/glossary#well-founded-fear",
  },
  {
    term: "s377 Pakistan Penal Code",
    definition:
      "Section 377 of the Pakistan Penal Code criminalising carnal intercourse against the order of nature. LGBTQ+ individuals face prosecution, police harassment, and violence from family and community actors.",
    link: "/asylum-profiles/lgbtq-asylum-pakistan",
  },
  {
    term: "Sharia Law",
    definition:
      "Islamic law applied in Pakistan alongside statutory law, influencing family law, blasphemy enforcement, and social attitudes toward minorities, women, and LGBTQ+ individuals.",
    link: "/asylum-profiles/blasphemy-accusations-pakistan",
  },
  {
    term: "Shia Muslim",
    definition:
      "Members of the Shia branch of Islam in Pakistan, who face sectarian violence from militant Sunni groups including targeted attacks on mosques, processions, and communities.",
    link: "/asylum-profiles/shia-muslims-pakistan",
  },
  {
    term: "State Protection",
    definition:
      "Whether Pakistani police, courts and other authorities would actually protect the appellant, which reports examine in the light of corruption and, for some groups, police complicity.",
    link: "/asylum-profiles/actors-of-protection-pakistan",
  },
  {
    term: "TLP (Tehreek-e-Labbaik Pakistan)",
    definition:
      "Hardline Islamist political party mobilising blasphemy accusations and street violence, particularly against Ahmadis and those accused of religious offences.",
    link: "/asylum-profiles/ahmadi-muslims-pakistan",
  },
  {
    term: "UNHCR Guidelines",
    definition:
      "UNHCR's guidance on applying refugee law, often cited in Pakistan reports for religion-based claims and women at risk.",
    link: "/cpin-country-guidance",
  },
  {
    term: "Upper Tribunal (IAC)",
    definition:
      "The appeal tier above the First-tier Tribunal. It also issues country guidance, including MN and Others [2012] on Ahmadis in Pakistan.",
    link: "/case-types/upper-tribunal-pakistan",
  },
  {
    term: "Watta Satta",
    definition:
      "An exchange marriage practice linking two families, where a woman seeking to leave an abusive marriage may trigger retaliation against her natal family, increasing honour-based violence risk.",
    link: "/asylum-profiles/women-honour-based-violence",
  },
  {
    term: "Well-Founded Fear",
    definition:
      "The level of risk an appellant must show: a reasonable degree of likelihood of persecution on return to Pakistan.",
    link: "/what-is-a-pakistan-expert-report",
  },
  {
    term: "Immigration Tribunal Practice Direction",
    definition:
      // Replaced 23 Dec 2026: "The tribunal's procedural rules for immigration and asylum cases. Paragraph 10 sets out what is required of experts, including independence.",
      "The tribunal's procedural rules for immigration and asylum cases. In the First-tier Tribunal, section 9 of the Practice Direction of 1 November 2024 sets out what is required of experts and their reports.",
    link: "/qualifications",
  },
  {
    term: "Internal Relocation Alternative",
    definition:
      "The argument that an appellant could move to another part of Pakistan instead. It fails unless the new place is both safe and not unduly harsh for them to live in.",
    link: "/asylum-profiles/women-honour-based-violence",
  },
  {
    term: "COI (Country of Origin Information)",
    definition:
      "Country of origin information: the factual evidence on Pakistan that decision-makers and report authors rely on, with Home Office CPINs among the main sources.",
    link: "/cpin-country-guidance",
  },
];
