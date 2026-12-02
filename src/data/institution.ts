export interface StaffMember {
  name: string;
  designation: string;
  category:
    | 'Head'
    | 'Subject Matter Specialist'
    | 'Technical Staff'
    | 'Office & Supporting Staff';
  dateOfJoining: string;
  mobile: string;
  qualification: string;
  specialization: string;
  photo: string;
}

export interface TimelineMilestone {
  period: string;
  title: string;
  description: string;
}

export interface CollaborationAgency {
  name: string;
  websiteLabel: string;
  url: string;
}

export interface OfficialNotice {
  category: string;
  title: string;
  url: string;
}

export const INSTITUTION = {
  name: 'Krishi Vigyan Kendra, Anjora — Durg',
  shortName: 'KVK Anjora, Durg',
  university: 'Dau Shri Vasudev Chandrakar Kamdhenu Vishwavidyalaya, Durg',
  previousUniversity: 'Indira Gandhi Krishi Vishwavidyalaya, Raipur',
  icarsZone: 'ICAR Zone-IX, Jabalpur',
  sanctionedOrder: 'Letter No. 3-2/E/KVK/Dt. 01/05/1992 (ICAR, New Delhi)',
  established: 'October 1993',
  transferDate: '18.09.2014',
  viceChancellor: 'Dr. Ram Ran Bijoy Singh',
  viceChancellorUrl: 'http://dsvckvdurg.ac.in/cg/index.php/en/hidden-mis/vice-chancellor',
  directorExtension: 'Dr. Sanjay Shakya',
  address: 'Krishi Vigyan Kendra, Anjora-Durg (C.G.) PIN- 491001',
  phonePrimary: '+91 9424281260',
  phoneOffice: '0788-3292046',
  emailPrimary: 'kvkanjora@gmail.com',
  emailAlt: 'kvkdurg@gmail.com',
  weatherForecastUrl: 'http://www.imd.gov.in/section/nhac/distforecast/durg.htm',
  officialWebsite: 'http://kvkdurgcg.org/index.htm',
  buildingPhoto2025: '/official/images/2025-26/Picture2.jpg',
  buildingPhotoArchive: '/official/images/kvkbuilding1.jpg',
} as const;

export const HISTORY_PARAGRAPHS: string[] = [
  'Based on the recommendation of the Education Commission (1964–66), consideration and review by the Planning Commission and Inter-Ministerial Committee, and further recommendation by the committee headed by Dr. Mohan Singh Mehta appointed by ICAR in 1973, the idea of establishment of Farm Science Centres (Krishi Vigyan Kendra) was evolved.',
  'The first KVK, on a pilot basis, was established in 1974 at Pondicherry under the administrative control of the Tamil Nadu Agricultural University, Coimbatore. At present there are more than 610 KVKs established across the country.',
  'The KVK project was started with the objective of delivering the latest agricultural technology to farmers. The core purpose of this project is to deliver latest technical knowledge based on the principle of learning through observing work experience and by doing itself.',
  'Indian Council of Agricultural Research (ICAR), New Delhi sanctioned Krishi Vigyan Kendra, Anjora-Durg (C.G.) vide letter no. 3-2/E/KVK/Dt. 01/05/1992, and it started functioning as a full-fledged KVK from October 1993 under Indira Gandhi Krishi Vishwavidyalaya, Raipur. On 18.09.2014, KVK Anjora, Durg was transferred under the administrative control of Chhattisgarh Kamdhenu Vishwavidyalaya (now Dau Shri Vasudev Chandrakar Kamdhenu Vishwavidyalaya) with all assets, liabilities, and setup.',
];

export const KVK_MANDATES: string[] = [
  'Assessment, refinement, and demonstration of technology, methodology, and agricultural products.',
  'Collaborate with the State Agricultural University and state extension personnel in "On-Farm Testing", refining and documenting the technologies for developing region-specific sustainable land use systems.',
  'Organize trainings to update the extension personnel within the area of operation with emerging advances in agricultural research on a regular basis.',
  'Organize long-term vocational training courses in agriculture and allied vocations for rural youths with emphasis on "learning by doing" for generating self-employment through institutional financing.',
  'Organize front-line demonstrations in various crops to generate production data and feedback information.',
];

export const KVK_CORE_ACTIVITIES: string[] = [
  'On-farm testing to identify the location specificity of technologies in various farming systems.',
  "Frontline demonstrations to establish production potentials of newly released technologies on farmers' fields and provide feedback.",
  'Training of farmers and farmwomen to update their knowledge and skills in modern agricultural technologies, and training of extension personnel to orient them in the frontier areas of technology development.',
  'Work as a resource and knowledge centre of agricultural technology for supporting initiatives of public, private, and voluntary sectors for improving the agricultural economy of the district.',
  'Create awareness about frontier technologies through large numbers of extension activities like Farmer Fair, Field Day, Strategic Campaign, Ex-trainees Meet, etc.',
  'Ensure that quality seed and planting materials produced by the KVK are made available to farmers.',
];

export const KVK_OBJECTIVES: string[] = [
  'Compiling all relevant recommendations and packages of practices for their meaningful utilization in training courses and follow-up extension programmes.',
  'Planning and conducting need-based, production-oriented short and long duration training courses for various target groups.',
  'Imparting vocational training to unemployed rural youth and school dropouts on the principle of "Learning by Doing" and "Seeing is Believing".',
  'Organizing Farm Science Clubs in adopted villages and rural schools.',
  'Developing and maintaining the instructional farm and demonstration units on scientific lines.',
  'Demonstration of the technologies tested and recommended for location-specific situations to find out their potentiality and profitability.',
  'Conducting on-farm testing of the technologies developed by the Agricultural University and ICAR research institutes for their local suitability and identification of constraints.',
];

export const INSTITUTIONAL_TIMELINE: TimelineMilestone[] = [
  {
    period: '1973–1974',
    title: 'National Conceptual Origin of KVKs',
    description:
      'Following the Education Commission (1964–66) and Dr. Mohan Singh Mehta Committee (1973), ICAR established the first pilot KVK in 1974 at Pondicherry.',
  },
  {
    period: '01 May 1992',
    title: 'ICAR Sanction for KVK Anjora, Durg',
    description:
      'Indian Council of Agricultural Research, New Delhi sanctioned Krishi Vigyan Kendra, Anjora-Durg (C.G.) vide letter no. 3-2/E/KVK/Dt.01/05/1992.',
  },
  {
    period: 'October 1993',
    title: 'Full-Fledged Establishment under IGKV, Raipur',
    description:
      'Krishi Vigyan Kendra, Durg commenced full-fledged operations at Anjora under the administrative control of Indira Gandhi Krishi Vishwavidyalaya, Raipur.',
  },
  {
    period: '2003–2014',
    title: 'Expansion of Instructional & Demonstration Units',
    description:
      'Establishment of the Office Building (2003), Vermi-Compost Unit (2009), Conference Hall (2011), 1-Hectare Fish Farming & Water Pond Unit (2012), Agricultural Implements Unit (2013), and Mushroom Production Unit (2014).',
  },
  {
    period: '18 September 2014',
    title: 'Transfer to Chhattisgarh Kamdhenu Vishwavidyalaya (DSVCKV)',
    description:
      'Transferred under the administrative control of Chhattisgarh Kamdhenu Vishwavidyalaya (now Dau Shri Vasudev Chandrakar Kamdhenu Vishwavidyalaya) with all assets, liabilities, and setup following ICAR New Delhi and Government of Chhattisgarh approval.',
  },
];

export const ESTABLISHMENT_AIMS: string[] = [
  'To bring about improvement in productivity through transfer of economically viable and environmentally sound technologies on crop production, farm mechanization, horticulture, home science, and allied sectors.',
  'To improve the farm mechanization status of Durg district.',
  'To improve rural entrepreneurship in agriculture and allied aspects.',
  'To reduce drudgery experienced by farm women.',
  'To establish strong linkages with farmers and line departments for rapid development in agriculture.',
];

export const ESTABLISHMENT_OPPORTUNITIES: string[] = [
  'Well-established KVK with a vast working area across Durg district.',
  'Awareness and focused interventions in farming practices bring substantial productivity gains.',
  'Continuous training to staff yields strong field-level outcomes.',
  'Functioning as an implementing agency for convergence programmes accelerates farmer development.',
  'Rich natural resources can be utilized optimally to increase agricultural production.',
  'Soil and water conservation initiatives provide long-term resilience to the region.',
];

export const OTHER_ACTIVITIES: string[] = [
  'Formation of farmers’ commodity-based groups.',
  'Rendering need-based farm advisory services.',
  'Implementing State and Central Government-sponsored agriculture development programmes.',
  'Developing location-specific agricultural technologies.',
  'Conducting hands-on skill demonstrations.',
  'Dissemination of technologies through AIR, Doordarshan, website, newspapers, and Kisan Mobile Sandesh.',
  'Convergence implementation with National Horticulture Mission (NHM), ATMA, and RKVY.',
];

export const STAFF_DIRECTORY: StaffMember[] = [
  {
    name: 'Dr. Vikas Khune',
    designation: 'Senior Scientist & Head',
    category: 'Head',
    dateOfJoining: '14.12.2018',
    mobile: '9424281260',
    qualification: 'MVSc, Ph.D.',
    specialization: 'Livestock Production & Management',
    photo: '/official/images/Dr_VN_Khune.jpg',
  },
  {
    name: 'Dr. S.K. Thapak',
    designation: 'Scientist',
    category: 'Subject Matter Specialist',
    dateOfJoining: '06.09.2012',
    mobile: '9424257393',
    qualification: 'Ph.D.',
    specialization: 'Plant Pathology',
    photo: '/official/images/head.jpg',
  },
  {
    name: 'Shri U.K. Patel',
    designation: 'Scientist',
    category: 'Subject Matter Specialist',
    dateOfJoining: '06.09.2012',
    mobile: '9770613620',
    qualification: 'M.Sc. (Agri.)',
    specialization: 'Soil Science',
    photo: '/official/images/pateluk.jpg',
  },
  {
    name: 'Shri R.L. Sahu',
    designation: 'Scientist',
    category: 'Subject Matter Specialist',
    dateOfJoining: '07.09.2012',
    mobile: '8109647257',
    qualification: 'M.Sc. (Agri.)',
    specialization: 'Horticulture',
    photo: '/official/images/roshan.jpg',
  },
  {
    name: 'Dr. Rajkumar Gadpayle',
    designation: 'Scientist',
    category: 'Subject Matter Specialist',
    dateOfJoining: '03.08.2015',
    mobile: '9406078452',
    qualification: 'MVSc.',
    specialization: 'Livestock Production & Management (LPM)',
    photo: '/official/images/Rajkumar_Gadpayle.jpg',
  },
  {
    name: 'Dr. Nisha Sharma',
    designation: 'Scientist',
    category: 'Subject Matter Specialist',
    dateOfJoining: '15.11.2016',
    mobile: '9424135404',
    qualification: 'Ph.D.',
    specialization: 'Food & Nutrition',
    photo: '/official/images/scan0013.jpg',
  },
  {
    name: 'Smt. Soniya Khalkho',
    designation: 'Programme Assistant',
    category: 'Technical Staff',
    dateOfJoining: '12.09.2012',
    mobile: '7415529057',
    qualification: 'MCA',
    specialization: 'Computer',
    photo: '/official/images/Sonia.jpg',
  },
  {
    name: 'Shri V.K. Upadhyay',
    designation: 'Assistant Grade-II',
    category: 'Office & Supporting Staff',
    dateOfJoining: '11.10.2016',
    mobile: '9406240064',
    qualification: '—',
    specialization: 'Office Administration',
    photo: '/official/images/kvkbuilding1.jpg',
  },
  {
    name: 'Shri Govinda',
    designation: 'Driver',
    category: 'Office & Supporting Staff',
    dateOfJoining: '01.04.2013',
    mobile: '—',
    qualification: '11th',
    specialization: 'Field Transport & Support',
    photo: '/official/images/DSC02109.JPG',
  },
  {
    name: 'Shri Lalit Chauhan',
    designation: 'Peon',
    category: 'Office & Supporting Staff',
    dateOfJoining: '03.03.1997',
    mobile: '—',
    qualification: '7th',
    specialization: 'Office Support',
    photo: '/official/images/DSC02107.JPG',
  },
  {
    name: 'Shri B.L. Sen',
    designation: 'Maali',
    category: 'Office & Supporting Staff',
    dateOfJoining: '12.08.1997',
    mobile: '—',
    qualification: '—',
    specialization: 'Farm & Horticulture Maintenance',
    photo: '/official/images/100_2993.JPG',
  },
];

export const COLLABORATIONS: CollaborationAgency[] = [
  {
    name: 'Dau Shri Vasudev Chandrakar Kamdhenu Vishwavidyalaya (DSVCKV), Durg',
    websiteLabel: 'dsvckvdurg.ac.in / cgkv.ac.in',
    url: 'http://www.cgkv.ac.in/',
  },
  {
    name: 'Indira Gandhi Krishi Vishwavidyalaya (IGKV), Raipur',
    websiteLabel: 'www.igau.edu.in',
    url: 'http://www.igau.org/',
  },
  {
    name: 'Indian Council of Agricultural Research (ICAR), New Delhi',
    websiteLabel: 'www.icar.org.in',
    url: 'http://www.icar.org.in/',
  },
  {
    name: 'Zonal Project Directorate (ZPD), Zone VII / ICAR-ATARI, Jabalpur',
    websiteLabel: 'www.zpdzone7.org.in',
    url: 'http://www.zpd7icar.org.in/',
  },
  {
    name: 'National Bank for Agriculture and Rural Development (NABARD), Pune',
    websiteLabel: 'www.nabard.org',
    url: 'http://www.nabard.org/',
  },
  {
    name: 'Department of Agriculture, Government of Chhattisgarh',
    websiteLabel: 'www.cggov.in',
    url: 'http://www.cggov.in/',
  },
];

export const OFFICIAL_NOTICES: OfficialNotice[] = [
  {
    category: 'DSVCKV Official Circular · 2026',
    title:
      'Applications invited for various teaching posts in constituent colleges / centres / polytechnics of Dau Shri Vasudev Chandrakar Kamdhenu Vishwavidyalaya',
    url: 'http://kvkdurgcg.org/news/NEWS%202026/11417__20260213025513.pdf',
  },
  {
    category: 'Agricultural Advisory',
    title: 'National Advisory for Agricultural Workers (Official Circular)',
    url: 'http://kvkdurgcg.org/covid-19/national%20advisory/national_advisory.pdf',
  },
  {
    category: 'State Advisory',
    title: 'State Advisory for Agricultural Workers — Chhattisgarh',
    url: 'http://kvkdurgcg.org/covid-19/state%20advisory/State%20advisory.pdf',
  },
  {
    category: 'Kisan Mobile Advisory',
    title: 'Kisan Mobile Sandesh (KMA) Registration Application Format (Hindi PDF)',
    url: 'http://kvkdurgcg.org/kma/kmsform.pdf',
  },
];
