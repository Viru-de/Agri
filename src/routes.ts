export type PagePath =
  | '/'
  | '/about'
  | '/establishment'
  | '/staff'
  | '/district'
  | '/problems'
  | '/farm'
  | '/infrastructure'
  | '/oft'
  | '/fld'
  | '/training'
  | '/projects'
  | '/gallery'
  | '/videos'
  | '/downloads'
  | '/contact'
  | '/farmer-registration'
  | '/admin';

export interface RouteMeta {
  path: PagePath;
  label: string;
  title: string;
  description: string;
}

export const ROUTES: Record<PagePath, RouteMeta> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'Krishi Vigyan Kendra, Anjora — Durg (Chhattisgarh) | ICAR & CGKV',
    description:
      'Official portal of Krishi Vigyan Kendra (KVK), Anjora, Durg, Chhattisgarh: On-Farm Testing, Frontline Demonstrations, Farmer Training, and Instructional Farm.',
  },
  '/about': {
    path: '/about',
    label: 'About KVK & Mandate',
    title: 'About KVK & Mandates | Krishi Vigyan Kendra, Anjora, Durg',
    description:
      'Mandates, core activities, operational objectives, and university governance of Krishi Vigyan Kendra, Anjora, Durg.',
  },
  '/establishment': {
    path: '/establishment',
    label: 'Establishment & History',
    title: 'Establishment & Institutional History | KVK Anjora, Durg',
    description:
      'Institutional history from the 1964–66 Education Commission and 1993 establishment under IGKV to transfer under CGKV in 2014.',
  },
  '/staff': {
    path: '/staff',
    label: 'Scientists & Staff',
    title: 'Scientists & Staff Directory | KVK Anjora, Durg',
    description:
      'Head of KVK, Subject Matter Specialists, Technical Staff, and Office Support Personnel at Krishi Vigyan Kendra, Anjora, Durg.',
  },
  '/district': {
    path: '/district',
    label: 'District Agricultural Scenario',
    title: 'Durg District Agricultural Scenario & Overview | KVK Anjora',
    description:
      'Agro-climatic classification, rainfall patterns, soil types, land use statistics, rivers, and 77.18% village outreach of Durg district.',
  },
  '/problems': {
    path: '/problems',
    label: 'Identified Problems & Thrust Areas',
    title: 'Identified Agricultural Problems & Thrust Areas | KVK Anjora, Durg',
    description:
      'Field-identified production constraints, approved thrust areas, and Scientific Advisory Committee (SAC) recommendations.',
  },
  '/farm': {
    path: '/farm',
    label: 'Instructional Farm',
    title: 'Instructional Farm (20.00 Ha) | KVK Anjora, Durg',
    description:
      'Land utilization, Vertisol soil profile, and crop demonstration units across the 20.00-hectare Instructional Farm at Anjora.',
  },
  '/infrastructure': {
    path: '/infrastructure',
    label: 'Infrastructure & Implements',
    title: 'Infrastructure & Farm Implements | KVK Anjora, Durg',
    description:
      'Office building, demonstration units, ponds, mushroom and vermi-compost units, and agricultural implements inventory.',
  },
  '/oft': {
    path: '/oft',
    label: 'On-Farm Testing (OFT)',
    title: 'On-Farm Testing (OFT) Research Trials | KVK Anjora, Durg',
    description:
      'Complete verified records of On-Farm Testing trials (2012–13 to 2018–19) with yield, net return, and B:C ratio comparisons.',
  },
  '/fld': {
    path: '/fld',
    label: 'Frontline Demonstrations (FLD)',
    title: 'Frontline Demonstrations (FLD) | KVK Anjora, Durg',
    description:
      'Crop production and protection Frontline Demonstrations conducted across Durg district farmers’ fields (2011–12 to 2018–19).',
  },
  '/training': {
    path: '/training',
    label: 'Training, Extension & KMA',
    title: 'Farmer Training, Extension & Kisan Mobile Advisory | KVK Durg',
    description:
      'Training programmes for farmers, farmwomen, rural youth, extension outreach, visitor footfall, and Kisan Mobile Advisory services.',
  },
  '/projects': {
    path: '/projects',
    label: 'Projects & Collaborations',
    title: 'Agricultural Projects & Collaborations | KVK Anjora, Durg',
    description:
      'Collaborating institutions (ICAR, CGKV, IGKV, NABARD, Govt. of Chhattisgarh) and convergence schemes including ATMA, RKVY, and NHM.',
  },
  '/gallery': {
    path: '/gallery',
    label: 'Photo Galleries',
    title: 'Photo & Activity Galleries | KVK Anjora, Durg',
    description:
      'Official photographs from 2025–26 field days, On-Farm Testing, Frontline Demonstrations, farmer trainings, and dignitary visits.',
  },
  '/videos': {
    path: '/videos',
    label: 'Instructional Videos',
    title: 'Instructional Agricultural Videos | KVK Anjora, Durg',
    description:
      'Promising technology videos from KVK Anjora covering Mushroom Production Technique and Organic Pesticide Preparation.',
  },
  '/downloads': {
    path: '/downloads',
    label: 'Publications & Downloads',
    title: 'Publications, Reports & Downloads | KVK Anjora, Durg',
    description:
      'Official Action Plans, Annual Progress Reports, Kisan Mitan newsletters, Technical Bulletins, Year Planners, and advisories.',
  },
  '/contact': {
    path: '/contact',
    label: 'Contact & Location',
    title: 'Contact & Location | Krishi Vigyan Kendra, Anjora, Durg',
    description:
      'Official address, telephone numbers, email contacts, and location map for Krishi Vigyan Kendra, Anjora, Durg (C.G.) 491001.',
  },
  '/farmer-registration': {
    path: '/farmer-registration',
    label: 'Farmer Registration',
    title: 'Farmer Registration Portal | Krishi Vigyan Kendra, Anjora, Durg',
    description:
      'Register to connect with KVK Durg for agricultural training, demonstrations, research-based farming information, and farmer-oriented activities.',
  },
  '/admin': {
    path: '/admin',
    label: 'KVK Staff Administration',
    title: 'Administration Dashboard | Krishi Vigyan Kendra, Anjora, Durg',
    description: 'Restricted administrative console for authorized KVK Durg staff.',
  },
};

export function normalizePath(pathname: string): PagePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean in ROUTES) return clean as PagePath;
  return '/';
}
