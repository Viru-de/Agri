export interface RiverInfo {
  name: string;
  detail: string;
}

export interface DistrictMapItem {
  title: string;
  src: string;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface IdentifiedProblem {
  problem: string;
  method: string;
  location: string;
}

export interface SacMeeting {
  sno: number;
  date: string;
  membersAttended: number;
  recommendations: string[];
}

export const DISTRICT_PROFILE = {
  intro:
    'Durg district is one of the densely populated districts of Chhattisgarh state and is situated in the southern part of the rich Chhattisgarh Plain agro-climatic zone. The total geographical area of Durg district is 2,238.36 sq. km, lying between 20°54′ and 21°32′ North latitude and 81°10′ and 81°36′ East longitude at an elevation of 317 metres above mean sea level.',
  demographics:
    'As per Census 2011 (provisional), the total population of the district is 17,21,726, comprising 6,17,184 rural residents and 11,04,542 urban residents. The district is bounded by Bemetara district in the north, Rajnandgaon district in the west, Balod district in the south, and Raipur district in the east. It sits along the Howrah–Mumbai main rail line and National Highway No. 6.',
  agroClimaticContext:
    'On the basis of climate and topography, Chhattisgarh is divided into three agro-climatic zones: Bastar Plateau, Northern Hilly Region, and Plains of Chhattisgarh. Durg falls under the Plains of Chhattisgarh, with a general slope toward the north-east.',
  rivers: [
    {
      name: 'Shivnath (Sheonath) River',
      detail:
        'Main river of Durg district and a major tributary of the Mahanadi. It originates at an elevation of 625 m from Panabaras in south-western Rajnandgaon, measures roughly 345 km in length, flows along the western/eastern edge of Durg city, passes through Khujji, Rajnandgaon, Durg, Dhamdha, and Nandghat, and joins the Mahanadi near Shivari Narayan in Bilaspur district.',
    },
    {
      name: 'Kharun River',
      detail:
        'Flows through the eastern part of the district starting from Petechua in Balod district, moving northwards to join the Shivnath River at Somnath. Measuring roughly 120 km, the Kharun forms the natural boundary between Raipur and Durg districts.',
    },
  ] as RiverInfo[],
  minerals:
    'Durg district possesses rich, high-quality limestone deposits. Limestone quarrying operates at Nandini, Semariya, Khundani, Pithaura, Sahgaon, Deurjhaal, Ahiwara, Achcholi, Matragota, Ghotwani, and Medesara, supporting cement production (ACC) and steel manufacturing (Bhilai Steel Plant).',
  climate:
    'The climate is tropical, with rising summer temperatures from March to May (May being the hottest month). Annual average rainfall is approximately 1,052 mm (1,199 mm in District at a Glance records), concentrated during the June–September monsoon with July recording the highest rainfall.',
  maps: [
    {
      title: 'KVK Location in Durg District — Anjora',
      src: '/official/images/kvkmap.png',
    },
    {
      title: 'Durg District Administrative Map',
      src: '/official/images/durg-district-map.jpg',
    },
    {
      title: 'Durg District Reference Map',
      src: '/official/images/durg1.jpg',
    },
    {
      title: 'Chhattisgarh Agro-Climatic Context Map',
      src: '/official/images/chhattisgarh-map.jpg',
    },
  ] as DistrictMapItem[],
};

export const DISTRICT_AT_A_GLANCE: StatItem[] = [
  { label: 'Location Coordinates', value: '80°46′–81°58′ E · 20°02′–22°23′ N' },
  { label: 'Geographical Area', value: '2,31,999 ha' },
  { label: 'Net Sown Area', value: '1,92,214 ha' },
  { label: 'Double Cropped Area', value: '45,365 ha' },
  { label: 'Total Irrigated Area', value: '1,05,488 ha' },
  { label: 'Area of Major Kharif Crops', value: '1,41,062 ha' },
  { label: 'Area of Major Rabi Crops', value: '51,152 ha' },
  { label: 'Cropping Intensity', value: '131%' },
  { label: 'Agro-Climatic Zone', value: 'Chhattisgarh Plain Zone' },
  { label: 'Average Annual Rainfall', value: '1,199 mm' },
  { label: 'Total Population', value: '15,03,146' },
  { label: 'Rural Population', value: '6,17,184' },
  { label: 'Number of Blocks', value: '03' },
  { label: 'Number of Villages', value: '447' },
  { label: 'Number of Village Panchayats', value: '268' },
  { label: 'Farm Families', value: '1,25,232' },
];

export const AGRO_SCENARIO = {
  classification: [
    {
      parameter: 'Agro-Ecological Sub Region (ICAR)',
      value:
        'Moderately to Gently Sloping Chhattisgarh Mahanadi Basin, Hot Moist/Dry Subhumid Transitional ESR with Deep Loamy to Clayey Red and Yellow Soils (11.0)',
    },
    {
      parameter: 'Agro-Climatic Zone (Planning Commission)',
      value: 'Eastern Plateau and Hills Region (Zone VII)',
    },
    {
      parameter: 'Agro-Climatic Zone (NARP)',
      value: 'Plains of Chhattisgarh',
    },
    {
      parameter: 'Districts under NARP Zone (>50% area)',
      value:
        'Raipur, Bilaspur, Korba, Raigarh, Janjgir-Champa, Kabirdham, Rajnandgaon, Durg, Dhamtari, Mahasamund, Kanker (11 districts)',
    },
    {
      parameter: 'District Headquarter Coordinates',
      value: '21°13′ N Latitude · 81°17′ E Longitude · 289 m Altitude',
    },
    {
      parameter: 'Concerned ZRS / ZARS',
      value: 'ZARS, Raipur (Est. 1957)',
    },
    {
      parameter: 'KVK in District',
      value: 'Krishi Vigyan Kendra, Anjora, Durg (C.G.) (Est. 1993)',
    },
    {
      parameter: 'Nearest Agromet Field Unit (AMFU)',
      value: 'Department of Agrometeorology, College of Agriculture, IGKV, Raipur (C.G.) (Est. 1975)',
    },
  ],
  rainfall: [
    {
      season: 'SW Monsoon (June–September)',
      normalMm: '923',
      onset: '3rd week of June',
      cessation: '4th week of September',
    },
    {
      season: 'NE Monsoon (October–December)',
      normalMm: '66',
      onset: '—',
      cessation: '—',
    },
    {
      season: 'Winter (January–February)',
      normalMm: '9',
      onset: '—',
      cessation: '—',
    },
    {
      season: 'Summer (March–May)',
      normalMm: '29',
      onset: '—',
      cessation: '—',
    },
    {
      season: 'Annual Total',
      normalMm: '1,027',
      onset: '—',
      cessation: '—',
    },
  ],
  landUseSource: 'Source: Agricultural Statistics, 2009, Commissioner of Land Records, Raipur, Govt. of Chhattisgarh',
  landUse: [
    { category: 'Geographical area', areaThousandHa: '870.1' },
    { category: 'Cultivable area', areaThousandHa: '548.3' },
    { category: 'Forest area', areaThousandHa: '99.6' },
    { category: 'Land under non-agricultural use', areaThousandHa: '90.7' },
    { category: 'Permanent pastures', areaThousandHa: '61.4' },
    { category: 'Cultivable wasteland', areaThousandHa: '—' },
    { category: 'Land under misc. tree crops and groves', areaThousandHa: '0.2' },
    { category: 'Barren and uncultivable land', areaThousandHa: '38.8' },
    { category: 'Current fallows', areaThousandHa: '14.7' },
    { category: 'Other fallows', areaThousandHa: '18.9' },
  ],
  soilsSource: 'Source: Directorate of Agriculture, 2009, Govt. of Chhattisgarh',
  soils: [
    { type: 'Entisol (Bhata — gravelly)', areaThousandHa: '81.1', percent: '15%' },
    { type: 'Inceptisol (Matasi — sandy loam)', areaThousandHa: '114.8', percent: '21%' },
    { type: 'Alfisol (Dorsa — clay loam)', areaThousandHa: '95.7', percent: '17%' },
    { type: 'Vertisol (Kanhar — clayey)', areaThousandHa: '157.5', percent: '29%' },
    { type: 'Bharri', areaThousandHa: '92.5', percent: '17%' },
  ],
};

export const OUTREACH_COVERAGE = {
  chartImage: '/official/images/outreach.jpg',
  rows: [
    {
      period: 'Since inception to 2012',
      blocks: 12,
      totalVillages: 447,
      coveredVillages: 254,
      percentage: '57%',
    },
    {
      period: 'Through Krishak Sangwari',
      blocks: 12,
      totalVillages: 447,
      coveredVillages: 345,
      percentage: '77.18%',
    },
  ],
};

export const THRUST_AREAS: string[] = [
  'Integrated Crop Management',
  'Productivity Enhancement',
  'Crop Diversification',
  'Integrated Nutrient Management',
  'Integrated Weed Management',
  'Integrated Pest Management',
  'Women Empowerment',
  'Nursery Management',
  'Soil and Water Conservation',
  'Improved Implements',
  'Nursery Management in Vegetables',
  'Utilization of Animal Draught Power',
  'Advanced Method of Irrigation',
  'Value Addition',
];

export const IDENTIFIED_PROBLEMS: IdentifiedProblem[] = [
  {
    problem: 'Heavy flood situation in Kharif and water stagnation in field leading to crop damage',
    method: 'Field visit, discussion & meeting',
    location: 'Village Borai & Thanod (Durg)',
  },
  {
    problem: 'No use of Sulphur fertilizer',
    method: 'Field visit, discussion & meeting',
    location: 'Village Barhapur (Dhamdha)',
  },
  {
    problem: 'Low productivity of local chickpea variety used by farmers',
    method: 'Field visit, discussion & meeting',
    location: 'Village Borai (Durg)',
  },
  {
    problem: 'Farmers not using improved varieties of wheat',
    method: 'Field visit, discussion & meeting',
    location: 'Village Borai & Thanod (Durg); Village Cheecha (Dhamdha)',
  },
  {
    problem: 'Poor germination, low yield & severe attack of Yellow Vein Mosaic Virus (YVMV)',
    method: 'Field visit, discussion & meeting',
    location: 'Village Mahamara (Durg); Village Cheecha (Dhamdha)',
  },
  {
    problem: 'No effective land utilization (cultivating only one crop in a season)',
    method: 'Field visit, discussion & meeting',
    location: 'Village Cheecha (Dhamdha)',
  },
  {
    problem: 'Low yield due to wilt complex',
    method: 'Field visit, discussion & meeting',
    location: 'Village Purai (Durg); Village Cheecha (Dhamdha)',
  },
  {
    problem: 'Serious fruit borer infestation in solanaceous crops in drought-prone areas',
    method: 'Field visit, discussion & meeting',
    location: 'Village Purai (Durg); Village Cheecha (Dhamdha)',
  },
  {
    problem: 'Imbalanced use of fertilizers',
    method: 'Field visit, discussion & meeting',
    location: 'Village Medesara (Dhamdha)',
  },
  {
    problem: 'Low yield due to nutritional disorders',
    method: 'Field visit, discussion & meeting',
    location: 'Village Medesara (Dhamdha)',
  },
  {
    problem: 'Heavy loss of crop due to sheath blight disease in paddy',
    method: 'Field visit, discussion & meeting',
    location: 'Village Mahamara (Durg)',
  },
  {
    problem: 'Heavy plant mortality in chickpea due to collar rot when grown after rice in irrigated conditions',
    method: 'Field visit, discussion & meeting',
    location: 'Village Mahamara (Durg)',
  },
  {
    problem: 'Minimization of wastage of fruits through value addition',
    method: 'Field visit, discussion & meeting',
    location: 'Village Kapasda (Dhamdha)',
  },
  {
    problem: 'Vitamin A deficiency in 5–7 years age group children',
    method: 'Field visit, discussion & meeting',
    location: 'Village Kapasda (Dhamdha)',
  },
];

export const SAC_MEETINGS: SacMeeting[] = [
  {
    sno: 1,
    date: '19/04/2013',
    membersAttended: 25,
    recommendations: ['OFT to be selected on the basis of major existing problems of the area.'],
  },
  {
    sno: 2,
    date: '19/06/2014',
    membersAttended: 50,
    recommendations: [
      'OFT to be selected on the basis of problems identified through the existing cropping system.',
      'Field day to be conducted on the basis of number of FLDs.',
    ],
  },
  {
    sno: 3,
    date: '19/09/2015',
    membersAttended: 18,
    recommendations: [
      'OFT to be selected on the basis of problems identified through the existing cropping system.',
      'Field day to be conducted on the basis of number of FLDs.',
      "Scientists' visits to farmers' fields should be increased.",
      'Oilseed crop production should be carried out on the KVK farm.',
    ],
  },
  {
    sno: 4,
    date: '26.08.2016',
    membersAttended: 17,
    recommendations: ['Promotion of pulse crops and organic farming.'],
  },
  {
    sno: 5,
    date: '03.06.2017',
    membersAttended: 15,
    recommendations: ['Promotion of horticulture crops with organic farming for vegetables.'],
  },
  {
    sno: 6,
    date: '24.08.2018',
    membersAttended: 15,
    recommendations: ['Promotion of horticulture crops with organic farming for vegetables.'],
  },
];
