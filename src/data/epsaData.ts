export const assetPath = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}${relativePath.replace(/^\/+/, '')}`;
};

export const EPSA_CONTACT = {
  name: "Ethiopian Pharmaceutical Students' Association",
  shortName: 'EPSA Ethiopia',
  established: '2004 E.C.',
  tagline: 'Since 2004 | Empowering minds, shaping futures.',
  address: 'Ras Mekonen Ave, Sahilesilasie building 1st floor, Addis Ababa',
  email: 'epsa.et@gmail.com',
  telegram: 't.me/EPSA_Ethiopia',
  telegramUrl: 'https://t.me/EPSA_Ethiopia',
  newsTelegram: 't.me/Epsa_News',
  newsTelegramUrl: 'https://t.me/Epsa_News',
  logoPath: assetPath('assets/epsa-logo.png'),
  documentPath: assetPath(
    'assets/aistudio/EPSA_AIM_OBJECTIVE___ACTIVITIES_Revised_add41786.pdf'
  ),
};

export const EPSA_MAGAZINE = {
  title: 'ABOL — EPSA National Magazine',
  edition: 'First Edition · May 2026',
  program: 'Presidents Experience Sharing Program',
  coverPath: assetPath('assets/aistudio/image_4bcd3b68.png'),
  readUrl: 'https://t.me/EPSA_Ethiopia/2049',
  summary:
    'The first edition of the EPSA National Magazine (ABOL) in EPSA history, featuring inspiring experiences, leadership journeys, and lessons shared through the Presidents Experience Sharing Program.',
  highlights: [
    'Reflections and leadership journeys from student presidents across Ethiopia',
    'Lessons on uniting pharmacy chapters, advocacy, and community impact',
    'Celebrating dedication and growth for the next generation of pharmacy leaders',
  ],
};

export const EPSA_DIGITAL_LIBRARY = {
  title: 'EPSA Mega Digital Library',
  phase: 'Phase I Inaugurated · July 4, 2025/26',
  connectedBranches: '12 University Branch Libraries',
  bannerPath: assetPath('assets/aistudio/image_28f8f481.png'),
  summary:
    'A unified national digital learning ecosystem connecting 12 university branch libraries across Ethiopia—giving pharmacy students anytime, anywhere access to lecturer materials, exam preparation resources, reference books, research papers, and policy documents.',
  resources: [
    'Curated university lecturer notes and course modules',
    'Standardized exam preparation banks and blueprint guides',
    'Pharmaceutical reference textbooks and peer-reviewed research papers',
    'National pharmacy policy documents and collaborative study guides',
  ],
  ceremonyLeadership: [
    {
      role: 'Opening Remarks',
      person: 'Daniel Bayissa, EPSA National President',
    },
    {
      role: 'Program & Roadmap Overview',
      person: 'Amare Degefaw, Library Chairperson & Debre Tabor Chapter President',
    },
    {
      role: 'Ceremony Hosts',
      person: 'Hamza Sebsib & Loza Tekalign',
    },
  ],
};

export const EPSA_STATS = [
  {
    value: '4,500+',
    label: 'Active Pharmacy Student Members',
    context: 'Across Ethiopia',
  },
  {
    value: '25',
    label: 'Regional University Chapter Offices',
    context: 'Nationwide representation',
  },
  {
    value: '2004 E.C.',
    label: 'Founding Year of Advocacy',
    context: 'Over two decades of service',
  },
  {
    value: '2026',
    label: 'Full IPSF & AfRO Membership',
    context: 'Official African Regional Office member',
  },
];

export const EPSA_INTRO =
  'Established in 2004 E.C., the Ethiopian Pharmaceutical Students’ Association (EPSA) is the leading Ethiopian advocacy organization for pharmacy students. Rooted in resolute aim, EPSA promotes the pharmacy profession through the provision of information, education, networking, scientific publications, and accredited extracurricular activities across Ethiopia.';

export const EPSA_AIMS: string[] = [
  'Represent all pharmacy students across Ethiopia in discussions and decisions with professional, governmental, and non-governmental organizations.',
  'Provide a collaborative platform for members to plan, organize, and execute student-led extracurricular activities that develop leadership and clinical skills.',
  'Collect updated information and student perspectives on pharmacy education in Ethiopia to propose improvements toward national unification of pharmaceutical education.',
  'Advocate for critical pharmacy-related issues, including educational quality, professional recognition, and student welfare.',
  'Encourage and support regional Chapter Offices to host EPSA’s Accredited Projects annually within their universities.',
  'Support Chapter Offices in organizing key public health observances, including Antimicrobial Resistance (AMR) Day and World Pharmacists Day.',
];

export const EPSA_OBJECTIVES_GROUPS = [
  {
    index: '01',
    title: 'Education, Student Autonomy & Quality Unification',
    points: [
      'Promote the pharmacy profession in Ethiopia and improve health services by equipping students with required knowledge, skills, ethics, and creativity.',
      'Protect student autonomy, benefits, and rights so learners take ownership and responsibility over their academic development.',
      'Partner with internal and external stakeholders—universities, faculty, suppliers, wholesalers, government bodies, business owners, and patients—to elevate pharmacy education quality.',
      'Build the EPSA Mega E-Library hosting lecture materials, exam blueprints, reference books, research papers, and policy documents.',
    ],
  },
  {
    index: '02',
    title: 'Scientific Research, Publications & Broadcast',
    points: [
      'Encourage pharmaceutical research and create publication and presentation platforms for students to test and share original findings.',
      'Organize scientific conferences, seminars, panel discussions, and the annual EPSA Directed Studies Competition.',
      'Utilize EPSA multimedia, scientific publications, and mass media broadcasts to share pharmacy and health education with society.',
      'Recognize and award outstanding student scholars for academic performance, hard work, and productivity.',
    ],
  },
  {
    index: '03',
    title: 'Public Health Outreach & Community Solidarity',
    points: [
      'Raise awareness on public health, reproductive health, and medical flare-ups across primary and secondary schools, universities, and public gathering areas.',
      'Mobilize funds and supplies for charity initiatives, blood donation drives, environmental cleanups, and hospital patient-visiting programs.',
      'Foster socially adept professional relationships and networking among practicing pharmacists and students nationwide.',
    ],
  },
  {
    index: '04',
    title: 'Policy Advocacy & International Bridges',
    points: [
      'Actively participate in formulating policies, laws, and directives governing Ethiopia’s pharmaceutical sector as the unified voice of pharmacy students.',
      'Serve as a bridge connecting pharmacy students across national and international universities via student exchange programs and sister-association partnerships.',
      'Advance Ethiopia’s full standing in the International Pharmaceutical Students’ Federation (IPSF) and position EPSA as a role model across Africa.',
    ],
  },
];

export const EPSA_CORE_VALUES = [
  {
    name: 'Quality',
    detail: 'Holding pharmaceutical education, research, and student initiatives to rigorous benchmarks.',
  },
  {
    name: 'Trust',
    detail: 'Stewarding member voices and stakeholder partnerships with transparency and accountability.',
  },
  {
    name: 'Integrity',
    detail: 'Upholding clinical ethics and professional honesty in academic and community conduct.',
  },
  {
    name: 'Perseverance',
    detail: 'Sustaining student-led reform from our 2004 E.C. founding through national revitalization.',
  },
  {
    name: 'Compassion',
    detail: 'Placing patients and vulnerable communities at the center of outreach and care.',
  },
  {
    name: 'Respect',
    detail: 'Honoring diverse regional chapters, peers, educators, and multidisciplinary health teams.',
  },
  {
    name: 'Leadership',
    detail: 'Cultivating capable future pharmacy leaders through national and chapter governance.',
  },
  {
    name: 'Excellence',
    detail: 'Striving for measurable impact in clinical skills, research competitions, and service.',
  },
  {
    name: 'Advocacy',
    detail: 'Championing PharmD pathways, paid internships, exam standards, and a Pharmacy Council.',
  },
];

export const EPSA_GOVERNANCE = {
  national: {
    summary:
      'At the national level, EPSA is governed by the General Assembly and led by 7 voting and 2 co-opted non-voting Executive Committee members, supported by an Auditor, 6 standing subcommittees, and 2 project organizing committees.',
    executiveRoles: [
      'President (supported by Executive Assistants)',
      'Secretary',
      'Vice President of External Affairs',
      'Vice President of Internal Affairs',
      'Vice President of Permanent Committee',
      'Treasurer & Cashier',
      'Non-Voting Co-opted Members (2)',
      'Auditor & Contact Person (CP) / Student Exchange Officer (SEO)',
    ],
    subcommittees: [
      'Media and Publications Subcommittee',
      'Documentations Subcommittee',
      'External Affairs Subcommittee',
      'Internal Affairs Subcommittee',
      'Fundraising and Finance Subcommittee',
      'Student Exchange Subcommittee',
      'EPSA Directed Studies Competition Organizing Committee',
      'General Assembly Organizing Committee',
    ],
  },
  chapter: {
    summary:
      'Across 25 regional Chapter Offices representing over 4,500 pharmacy students, each Regional Assembly elects 5 Chapter Executive Committee members overseeing 5 subcommittees plus temporary and permanent project taskforces.',
    executiveRoles: [
      'Chapter President',
      'Chapter Secretary',
      'Chapter Vice President of External Affairs',
      'Chapter Vice President of Internal Affairs',
      'Chapter Treasurer',
    ],
    subcommittees: [
      'Media and Publications Subcommittee',
      'Documentations Subcommittee',
      'External Affairs Subcommittee',
      'Internal Affairs Subcommittee',
      'Fundraising and Finance Subcommittee',
      'Temporary and Permanent Project Taskforces',
    ],
  },
};

export const EPSA_CHAPTERS: string[] = [
  'Addis Ababa University',
  'Jimma University',
  'Mekelle University',
  'Menellik Health Science College',
  'University of Gondar',
  'Haramaya University',
  'Hawassa University',
  'Bahir Dar University',
  'Ambo University',
  'Debre Tabor University',
  'Adama Hospital Medical College',
  'Wollo University',
  'Arba Minch University',
  'Mizan-Tepi University',
  'Wollega University',
  'Dilla University',
  'Samara University',
  'Jigjiga University',
  'Wachamo University',
  'Debre Berhan University',
  'Dire Dawa University',
  'Madawalabu University',
  'Wolayta Sodo University',
  'Aksum University',
  'Debre Markos University',
];

export const EPSA_SUBCOMMITTEES = [
  'Media and Publications',
  'External Affairs',
  'Internal Affairs',
  'Documentations',
  'Fundraising and Finance',
  'Student Exchange (SEO)',
  'Directed Studies Organizing',
  'General Assembly Organizing',
] as const;

export const EPSA_STUDY_YEARS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  '5th Year (Internship)',
  'Graduating Class',
] as const;

export const EPSA_MEMBERSHIP_TRACKS = [
  'Regular Chapter Member',
  'Accredited Project Volunteer',
  'Research & Directed Studies',
  'IPSF Exchange Candidate',
] as const;

export const EPSA_ADVOCACIES = [
  {
    title: 'Doctor of Pharmacy (PharmD) Program',
    summary:
      'Engaging academic and health-sector stakeholders to initiate a PharmD pathway that prepares independent clinical problem solvers, researchers, and patient-care leaders.',
  },
  {
    title: '5th-Year Paid Internships',
    summary:
      'Advocating nationwide paid internships during 5th-year clinical and industrial attachments—building on our 2026 milestone partnership with EPA.',
  },
  {
    title: 'Exam & Blueprint Standardization',
    summary:
      'Endorsing standardized national evaluation blueprints across pharmacy schools to ensure fairness, institutional accountability, and measurable student progress.',
  },
  {
    title: 'Pharmacy School Accreditation',
    summary:
      'Championing formal accreditation benchmarks for pharmacy departments to guarantee instructional quality and international qualification mobility.',
  },
  {
    title: 'Establishment of a Pharmacy Council',
    summary:
      'Supporting a dedicated national Pharmacy Council to govern licensure criteria, professional registries, program accreditation, and practitioner welfare.',
  },
  {
    title: 'EPSA Mega E-Library',
    summary:
      'Building a centralized digital repository of lecturer notes, exam preparation banks, reference textbooks, peer-reviewed papers, and pharmaceutical policy briefs.',
  },
];

export type EventCategory =
  | 'All'
  | 'Academic & Research'
  | 'Public Health'
  | 'International & Exchange'
  | 'Community & Sport';

export interface EpsaEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  endDate?: string;
  time: string;
  category: Exclude<EventCategory, 'All'>;
  location: string;
  hostChapter: string;
  mode: 'In-Person' | 'Virtual' | 'Hybrid';
  capacity: number;
  summary: string;
  agenda: string[];
}

export const EPSA_EVENTS: EpsaEvent[] = [
  {
    id: 'evt-career-webinar-manufacturing',
    title: 'Career Development Webinar: Pharmaceutical Manufacturing Sector',
    date: '2026-12-12',
    time: '14:00 - 16:00 EAT',
    category: 'Academic & Research',
    location: 'Online Broadcast · EPSA Telegram & Zoom',
    hostChapter: 'National Executive Committee',
    mode: 'Virtual',
    capacity: 300,
    summary:
      'Episode in the EPSA Career Development Webinar Series examining the role of pharmacists in Ethiopian pharmaceutical manufacturing, quality assurance, and production career pathways.',
    agenda: [
      'Role of a pharmacist in local pharmaceutical industries',
      'Quality assurance, regulatory readiness, and GMP standards',
      'Graduate opportunities inside and outside Ethiopia',
    ],
  },
  {
    id: 'evt-amr-awareness-campaign',
    title: 'National Antimicrobial Resistance (AMR) Awareness & Campus Drive',
    date: '2026-12-19',
    time: '09:00 - 15:30 EAT',
    category: 'Public Health',
    location: '15 Partner University Campuses & Community Clinics',
    hostChapter: 'Haramaya, Gondar & Jimma Chapters',
    mode: 'In-Person',
    capacity: 500,
    summary:
      'Coordinated across 15 Ethiopian universities in partnership with Schools of Pharmacy, uniting environmental cleaning campaigns with rational antibiotic stewardship education.',
    agenda: [
      'Morning campus environmental cleanup and stewardship march',
      'Community counseling booths on rational antimicrobial use',
      'Student-led policy roundtable on AMR surveillance',
    ],
  },
  {
    id: 'evt-ipsf-delegates-briefing',
    title: 'IPSF Full Membership & Student Exchange Orientation',
    date: '2027-01-16',
    time: '10:00 - 13:00 EAT',
    category: 'International & Exchange',
    location: 'EPSA National Office, Sahilesilasie Bldg 1st Fl & Hybrid',
    hostChapter: 'Student Exchange Subcommittee (SEO)',
    mode: 'Hybrid',
    capacity: 180,
    summary:
      'Following EPSA’s 2026 full membership milestone in the International Pharmaceutical Students’ Federation (IPSF), this briefing prepares students for international and inter-university exchange placements.',
    agenda: [
      'Overview of IPSF Global Health and Training opportunities',
      'Local and international Student Exchange Program (SEP) eligibility',
      'Application timeline and chapter endorsement process',
    ],
  },
  {
    id: 'evt-accredited-clinical-skills',
    title: 'Accredited Projects: Clinical Skills & Patient Counseling Workshop',
    date: '2027-01-30',
    time: '08:30 - 16:30 EAT',
    category: 'Academic & Research',
    location: 'Addis Ababa University, School of Pharmacy Auditorium',
    hostChapter: 'Addis Ababa University Chapter',
    mode: 'In-Person',
    capacity: 160,
    summary:
      'Hands-on accredited chapter competition strengthening therapeutic decision-making, patient counseling communication, and medical article writing among pharmacy undergraduates.',
    agenda: [
      'Simulated patient counseling case rounds',
      'Clinical pharmacotherapy problem-solving challenge',
      'Scientific article writing clinic and feedback',
    ],
  },
  {
    id: 'evt-community-blood-charity',
    title: 'Chapter Charity Outreach: Blood Donation & Hospital Patient Visit',
    date: '2027-02-13',
    time: '08:30 - 14:00 EAT',
    category: 'Community & Sport',
    location: 'Ethiopian Red Cross Centers & Teaching Hospitals',
    hostChapter: 'Menellik, Hawassa & Bahir Dar Chapters',
    mode: 'In-Person',
    capacity: 250,
    summary:
      'Joint chapter outreach combining voluntary blood donation drives, essential medical supply fundraising, and compassionate hospital patient visits.',
    agenda: [
      'Voluntary blood donation drive with Red Cross teams',
      'Essential hygiene and supply distribution for hospitalized patients',
      'Reproductive and preventive health education outreach',
    ],
  },
  {
    id: 'evt-pharma-cup-2027',
    title: 'Annual Pharma Cup Inter-University Chapter Tournament',
    date: '2027-02-27',
    time: '09:00 - 17:30 EAT',
    category: 'Community & Sport',
    location: 'University Athletic Grounds, Regional Qualifiers',
    hostChapter: 'Internal Affairs Subcommittee',
    mode: 'In-Person',
    capacity: 400,
    summary:
      'EPSA’s chapter-level soccer competition fostering student well-being, teamwork, solidarity, and chapter pride across Ethiopia’s pharmacy schools.',
    agenda: [
      'Opening parade of participating pharmacy chapter squads',
      'Group stage and knockout chapter matches',
      'Trophy presentation and student fellowship gathering',
    ],
  },
  {
    id: 'evt-directed-studies-2027',
    title: 'EPSA Directed Studies Competition & Research Symposium',
    date: '2027-03-20',
    time: '08:30 - 17:00 EAT',
    category: 'Academic & Research',
    location: 'National Conference Hall, Addis Ababa (with EPA)',
    hostChapter: 'Directed Studies Organizing Committee',
    mode: 'Hybrid',
    capacity: 350,
    summary:
      'Flagship annual research competition for graduating pharmacy students in collaboration with EPA and pharmaceutical industry partners, evaluated by an expert academic and clinical panel.',
    agenda: [
      'Oral defense of graduating pharmacy research papers',
      'Expert panel critique and scientific networking',
      'Medals, certificates, and research recognition ceremony',
    ],
  },
  {
    id: 'evt-world-pharmacists-day',
    title: 'Ethiopian Pharmacists Day & General Assembly Forum',
    date: '2027-04-17',
    time: '09:00 - 17:00 EAT',
    category: 'Public Health',
    location: 'Multi-University Regional Assemblies & Addis Ababa',
    hostChapter: 'All 25 Regional Chapter Offices',
    mode: 'Hybrid',
    capacity: 600,
    summary:
      'Nationwide celebration highlighting the multifaceted role of pharmacists in patient counseling, research, and public health, alongside the EPSA General Assembly policy briefing.',
    agenda: [
      'Keynote symposium on Evidence-Based Pharmacy Practice in Ethiopia',
      'Advocacy updates on PharmD, Pharmacy Council, and Mega E-Library',
      'Recognition of high-performing regional Chapter Offices',
    ],
  },
];

export type NewsCategory =
  | 'All'
  | 'Partnerships'
  | 'Global IPSF'
  | 'Advocacy'
  | 'Chapters';

export interface NewsArticle {
  id: string;
  title: string;
  category: Exclude<NewsCategory, 'All'>;
  publishedDate: string;
  readTime: string;
  author: string;
  image?: string;
  imageCaption?: string;
  gallery?: { src: string; caption: string }[];
  externalUrl?: string;
  externalLabel?: string;
  excerpt: string;
  body: string[];
}

export const EPSA_NEWS: NewsArticle[] = [
  {
    id: 'news-mega-digital-library-phase-1',
    title:
      'EPSA Mega Digital Library (Phase I) Officially Inaugurated Across 12 University Branch Libraries',
    category: 'Advocacy',
    publishedDate: 'July 4, 2025/26',
    readTime: '3 min read',
    author: 'EPSA National Library Committee',
    image: assetPath('assets/aistudio/image_28f8f481.png'),
    imageCaption:
      'Welcome banner for the EPSA Mega Digital Library Phase I inauguration ceremony.',
    excerpt:
      'Connecting 12 university branch libraries, Phase I of the EPSA Mega Digital Library establishes a unified digital learning ecosystem for pharmacy students across Ethiopia.',
    body: [
      'The EPSA Mega Digital Library (Phase I) has been officially inaugurated, marking a major milestone in the Ethiopian Pharmaceutical Students’ Association’s growth and academic transformation agenda.',
      'This inaugural phase connects 12 university branch libraries into a unified national digital learning ecosystem—providing pharmacy students and professionals anytime, anywhere access to lecturer materials, exam preparation banks, reference textbooks, research papers, and policy documents.',
      'The ceremony opened with remarks from Daniel Bayissa, EPSA National President, who highlighted EPSA’s upcoming future projects and emphasized the strategic importance of the digital library’s development and long-term sustainability.',
      'Library Chairperson and EPSA Debre Tabor Chapter Office President Mr. Amare Degefaw presented a comprehensive overview of the library program, outlining its operational structure, educational objectives, and multi-phase expansion roadmap. The inauguration ceremony was hosted by Hamza Sebsib and Loza Tekalign.',
    ],
  },
  {
    id: 'news-abol-magazine-first-edition',
    title:
      'EPSA Publishes First Edition of ABOL National Magazine Featuring the Presidents Experience Sharing Program',
    category: 'Chapters',
    publishedDate: 'May 2026',
    readTime: '3 min read',
    author: 'EPSA Media & Publications Subcommittee',
    image: assetPath('assets/aistudio/image_4bcd3b68.png'),
    imageCaption:
      'Cover of the inaugural May 2026 First Edition of ABOL — EPSA National Magazine.',
    externalUrl: 'https://t.me/EPSA_Ethiopia/2049',
    externalLabel: 'Read ABOL 1st Edition on Telegram',
    excerpt:
      'Marking a historic first in EPSA history, the inaugural edition of ABOL captures leadership journeys, reflections, and lessons from student presidents across Ethiopia.',
    body: [
      'The Ethiopian Pharmaceutical Students’ Association (EPSA) is proud to publish the First Edition of the EPSA National Magazine (ABOL)—a milestone publication in EPSA history.',
      'Featuring inspiring experiences, leadership journeys, and practical lessons shared through the Presidents Experience Sharing Program, this inaugural May 2026 issue celebrates the dedication, achievements, and reflections of student leaders across Ethiopia.',
      'Guided by the vision to unite pharmacy students across Ethiopia under the motto "Learn · Grow · Impact," ABOL preserves institutional wisdom and fosters leadership growth for the next generation of Ethiopian pharmacists.',
    ],
  },
  {
    id: 'news-ipsf-afro-delegates-dinner',
    title: 'Dinner & Strategic Dialogue with IPSF-AfRO Regional Committee Delegates',
    category: 'Global IPSF',
    publishedDate: '2026',
    readTime: '3 min read',
    author: 'External Affairs & SEO Desk',
    image: assetPath('assets/aistudio/image_4bbadbcb.png'),
    imageCaption:
      'EPSA leaders with IPSF-AfRO Regional Committee delegates Kevin, Tiffany, and Israel following the strategic dinner gathering.',
    gallery: [
      {
        src: assetPath('assets/aistudio/image_e1a52381.png'),
        caption:
          'Roundtable dialogue on EPSA’s future direction, visibility within IPSF, and regional collaboration.',
      },
      {
        src: assetPath('assets/aistudio/image_4bbadbcb.png'),
        caption:
          'EPSA representatives and IPSF-AfRO Committee delegates Kevin, Tiffany, and Israel.',
      },
    ],
    excerpt:
      'EPSA hosted IPSF-AfRO Regional Committee representatives Kevin, Tiffany, and Israel for an evening of dialogue on bold IPSF visibility, full membership benefits, and African regional collaboration.',
    body: [
      'EPSA had the pleasure of hosting Kevin, Tiffany, and Israel, dedicated representatives of the IPSF African Regional Office (AfRO) Regional Committee, for an evening dinner and strategic roundtable.',
      'More than sharing a meal, the gathering served as a high-trust platform for shared vision and collaboration—reflecting on the future direction of EPSA and practical strategies to overcome challenges facing the association.',
      'Discussions centered on how EPSA can stand bold and visible within IPSF, maximizing the immense benefits of becoming a full IPSF member while strengthening ties and building collective momentum across the African pharmacy student network.',
      'The evening concluded with renewed commitment to shaping a stronger, regionally connected EPSA for Ethiopian pharmacy students.',
    ],
  },
  {
    id: 'news-ipsf-full-membership-2026',
    title:
      'EPSA Welcomed as a Full Member of the International Pharmaceutical Students’ Federation (IPSF) African Regional Office (AfRO)',
    category: 'Global IPSF',
    publishedDate: '2026',
    readTime: '3 min read',
    author: 'External Affairs & SEO Desk',
    image: assetPath('assets/aistudio/image_93f52527.png'),
    imageCaption:
      'Official IPSF African Regional Office (AfRO) welcome banner recognizing EPSA Ethiopia as a Full Member.',
    excerpt:
      'A milestone for EPSA: Ethiopia’s national pharmacy student association is officially welcomed as a Full Member of IPSF AfRO, deepening engagement, knowledge exchange, and collaboration across Africa.',
    body: [
      'The Ethiopian Pharmaceutical Students’ Association (EPSA) has officially been welcomed as a Full Member of the International Pharmaceutical Students’ Federation (IPSF) African Regional Office (AfRO).',
      'This achievement marks a historic milestone in EPSA’s journey—following its initial entry into IPSF at the 68th IPSF World Congress and official delegate receptions with Dr. Yao Mfaofao and Dr. David Figan—and strengthens its connection with the wider African pharmacy student community.',
      'As a Full Member of the IPSF AfRO regional network, EPSA joins fellow pharmacy student associations across Africa, creating new opportunities for regional engagement, scientific knowledge exchange, student exchange placements, and global health collaboration.',
      'EPSA congratulates all national executives, regional chapter leaders, and members whose dedication made this milestone possible.',
    ],
  },
  {
    id: 'news-first-paid-internship-2026',
    title:
      'EPSA and EPA Launch Ethiopia’s First Paid 10-Month Internship for Graduating Female Pharmacy Students',
    category: 'Partnerships',
    publishedDate: 'January 1, 2026',
    readTime: '4 min read',
    author: 'EPSA Media & Publications Subcommittee',
    image: assetPath('assets/doc/paid_internship_2.jpg'),
    imageCaption:
      'Inauguration ceremony for the female graduating pharmacy student interns in Addis Ababa on January 1, 2026.',
    excerpt:
      'Fourteen graduating female pharmacy students from Jimma, Addis Ababa, Mekelle, and Menellik Health Science College begin paid 10-month placements following a landmark inauguration in Addis Ababa.',
    body: [
      'On January 1, 2026, the Ethiopian Pharmaceutical Students’ Association (EPSA), in strong partnership with the Ethiopian Pharmaceutical Association (EPA), officially inaugurated a landmark 10-month paid internship program dedicated to female graduating pharmacy students.',
      'Fourteen interns were selected from leading pharmacy institutions across Ethiopia: 4 students from Jimma University, 4 from Addis Ababa University, 2 from Mekelle University, and 4 from Menellik Health Science College.',
      'The opening ceremony featured four keynote addresses and an inaugural speech by Mr. Assegid Samuel, Lead Executive Officer for Human Resource Development Improvement at the Ministry of Health, underscoring national commitment to workforce readiness and gender equity.',
      'Beyond supporting the selected cohort, the initiative establishes a practical precedent for EPSA’s broader advocacy calling for compensated 5th-year clinical and industrial attachments across all Ethiopian pharmacy schools.',
    ],
  },
  {
    id: 'news-directed-studies-milestones',
    title:
      'Directed Studies Competition Sustains Student Research Pipeline with EPA and ZAF Pharmaceuticals',
    category: 'Chapters',
    publishedDate: 'March 24, 2026',
    readTime: '3 min read',
    author: 'Directed Studies Organizing Committee',
    image: assetPath('assets/doc/directed_studies_award_3.jpg'),
    imageCaption:
      'Graduating pharmacy students receiving medals and certificates at the EPSA Directed Studies Competition Award.',
    excerpt:
      'Launched in 2015 E.C., the annual competition gives graduating pharmacy students across Ethiopia a national stage to defend research before clinical and industry experts.',
    body: [
      'Started in 2015 E.C. in collaboration with the Ethiopian Pharmaceutical Association (EPA) and ZAF Pharmaceuticals, the EPSA Directed Studies Competition continues to bridge undergraduate academic research and national healthcare practice.',
      'Each cycle invites graduating students from regional chapters to present empirical research before a panel of senior pharmacists and faculty judges during the EPA Annual Conference.',
      'Winners receive medals, certificates, and professional mentorship, while all participants gain rare inter-university networking opportunities across Ethiopia’s pharmacy departments.',
    ],
  },
  {
    id: 'news-student-beneficiary-advocacy-2026',
    title:
      '2026 Advocacy Agenda: PharmD Program, Pharmacy Council, Exam Standardization & EPSA Mega E-Library',
    category: 'Advocacy',
    publishedDate: 'April 10, 2026',
    readTime: '5 min read',
    author: 'National Executive Committee',
    excerpt:
      'EPSA outlines six core student beneficiary priorities for 2026 and beyond—from standardized exam blueprints and department accreditation to a centralized digital study repository.',
    body: [
      'In its revised 2026 strategic mandate, EPSA reaffirmed six interconnected advocacy pillars aimed at elevating pharmacy education and graduate readiness across Ethiopia.',
      'First, EPSA advocates for initiating the Doctor of Pharmacy (PharmD) degree to equip graduates for advanced patient care and clinical research. Second, the association champions standardized national exam blueprints and formal accreditation of pharmacy departments so academic qualifications carry uniform rigor and international recognition.',
      'Third, EPSA continues working toward the establishment of a dedicated Pharmacy Council to oversee licensure criteria, examinations, and professional registration. Alongside policy engagement, EPSA is developing the EPSA Mega E-Library—a centralized digital platform hosting lecture materials, exam prep banks, reference texts, and research papers for members nationwide.',
    ],
  },
  {
    id: 'news-amr-15-universities',
    title:
      'Fifteen Universities Unite for Antimicrobial Resistance Awareness and Environmental Action',
    category: 'Chapters',
    publishedDate: 'May 15, 2026',
    readTime: '3 min read',
    author: 'Chapter Public Health Taskforce',
    image: assetPath('assets/doc/amr_day_1.jpg'),
    imageCaption:
      'Pharmacy students gathering for World Antimicrobial Resistance Awareness Week.',
    excerpt:
      'Regional EPSA Chapter Offices partner with Schools of Pharmacy to pair campus environmental cleanups with public education on rational medicine use.',
    body: [
      'Across 15 Ethiopian universities, EPSA Chapter Offices collaborated with Schools and Departments of Pharmacy to mark Antimicrobial Resistance (AMR) Awareness activities with both academic forums and hands-on public outreach.',
      'Students organized environmental cleaning campaigns, distributed plain-language stewardship guides, and led peer discussions emphasizing why completing prescribed regimens and preventing improper antibiotic dispensing protect future generations.',
      'EPSA’s sustained AMR observance aligns student volunteers with national and global surveillance priorities.',
    ],
  },
  {
    id: 'news-pharma-cup-solidarity',
    title:
      'Pharma Cup & Community Charity Drives Strengthen Holistic Student Well-Being Across 25 Chapters',
    category: 'Chapters',
    publishedDate: 'June 5, 2026',
    readTime: '2 min read',
    author: 'Internal Affairs Subcommittee',
    image: assetPath('assets/doc/pharma_cup_team.jpg'),
    imageCaption:
      'Pharmacy students celebrating together with the Pharma Cup trophy.',
    excerpt:
      'From inter-chapter soccer tournaments to Red Cross blood donations and hospital patient visits, EPSA chapters balance academic rigor with civic solidarity.',
    body: [
      'EPSA’s chapter life extends well beyond lecture halls and laboratories. Through the chapter-level Pharma Cup soccer tournament, students cultivate physical wellness, teamwork, and camaraderie across pharmacy cohorts.',
      'Alongside athletic fellowship, regional chapters routinely organize blood donation drives with the Ethiopian Red Cross, mobilize charitable funds and essential supplies, and visit hospitalized patients—demonstrating that compassionate service is inseparable from the pharmacy profession.',
    ],
  },
];
