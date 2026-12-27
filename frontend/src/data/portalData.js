import {admissions} from './admissions.js';
import { publishedFees } from './fees.js';

export const SITE_CONFIG = {
  brandName: 'DedaHub',
  brandFull: 'DedaHub Education Consultancy',
  tagline:
    'Trusted Malaysia University Admission & Fee Portal covering Public, Private, and International Branch Campuses from Foundation to PhD.',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://dedaphub.vercel.app',
  contactPhoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+92 332 0809686',
  contactPhoneHref: 'tel:+923320809686',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923320809686',
  whatsappUrl: 'https://wa.me/923320809686',
  email: 'info@dedaphub.com',
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL || '',
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/ahmadkhan32/dedaphub',
  colors: {
    navy: '#222E68',
    navyDark: '#151D44',
    gold: '#CCA847',
    goldDark: '#B08A35',
    canvas: '#F9F9F7',
    surface: '#FFFFFF',
    text: '#22283A',
    muted: '#5A6275',
    border: '#DFE3EC'
  }
};

export const STUDY_LEVELS = [
  {
    slug: 'foundation',
    name: 'Foundation / Pre-University',
    shortName: 'Foundation',
    typicalDuration: '12 months (2–3 semesters)',
    entrySummary: 'SPM / O-Level / SSC / Matriculation with minimum 5 credits (varies by Science, IT, or Arts track).',
    englishSummary: 'Typically IELTS 5.0–5.5, MUET Band 3, or university English placement pathway.',
    description:
      'One-year academic bridge programmes preparing high school graduates for Bachelor’s degrees in Science, Engineering, Computing, Business, or Arts at Malaysian universities.'
  },
  {
    slug: 'diploma',
    name: 'Diploma Programmes',
    shortName: 'Diploma',
    typicalDuration: '24–30 months (2–2.5 years)',
    entrySummary: 'O-Level / SPM / SSC with 3–5 credits in relevant subjects including Mathematics/English where required.',
    englishSummary: 'IELTS 4.5–5.5 or equivalent institutional English certification.',
    description:
      'Career-ready practical qualifications with direct credit-transfer pathways into Year 2 of related Bachelor’s degrees in Malaysia.'
  },
  {
    slug: 'bachelor',
    name: "Bachelor's Degrees (BS / Honours)",
    shortName: "Bachelor's (BS)",
    typicalDuration: '36–48 months (3–4 years; Medicine 5 years)',
    entrySummary: 'Foundation, A-Level, STPM, Diploma, IB, or HSSC/FSc with competitive grades (CGPA 2.0–3.5+ by faculty).',
    englishSummary: 'IELTS 5.5–6.5 (6.5+ for Medicine, Law, Pharmacy, and international branch campuses).',
    description:
      'Undergraduate honours degrees across Computing, Business, Engineering, Medicine & Health Sciences, Accounting, Hospitality, Law, and Education.'
  },
  {
    slug: 'masters',
    name: "Master's Programmes",
    shortName: "Master's",
    typicalDuration: '12–24 months (Coursework, Mixed-Mode, or Research)',
    entrySummary: "Recognised Bachelor's degree typically with CGPA 2.50–3.00+ (work experience for MBA/executive tracks).",
    englishSummary: 'IELTS 6.0–6.5 or TOEFL iBT / PTE Academic equivalent.',
    description:
      'Postgraduate taught coursework, mixed-mode, and research Master’s degrees tailored for industry specialists and future doctoral candidates.'
  },
  {
    slug: 'phd',
    name: 'PhD / Doctoral Programmes',
    shortName: 'PhD / Doctoral',
    typicalDuration: '36–48 months full-time (research)',
    entrySummary: "Recognised Master's degree in a relevant discipline plus a research proposal and faculty supervisor alignment.",
    englishSummary: 'IELTS 6.0–6.5+ (depends on research university senate policy).',
    description:
      'Supervised doctoral research degrees offered by Malaysia’s top research universities (UM, UKM, UPM, USM, UTM, UUM), leading private universities, and UK/Australian branch campuses.'
  }
];

export const COURSES = [
  {
    slug: 'computer-science-it',
    name: 'Computer Science & IT',
    facultyGroup: 'Computing & Digital Technology',
    summary: 'Software Engineering, Artificial Intelligence, Cybersecurity, Data Science, and Cloud Computing.'
  },
  {
    slug: 'business-management',
    name: 'Business & Management',
    facultyGroup: 'Business & Economics',
    summary: 'Business Administration, International Business, MBA, Digital Marketing, and Supply Chain.'
  },
  {
    slug: 'engineering',
    name: 'Engineering',
    facultyGroup: 'Engineering & Built Environment',
    summary: 'Civil, Mechanical, Electrical & Electronic, Mechatronics, and Chemical Engineering.'
  },
  {
    slug: 'medicine-health-sciences',
    name: 'Medicine & Health Sciences',
    facultyGroup: 'Health & Clinical Sciences',
    summary: 'MBBS / MD, Pharmacy, Nursing, Biomedical Science, Psychology, and Public Health.'
  },
  {
    slug: 'accounting-finance',
    name: 'Accounting & Finance',
    facultyGroup: 'Finance & Actuarial Studies',
    summary: 'Accounting, Banking, Islamic Finance, FinTech, and Actuarial Science.'
  },
  {
    slug: 'hospitality-tourism',
    name: 'Hospitality & Tourism',
    facultyGroup: 'Hospitality, Events & Culinary Arts',
    summary: 'Hotel Management, International Tourism, Event Management, and Culinary Arts.'
  },
  {
    slug: 'education',
    name: 'Education',
    facultyGroup: 'Education & TESL',
    summary: 'TESL, Early Childhood Education, Educational Leadership, and Curriculum Studies.'
  },
  {
    slug: 'law-social-sciences',
    name: 'Law & Social Sciences',
    facultyGroup: 'Law, Media & Humanities',
    summary: 'LLB Law, International Relations, Mass Communication, Economics, and Architecture.'
  }
];

export const EMGS_FEES_OFFICIAL = {
  academicYear: '2025/2026',
  serviceTaxNote: '8% Malaysian Service Tax applies to EMGS processing and eVAL fees.',
  sourceUrl: 'https://visa.educationmalaysia.gov.my/',
  items: [
    { item: 'EMGS New Student Processing Fee — Public (IPTA, >6 months)', baseMyr: 1000, withTaxMyr: 1080, notes: 'Paid once per new Student Pass application.' },
    { item: 'EMGS New Student Processing Fee — Private (IPTS, >6 months)', baseMyr: 1600, withTaxMyr: 1728, notes: 'Paid once per new Student Pass application.' },
    { item: 'EMGS Short Course Processing Fee (≤6 months)', baseMyr: 800, withTaxMyr: 864, notes: 'Applicable for short-duration programmes.' },
    { item: 'Electronic Visa Approval Letter (eVAL)', baseMyr: 150, withTaxMyr: 162, notes: 'Mandatory digital approval prior to entry.' },
    { item: 'Post-Arrival Medical Screening', baseMyr: 250, withTaxMyr: 350, notes: 'Range RM 250–350 at EMGS panel/public clinic within 7 days of arrival.' },
    { item: 'Annual Medical & Health Insurance', baseMyr: 450, withTaxMyr: 950, notes: 'Varies by plan selected (RM 450–950+ per year).' },
    { item: 'Student Pass Sticker Fee', baseMyr: 60, withTaxMyr: 60, notes: 'Paid to Immigration Department upon endorsement.' },
    { item: 'i-Kad Biometric Student Card', baseMyr: 50, withTaxMyr: 50, notes: 'Official student identity card in Malaysia.' },
    { item: 'Single-Entry Visa (SEV) / eVISA', baseMyr: 20, withTaxMyr: 50, notes: 'Varies by student nationality.' }
  ]
};

const CATALOGUE = [
  // ======================= PUBLIC UNIVERSITIES (IPTA) =======================
  {
    slug: 'universiti-malaya',
    name: 'Universiti Malaya',
    shortName: 'UM',
    type: 'public',
    tier: 'research_university',
    city: 'Kuala Lumpur',
    state: 'WP Kuala Lumpur',
    established: 1905,
    website: 'https://www.um.edu.my/',
    officialFeeUrl: 'https://study.um.edu.my/',
    campuses: ['Main Campus, Lembah Pantai (Kuala Lumpur)'],
    intakes: ['October (Main)', 'March (Postgraduate & selected UG)'],
    highlights: ['Malaysia’s oldest & top-ranked public research university', 'Strong Medicine, Engineering, Law & CS faculties', 'Heavily subsidized local Malaysian fees'],
    description:
      'Universiti Malaya (UM) is Malaysia’s premier public research university located in Kuala Lumpur, offering comprehensive undergraduate and postgraduate programmes across science, engineering, medicine, business, law, and humanities.',
    programmes: [
      { name: 'Bachelor of Computer Science (Artificial Intelligence)', level: 'bachelor', course: 'computer-science-it', durationMonths: 42 },
      { name: 'Bachelor of Civil Engineering', level: 'bachelor', course: 'engineering', durationMonths: 48 },
      { name: 'Bachelor of Medicine & Bachelor of Surgery (MBBS)', level: 'bachelor', course: 'medicine-health-sciences', durationMonths: 60 },
      { name: 'Master of Business Administration (MBA)', level: 'masters', course: 'business-management', durationMonths: 18 },
      { name: 'PhD in Computer Science & Engineering', level: 'phd', course: 'computer-science-it', durationMonths: 36 }
    ]
  },
  {
    slug: 'universiti-kebangsaan-malaysia',
    name: 'Universiti Kebangsaan Malaysia',
    shortName: 'UKM',
    type: 'public',
    tier: 'research_university',
    city: 'Bangi',
    state: 'Selangor',
    established: 1970,
    website: 'https://www.ukm.my/',
    officialFeeUrl: 'https://www.ukm.my/portalukm/',
    campuses: ['Bangi Main Campus (Selangor)', 'Cheras Medical Campus (Kuala Lumpur)'],
    intakes: ['October (Main)', 'March (Selected PG)'],
    highlights: ['Premier Malaysian research university (UKMi international channel)', 'Package-fee transparency per semester', 'Strong Medicine, Social Sciences & Engineering'],
    description:
      'Universiti Kebangsaan Malaysia (UKM) in Bangi is a flagship national research university serving both Malaysian and international students through its UKMi international admission unit.',
    programmes: [
      { name: 'Bachelor of Software Engineering', level: 'bachelor', course: 'computer-science-it', durationMonths: 42 },
      { name: 'Bachelor of Social Sciences (Psychology)', level: 'bachelor', course: 'law-social-sciences', durationMonths: 36 },
      { name: 'Master of Science (Information Technology)', level: 'masters', course: 'computer-science-it', durationMonths: 18 },
      { name: 'PhD in Economics & Management', level: 'phd', course: 'business-management', durationMonths: 36 }
    ]
  },
  {
    slug: 'universiti-putra-malaysia',
    name: 'Universiti Putra Malaysia',
    shortName: 'UPM',
    type: 'public',
    tier: 'research_university',
    city: 'Serdang',
    state: 'Selangor',
    established: 1931,
    website: 'https://www.upm.edu.my/',
    officialFeeUrl: 'https://intl.upm.edu.my/',
    campuses: ['Serdang Main Campus (Selangor)', 'Bintulu Campus (Sarawak)'],
    intakes: ['October (Main)', 'March (Postgraduate)'],
    highlights: ['Leading research university in Agriculture, Engineering, CS & Vet Medicine', 'Sprawling green campus near Putrajaya & KL', 'Affordable public postgraduate tuition'],
    description:
      'Universiti Putra Malaysia (UPM) is a globally recognized research university in Serdang known for science, engineering, biotechnology, computer science, business, and agriculture.',
    programmes: [
      { name: 'Bachelor of Computer Science', level: 'bachelor', course: 'computer-science-it', durationMonths: 48 },
      { name: 'Bachelor of Accounting', level: 'bachelor', course: 'accounting-finance', durationMonths: 48 },
      { name: 'Master of Engineering (Civil / Electrical)', level: 'masters', course: 'engineering', durationMonths: 18 },
      { name: 'PhD in Biotechnology & Life Sciences', level: 'phd', course: 'medicine-health-sciences', durationMonths: 36 }
    ]
  },
  {
    slug: 'universiti-sains-malaysia',
    name: 'Universiti Sains Malaysia',
    shortName: 'USM',
    type: 'public',
    tier: 'research_university',
    city: 'George Town',
    state: 'Penang',
    established: 1969,
    website: 'https://www.usm.my/',
    officialFeeUrl: 'https://admissions.usm.my/',
    campuses: ['Main Campus (Penang)', 'Engineering Campus (Nibong Tebal)', 'Health Campus (Kelantan)'],
    intakes: ['October (Main)', 'March (Postgraduate)'],
    highlights: ['Malaysia’s APEX research university', 'Lower living cost in Penang vs Kuala Lumpur', 'International fees often quoted in USD'],
    description:
      'Universiti Sains Malaysia (USM) is Penang’s renowned APEX public research university with strong programmes in sciences, engineering, pharmacy, computing, and graduate management.',
    programmes: [
      { name: 'Bachelor of Science (Computer Science)', level: 'bachelor', course: 'computer-science-it', durationMonths: 48 },
      { name: 'Bachelor of Pharmacy', level: 'bachelor', course: 'medicine-health-sciences', durationMonths: 48 },
      { name: 'Master of Business Administration (MBA)', level: 'masters', course: 'business-management', durationMonths: 18 },
      { name: 'PhD in Pharmaceutical Sciences', level: 'phd', course: 'medicine-health-sciences', durationMonths: 36 }
    ]
  },
  {
    slug: 'universiti-teknologi-malaysia',
    name: 'Universiti Teknologi Malaysia',
    shortName: 'UTM',
    type: 'public',
    tier: 'research_university',
    city: 'Johor Bahru',
    state: 'Johor',
    established: 1972,
    website: 'https://www.utm.my/',
    officialFeeUrl: 'https://admission.utm.my/',
    campuses: ['Skudai Main Campus (Johor Bahru)', 'Kuala Lumpur Campus (Jalan Sultan Yahya Petra)'],
    intakes: ['October (Main)', 'March (Postgraduate & selected UG)'],
    highlights: ['Malaysia’s premier public engineering & technology university', 'Dual campuses in Johor Bahru and central KL', 'Strong AI, Robotics & Engineering Management Master’s'],
    description:
      'Universiti Teknologi Malaysia (UTM) leads Malaysian public engineering, computing, architecture, and applied technology education with campuses in Johor Bahru and Kuala Lumpur.',
    programmes: [
      { name: 'Diploma in Computer Science', level: 'diploma', course: 'computer-science-it', durationMonths: 36 },
      { name: 'Bachelor of Mechanical Engineering', level: 'bachelor', course: 'engineering', durationMonths: 48 },
      { name: 'Master of Artificial Intelligence', level: 'masters', course: 'computer-science-it', durationMonths: 18 },
      { name: 'PhD in Electrical Engineering', level: 'phd', course: 'engineering', durationMonths: 36 }
    ]
  },
  {
    slug: 'universiti-utara-malaysia',
    name: 'Universiti Utara Malaysia',
    shortName: 'UUM',
    type: 'public',
    tier: 'low_budget',
    city: 'Sintok',
    state: 'Kedah',
    established: 1984,
    website: 'https://www.uum.edu.my/',
    officialFeeUrl: 'https://www.uum.edu.my/admissions',
    campuses: ['Sintok Main Campus (Kedah)', 'UUM Kuala Lumpur Campus'],
    intakes: ['October (Main)', 'March (Postgraduate)'],
    highlights: ['AACSB-accredited specialist management university', 'Very low cost of living in Sintok campus town', 'Accessible public tuition for business & accounting'],
    description:
      'Universiti Utara Malaysia (UUM) is Malaysia’s dedicated public management university offering business, accounting, Islamic finance, economics, IT, and law with affordable campus living.',
    programmes: [
      { name: 'Bachelor of Business Administration (BBA)', level: 'bachelor', course: 'business-management', durationMonths: 36 },
      { name: 'Bachelor of Islamic Finance & Banking', level: 'bachelor', course: 'accounting-finance', durationMonths: 36 },
      { name: 'Master of Science (Management)', level: 'masters', course: 'business-management', durationMonths: 18 },
      { name: 'PhD in Accounting & Finance', level: 'phd', course: 'accounting-finance', durationMonths: 36 }
    ]
  },

  // ======================= PRIVATE UNIVERSITIES (IPTS) =======================
  {
    slug: 'asia-pacific-university',
    name: 'Asia Pacific University (APU)',
    shortName: 'APU',
    type: 'private',
    tier: 'top_ranking',
    city: 'Kuala Lumpur',
    state: 'WP Kuala Lumpur',
    established: 1993,
    website: 'https://www.apu.edu.my/',
    officialFeeUrl: 'https://www.apu.edu.my/study-apu/tuition-fees',
    campuses: ['Technology Park Malaysia Campus, Bukit Jalil (KL)'],
    intakes: ['January / February', 'May / June', 'September / October'],
    highlights: ['Premier IT, Cybersecurity, AI & Engineering hub', 'Dual-award degree options with De Montfort University (UK)', '130+ nationalities represented on campus'],
    description:
      'Asia Pacific University of Technology & Innovation (APU) in Bukit Jalil, Kuala Lumpur is one of Malaysia’s leading private universities for computing, digital technology, engineering, and business.',
    programmes: [
      { name: 'Foundation in Computing & Technology', level: 'foundation', course: 'computer-science-it', durationMonths: 12 },
      { name: 'Diploma in Information & Communication Technology', level: 'diploma', course: 'computer-science-it', durationMonths: 24 },
      { name: 'BSc (Hons) in Computer Science (Cyber Security)', level: 'bachelor', course: 'computer-science-it', durationMonths: 36 },
      { name: 'MSc in Data Science and Business Analytics', level: 'masters', course: 'computer-science-it', durationMonths: 16 },
      { name: 'PhD in Computing', level: 'phd', course: 'computer-science-it', durationMonths: 36 }
    ]
  },
  {
    slug: 'taylors-university',
    name: "Taylor's University",
    shortName: "Taylor's",
    type: 'private',
    tier: 'top_ranking',
    city: 'Subang Jaya',
    state: 'Selangor',
    established: 1969,
    website: 'https://university.taylors.edu.my/',
    officialFeeUrl: 'https://university.taylors.edu.my/en/study/scholarships-and-financial-aid/fees.html',
    campuses: ['Taylor’s Lakeside Campus, Subang Jaya (Selangor)'],
    intakes: ['February', 'April (Selected)', 'September'],
    highlights: ['Top-ranked private university in Southeast Asia', 'Global leader in Hospitality, Business, Architecture & CS', 'Modern Lakeside Campus with on-site residence'],
    description:
      "Taylor's University is a flagship private university in Subang Jaya renowned for hospitality, business, design, computing, and dual-degree programmes with leading global partners.",
    programmes: [
      { name: 'Foundation in Science', level: 'foundation', course: 'medicine-health-sciences', durationMonths: 12 },
      { name: 'Diploma in Hotel Management', level: 'diploma', course: 'hospitality-tourism', durationMonths: 24 },
      { name: 'Bachelor of International Hospitality Management', level: 'bachelor', course: 'hospitality-tourism', durationMonths: 36 },
      { name: 'Master of Business Administration (MBA)', level: 'masters', course: 'business-management', durationMonths: 12 },
      { name: 'PhD in Hospitality and Tourism', level: 'phd', course: 'hospitality-tourism', durationMonths: 36 }
    ]
  },
  {
    slug: 'sunway-university',
    name: 'Sunway University',
    shortName: 'Sunway',
    type: 'private',
    tier: 'top_ranking',
    city: 'Bandar Sunway',
    state: 'Selangor',
    established: 1987,
    website: 'https://sunwayuniversity.edu.my/',
    officialFeeUrl: 'https://sunwayuniversity.edu.my/fees-and-scholarships',
    campuses: ['Sunway City Integrated Campus (Selangor)'],
    intakes: ['January / March', 'August / September'],
    highlights: ['Dual-degree partnership with Lancaster University (UK)', 'Jeffrey Cheah Foundation scholarship ecosystem', 'Safe, walkable Sunway City campus'],
    description:
      'Sunway University is a leading non-profit private university located in Bandar Sunway, Selangor, recognized for strong business, computing, accounting, psychology, and Lancaster University dual degrees.',
    programmes: [
      { name: 'Foundation in Science and Technology', level: 'foundation', course: 'computer-science-it', durationMonths: 12 },
      { name: 'Diploma in Information Technology', level: 'diploma', course: 'computer-science-it', durationMonths: 24 },
      { name: 'BSc (Hons) in Accounting & Finance', level: 'bachelor', course: 'accounting-finance', durationMonths: 36 },
      { name: 'MSc in Computer Science', level: 'masters', course: 'computer-science-it', durationMonths: 18 },
      { name: 'PhD in Business', level: 'phd', course: 'business-management', durationMonths: 36 }
    ]
  },
  {
    slug: 'ucsi-university',
    name: 'UCSI University',
    shortName: 'UCSI',
    type: 'private',
    tier: 'top_ranking',
    city: 'Kuala Lumpur',
    state: 'WP Kuala Lumpur',
    established: 1986,
    website: 'https://www.ucsiuniversity.edu.my/',
    officialFeeUrl: 'https://www.ucsiuniversity.edu.my/programmes',
    campuses: ['Kuala Lumpur Campus (Cheras)', 'Kuching Campus (Sarawak)', 'Springhill Campus (Negeri Sembilan)'],
    intakes: ['January', 'May', 'September'],
    highlights: ['Strong Medicine, Pharmacy, Music, Business & Engineering', 'Multi-campus presence across West & East Malaysia', 'Industry co-op placement integrated every year'],
    description:
      'UCSI University is a multi-campus private university headquartered in Kuala Lumpur, widely recognized for medical, pharmacy, music, engineering, and business education with mandatory industry co-op training.',
    programmes: [
      { name: 'Foundation in Science', level: 'foundation', course: 'medicine-health-sciences', durationMonths: 12 },
      { name: 'Diploma in Logistics Management', level: 'diploma', course: 'business-management', durationMonths: 24 },
      { name: 'Bachelor of Pharmacy (Hons)', level: 'bachelor', course: 'medicine-health-sciences', durationMonths: 48 },
      { name: 'Master of Business Administration (MBA)', level: 'masters', course: 'business-management', durationMonths: 12 },
      { name: 'PhD in Engineering', level: 'phd', course: 'engineering', durationMonths: 36 }
    ]
  },
  {
    slug: 'multimedia-university',
    name: 'Multimedia University (MMU)',
    shortName: 'MMU',
    type: 'private',
    tier: 'mid_budget',
    city: 'Cyberjaya',
    state: 'Selangor',
    established: 1996,
    website: 'https://www.mmu.edu.my/',
    officialFeeUrl: 'https://www.mmu.edu.my/admission/tuition-fees/',
    campuses: ['Cyberjaya Campus (Selangor)', 'Melaka Campus'],
    intakes: ['March', 'July', 'October'],
    highlights: ['Government-linked (Telekom Malaysia) university', 'Highly regarded for ICT, Animation, Film & Engineering', 'More affordable than top-tier KL private universities'],
    description:
      'Multimedia University (MMU), established by Telekom Malaysia, operates campuses in Cyberjaya and Melaka offering strong, competitively priced programmes in ICT, engineering, creative multimedia, law, and business.',
    programmes: [
      { name: 'Foundation in Information Technology', level: 'foundation', course: 'computer-science-it', durationMonths: 12 },
      { name: 'Diploma in Information Technology', level: 'diploma', course: 'computer-science-it', durationMonths: 24 },
      { name: 'Bachelor of Computer Science (Hons)', level: 'bachelor', course: 'computer-science-it', durationMonths: 36 },
      { name: 'Master of Computing (Data Science)', level: 'masters', course: 'computer-science-it', durationMonths: 18 },
      { name: 'PhD in Engineering', level: 'phd', course: 'engineering', durationMonths: 36 }
    ]
  },
  {
    slug: 'segi-university',
    name: 'SEGi University',
    shortName: 'SEGi',
    type: 'private',
    tier: 'mid_budget',
    city: 'Kota Damansara',
    state: 'Selangor',
    established: 1977,
    website: 'https://www.segi.edu.my/',
    officialFeeUrl: 'https://www.segi.edu.my/admissions/',
    campuses: ['Kota Damansara Flagship Campus', 'Subang Jaya', 'Kuala Lumpur', 'Penang', 'Sarawak'],
    intakes: ['January', 'May', 'September'],
    highlights: ['Five campus locations across Malaysia', 'Career-focused & UK partner dual-award pathways', 'Flexible mid-budget tuition options'],
    description:
      'SEGi University & Colleges is one of Malaysia’s largest private higher education groups offering accessible, industry-aligned diplomas, degrees, Master’s, and PhD programmes across five campuses.',
    programmes: [
      { name: 'Foundation in Science', level: 'foundation', course: 'medicine-health-sciences', durationMonths: 12 },
      { name: 'Diploma in Early Childhood Education', level: 'diploma', course: 'education', durationMonths: 30 },
      { name: 'Bachelor of Business Management (Hons)', level: 'bachelor', course: 'business-management', durationMonths: 36 },
      { name: 'Master of Education', level: 'masters', course: 'education', durationMonths: 18 },
      { name: 'PhD in Management', level: 'phd', course: 'business-management', durationMonths: 36 }
    ]
  },

  // ======================= INTERNATIONAL BRANCH CAMPUSES =======================
  {
    slug: 'monash-university-malaysia',
    name: 'Monash University Malaysia',
    shortName: 'Monash MY',
    type: 'branch_campus',
    tier: 'top_ranking',
    city: 'Bandar Sunway',
    state: 'Selangor',
    established: 1998,
    website: 'https://www.monash.edu.my/',
    officialFeeUrl: 'https://www.monash.edu.my/student-services/financial-matters/tuition-fees',
    campuses: ['Monash Malaysia Campus, Bandar Sunway (Selangor)'],
    intakes: ['February', 'July', 'October (Selected)'],
    highlights: ['Identical Australian Group of Eight degree at fraction of AU cost', 'Global transfer pathways to Monash Melbourne', 'Strong Medicine (MD), Engineering, IT & Business'],
    description:
      'Monash University Malaysia is the Malaysian campus of Australia’s prestigious Monash University, awarding the same globally recognized degree in Bandar Sunway at significantly lower tuition and living expenses than studying in Australia.',
    programmes: [
      { name: 'Bachelor of Computer Science', level: 'bachelor', course: 'computer-science-it', durationMonths: 36 },
      { name: 'Bachelor of Engineering (Honours)', level: 'bachelor', course: 'engineering', durationMonths: 48 },
      { name: 'Bachelor of Medical Science & Doctor of Medicine (MD)', level: 'bachelor', course: 'medicine-health-sciences', durationMonths: 60 },
      { name: 'Master of Business Information Systems', level: 'masters', course: 'computer-science-it', durationMonths: 24 },
      { name: 'PhD in Engineering / Science / Business', level: 'phd', course: 'engineering', durationMonths: 36 }
    ]
  },
  {
    slug: 'university-of-nottingham-malaysia',
    name: 'University of Nottingham Malaysia',
    shortName: 'Nottingham MY',
    type: 'branch_campus',
    tier: 'top_ranking',
    city: 'Semenyih',
    state: 'Selangor',
    established: 2000,
    website: 'https://www.nottingham.edu.my/',
    officialFeeUrl: 'https://www.nottingham.edu.my/Study/Fees-and-Scholarships/index.aspx',
    campuses: ['Semenyih Garden Campus (Selangor)', 'Kuala Lumpur Teaching Centre'],
    intakes: ['April / September (Foundation)', 'September (UG/PG)'],
    highlights: ['First British university campus established in Malaysia', 'Russell Group UK degree & inter-campus exchange', 'Scenic residential campus in Semenyih'],
    description:
      'University of Nottingham Malaysia brings a Russell Group UK education to Semenyih, Selangor, with identical academic standards across Engineering, Business, Computer Science, Pharmacy, and Social Sciences.',
    programmes: [
      { name: 'Foundation in Engineering', level: 'foundation', course: 'engineering', durationMonths: 12 },
      { name: 'BSc (Hons) Computer Science', level: 'bachelor', course: 'computer-science-it', durationMonths: 36 },
      { name: 'BEng (Hons) Chemical Engineering', level: 'bachelor', course: 'engineering', durationMonths: 36 },
      { name: 'MSc in Finance and Investment', level: 'masters', course: 'accounting-finance', durationMonths: 12 },
      { name: 'PhD in International Relations', level: 'phd', course: 'law-social-sciences', durationMonths: 36 }
    ]
  },
  {
    slug: 'heriot-watt-university-malaysia',
    name: 'Heriot-Watt University Malaysia',
    shortName: 'Heriot-Watt MY',
    type: 'branch_campus',
    tier: 'top_ranking',
    city: 'Putrajaya',
    state: 'WP Putrajaya',
    established: 2012,
    website: 'https://www.hw.ac.uk/malaysia/',
    officialFeeUrl: 'https://www.hw.ac.uk/malaysia/study/fees-funding.htm',
    campuses: ['Putrajaya Lakeside Green Campus'],
    intakes: ['January', 'April (Foundation)', 'September'],
    highlights: ['UK university green campus in Putrajaya', 'Leading Actuarial Science, Engineering & Psychology programmes', 'Go Global inter-campus transfer to Edinburgh or Dubai'],
    description:
      'Heriot-Watt University Malaysia operates a purpose-built lakeside campus in Putrajaya delivering British-accredited degrees in actuarial science, engineering, business, construction, and psychology.',
    programmes: [
      { name: 'Foundation in Science', level: 'foundation', course: 'engineering', durationMonths: 12 },
      { name: 'BSc (Hons) Actuarial Science', level: 'bachelor', course: 'accounting-finance', durationMonths: 36 },
      { name: 'BSc (Hons) Psychology', level: 'bachelor', course: 'medicine-health-sciences', durationMonths: 36 },
      { name: 'MSc in Renewable Energy Engineering', level: 'masters', course: 'engineering', durationMonths: 12 },
      { name: 'PhD in Built Environment & Engineering', level: 'phd', course: 'engineering', durationMonths: 36 }
    ]
  }
];

export const UNIVERSITIES = CATALOGUE.map(university=>({
  ...university,
  programmes:university.programmes.map(p=>{
    const guide=admissions[university.slug];
    return p.name===guide?.programme ? {...p,entry:guide.detail,url:guide.url} : p;
  }),
  fees:publishedFees(university),
  verificationStatus:'pending_verification',
  sourceNote:'Refer to the programme and intake on each published schedule.'
}));

export const SCHOLARSHIPS = [
  {
    slug: 'malaysia-international-scholarship',
    name: 'Malaysia International Scholarship (MIS)',
    university: 'Selected Malaysian Public & Private Universities',
    eligibility: 'International',
    levels: ['masters', 'phd'],
    coverage: 'Tuition fee waiver + monthly living allowance (subject to MOHE annual call)',
    criteria: 'Strong academic standing (CGPA 3.0+), IELTS 6.0+ or equivalent, eligible nationality, and research/study plan.',
    deadline: 'Annual MOHE intake window (typically May–June)',
    sourceUrl: 'https://biasiswa.mohe.gov.my/'
  },
  {
    slug: 'um-bright-scholarship',
    name: 'UM Bright Scholarship / Postgraduate Research Grant',
    university: 'Universiti Malaya (UM)',
    eligibility: 'Both',
    levels: ['phd'],
    coverage: 'Partial to full tuition fee support & potential stipend for high-impact research',
    criteria: 'Outstanding academic record and strong peer-reviewed publication potential in UM focus areas.',
    deadline: 'Rolling per research semester',
    sourceUrl: 'https://study.um.edu.my/'
  },
  {
    slug: 'apu-merit-scholarship',
    name: 'APU International Merit Scholarship',
    university: 'Asia Pacific University (APU)',
    eligibility: 'International',
    levels: ['foundation', 'diploma', 'bachelor', 'masters'],
    coverage: '10%–30% tuition fee waiver (higher tiers subject to quota & grades)',
    criteria: 'High school or Bachelor’s academic distinction plus timely offer acceptance.',
    deadline: 'Open across Jan / May / Sep intakes',
    sourceUrl: 'https://www.apu.edu.my/'
  },
  {
    slug: 'sunway-jeffrey-cheah',
    name: 'Jeffrey Cheah Foundation Entrance Scholarship',
    university: 'Sunway University',
    eligibility: 'Both',
    levels: ['foundation', 'diploma', 'bachelor'],
    coverage: 'Tiered tuition fee rebates based on SPM / IGCSE / A-Level / STPM grades',
    criteria: 'Minimum distinction count specified per academic intake brochure.',
    deadline: 'Prior to intake commencement',
    sourceUrl: 'https://sunwayuniversity.edu.my/fees-and-scholarships'
  },
  {
    slug: 'taylors-excellence-award',
    name: "Taylor's World Class / Excellence Scholarship",
    university: "Taylor's University",
    eligibility: 'Both',
    levels: ['foundation', 'bachelor', 'masters'],
    coverage: 'Up to 100% tuition fee award for exceptional scholars; partial merit awards available',
    criteria: 'Academic excellence, leadership record, and interview where shortlisted.',
    deadline: 'Before Feb / Sep intake cutoffs',
    sourceUrl: 'https://university.taylors.edu.my/'
  },
  {
    slug: 'monash-high-achiever',
    name: 'Monash Malaysia High Achiever Award',
    university: 'Monash University Malaysia',
    eligibility: 'Both',
    levels: ['bachelor', 'masters', 'phd'],
    coverage: 'RM 5,000 per semester up to significant fee waivers / graduate research stipends',
    criteria: 'Meets Monash academic merit threshold; PhD stipends competitive.',
    deadline: 'Check intake scholarship deadlines',
    sourceUrl: 'https://www.monash.edu.my/'
  }
];

export const FAQS = [
  {
    q: 'Are tuition fees the same for Malaysian and international students?',
    a: 'Tuition depends on the programme, student category and intake. Compare the official schedule for your course and check whether additional taxes and charges apply.'
  },
  {
    q: 'What is EMGS and how much does the Malaysian student visa cost?',
    a: 'Education Malaysia Global Services (EMGS) processes every international student pass under the Ministry of Higher Education. For programmes longer than 6 months, official base processing is RM 1,000 for public universities (IPTA) and RM 1,600 for private institutions (IPTS), plus RM 150 eVAL — each subject to 8% Service Tax — along with medical screening (RM 250–350), insurance (RM 450–950+/yr), Student Pass sticker (RM 60), i-Kad (RM 50), and Single-Entry Visa (RM 20–50).'
  },
  {
    q: 'Can I apply to Malaysian universities from Foundation up to PhD through DedaHub?',
    a: 'Yes. DedaHub guides applicants across Foundation, Diploma, Bachelor’s (BS/Honours), Master’s, and PhD programmes at both public and private Malaysian institutions. Contact us on WhatsApp at +92 332 0809686 for free shortlisting and university-specific fee breakdowns.'
  },
  {
    q: 'Do I need IELTS to study in Malaysia?',
    a: 'English requirements depend on the university and study level. Most Bachelor’s and Master’s programmes require IELTS 5.5–6.5 (or TOEFL/PTE/MUET). Some private universities allow institutional English placement tests or Intensive English Programme (IEP) pathways, while public research universities and international branch campuses generally strictly enforce official test scores.'
  },
  {
    q: 'What is the Malaysia Digital Arrival Card (MDAC)?',
    a: 'MDAC is a mandatory online pre-arrival immigration declaration completed via the official Malaysian Immigration portal (imigresen-online.imi.gov.my/mdac/main) within 3 days before entering Malaysia.'
  },
  {
    q: 'How reliable are the fee figures displayed on DedaHub?',
    a: 'Each tuition figure links to the published schedule and shows its academic year and last check. Confirm the amount for your intake before making a payment.'
  }
];

export const BLOG_POSTS = [
  {
    slug: 'study-in-malaysia-complete-fee-guide-2026',
    title: 'Complete Malaysia University Fee Guide (Public vs Private vs Branch Campuses)',
    category: 'Fees & Planning',
    publishedAt: '2026-06-15',
    excerpt:
      'A transparent breakdown of Malaysian vs international tuition fees across UM, UKM, UPM, USM, UTM, UUM, APU, Taylor’s, Sunway, UCSI, MMU, SEGi, Monash, Nottingham, and Heriot-Watt.',
    content: [
      'When budgeting for higher education in Malaysia, the first rule is never to rely on a single generic tuition number. Fees depend on five variables: university type (public, private, or international branch campus), student category (Malaysian vs international), faculty/course, study level (Foundation through PhD), and billing period (per semester, per year, or total programme).',
      'Public research universities offer the most affordable local rates because of government subsidies, while international students still enjoy globally competitive full-cost tuition compared to Australia, the UK, or North America. Private institutions and UK/Australian branch campuses deliver flexible intakes (Jan/Feb, May, Sep/Oct) and strong industry ties, with non-Malaysian tuition additionally subject to Malaysia’s 6% Service Tax (SST) introduced mid-2025.',
      'Beyond tuition, always budget for EMGS student pass processing (RM 1,000 IPTA / RM 1,600 IPTS + RM 150 eVAL, plus 8% service tax), post-arrival medical screening (RM 250–350), annual insurance (RM 450–950+), and living expenses typically ranging RM 1,200–2,200 per month depending on city and accommodation.'
    ]
  },
  {
    slug: 'emgs-visa-stages-and-mdac-checklist',
    title: 'EMGS Student Visa Stages & Malaysia Digital Arrival Card (MDAC) Checklist',
    category: 'Visa Guidance',
    publishedAt: '2026-05-22',
    excerpt:
      'Understand every EMGS progress percentage from 15% submission to 70% eVAL issuance, post-arrival medical screening, i-Kad collection, and the mandatory 3-day MDAC form.',
    content: [
      'Once you accept your Malaysian university offer letter, your institution submits your Student Pass application via Education Malaysia Global Services (EMGS). Tracking moves from document verification (15–35%), to Immigration approval (70% eVAL issued), and finally to post-arrival endorsement (80–100%).',
      'Before boarding your flight, double-check your Single-Entry Visa (if required for your nationality), carry printed copies of your offer letter and eVAL, and submit the Malaysia Digital Arrival Card (MDAC) within 3 days prior to arrival.',
      'After arrival, complete your mandatory EMGS medical screening within 7 days so your institution can endorse your passport with the Student Pass sticker and issue your biometric i-Kad.'
    ]
  },
  {
    slug: 'foundation-diploma-bs-masters-phd-pathways',
    title: 'Choosing the Right Pathway: Foundation, Diploma, BS, Master’s or PhD in Malaysia',
    category: 'Admissions',
    publishedAt: '2026-04-10',
    excerpt:
      'Compare durations, entry grades, English requirements, and credit-transfer opportunities across all five Malaysian higher education study levels.',
    content: [
      'Students completing O-Levels, SPM, or Matriculation (SSC) typically choose between a 1-year Foundation pathway (fast track directly into Year 1 of a Bachelor’s degree) or a 2–2.5 year Diploma (industry-oriented qualification that often grants credit exemptions into Year 2).',
      'High school graduates with A-Levels, STPM, IB, or HSSC/FSc enter directly into 3- to 4-year Bachelor’s (BS/Honours) degrees, while Medicine and Dentistry run 5 years. Graduates holding a recognised Bachelor’s can progress to 1–2 year Master’s degrees (Coursework, Mixed-Mode, or Research), and Master’s holders can pursue 3-year supervised PhD doctorates.',
      'If you are unsure which level matches your transcript and budget, message DedaHub on WhatsApp (+92 332 0809686) for a personalized academic assessment.'
    ]
  }
];

export const TESTIMONIALS = [
  {
    name: 'Hamza Tariq',
    origin: 'Lahore, Pakistan',
    university: 'Asia Pacific University (APU)',
    programme: 'BSc (Hons) Computer Science',
    quote: 'DedaHub broke down the exact international tuition, 6% SST, and EMGS visa fees before I applied — zero hidden surprises during admission.'
  },
  {
    name: 'Ayesha Siddiqui',
    origin: 'Islamabad, Pakistan',
    university: 'Universiti Malaya (UM)',
    programme: 'Master of Business Administration',
    quote: 'Comparing public vs private university fee schedules clearly saved my family months of confusion and helped me prepare the right documents on time.'
  },
  {
    name: 'Bilal Ahmed',
    origin: 'Karachi, Pakistan',
    university: 'Multimedia University (MMU)',
    programme: 'Foundation in Information Technology',
    quote: 'Fast WhatsApp communication, honest guidance on living expenses in Cyberjaya, and smooth support through every EMGS step.'
  }
];

// Helpers
export function getUniversityBySlug(slug) {
  return UNIVERSITIES.find((u) => u.slug === slug) || null;
}

export function getUniversitiesByType(type) {
  return UNIVERSITIES.filter((u) => u.type === type);
}

export function getAllFlattenedFees() {
  const rows = [];
  for (const uni of UNIVERSITIES) {
    for (const f of uni.fees) {
      rows.push({
        universitySlug: uni.slug,
        universityName: uni.name,
        shortName: uni.shortName,
        universityType: uni.type,
        city: uni.city,
        state: uni.state,
        sourceUrl: uni.officialFeeUrl,
        verificationStatus: uni.verificationStatus,
        ...f
      });
    }
  }
  return rows;
}

export function formatMoney(amount, currency = 'MYR') {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) return 'N/A';
  const prefix = currency === 'USD' ? 'USD ' : 'RM ';
  return prefix + Number(amount).toLocaleString('en-MY');
}

export function formatFeeRange(fee) {
  if (!fee) return 'N/A';
  const suffix =
    fee.period === 'per_year'
      ? ' / year'
      : fee.period === 'per_semester'
      ? ' / semester'
      : ' total';
  if (fee.min === fee.max) {
    return `${formatMoney(fee.min, fee.currency)}${suffix}`;
  }
  return `${formatMoney(fee.min, fee.currency)} – ${formatMoney(fee.max, fee.currency)}${suffix}`;
}
