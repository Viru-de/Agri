export interface GalleryPhoto {
  src: string;
  caption: string;
  category:
    | '2025-26 Highlights'
    | 'OFT Field Trials'
    | 'FLD & CFLD'
    | 'Training & Farmers'
    | 'Visitors & Dignitaries'
    | 'Farm & Campus';
  cropBanner?: boolean;
}

export interface TrainingRow {
  category: string;
  courses: string | number;
  days: string | number;
  maleSc: string | number;
  maleSt: string | number;
  maleOth: string | number;
  femaleSc: string | number;
  femaleSt: string | number;
  femaleOth: string | number;
  total: string | number;
}

export interface TrainingYearGroup {
  year: string;
  rows: TrainingRow[];
}

export interface TrainingThemeGroup {
  year: string;
  themes: {
    discipline: string;
    courses: string;
    participants: string;
  }[];
}

export interface ExtensionRow {
  sno: number;
  activity: string;
  achievement: string;
  beneficiaries: string;
}

export interface ExtensionYearGroup {
  year: string;
  rows: ExtensionRow[];
}

export interface KmaYearRow {
  year: string;
  messages: number;
  farmers: string;
}

export interface KmaBlockRow {
  sno: number;
  block: string;
  farmers: number;
}

export interface FootfallRow {
  sno: number;
  month: string;
  farmers: number;
  officials: number;
  vips: number;
  total: number;
}

export interface OfficialVideo {
  youtubeId: string;
  title: string;
  description: string;
  embedUrl: string;
}

export interface DownloadResource {
  category:
    | 'Advisories & Forms'
    | 'Action Plans'
    | 'Annual Progress Reports'
    | 'Kisan Mitan Newsletters'
    | 'Technical Bulletins & Books'
    | 'Year Planners'
    | 'Monthly Progress Reports';
  title: string;
  year?: string;
  format: string;
  url: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  // 2025-26 & Recent Official Highlights (verified in public/official/images/)
  {
    src: '/official/images/2025-26/Slides/Picture8.jpg',
    caption: 'KVK Anjora scientist and farmers inspecting mulched vegetable demonstration field (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2025-26/Picture2.jpg',
    caption: 'Krishi Vigyan Kendra, Anjora — Main Institutional Building (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2025-26/Picture1.jpg',
    caption: 'KVK Anjora Official Institutional Programme & Campus Gathering (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2025-26/Slides/Picture1.jpg',
    caption: 'KVK Anjora Field Extension & Farmer Outreach Session (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2025-26/Slides/Picture2.jpg',
    caption: 'Farmer Advisory and Agricultural Demonstration Programme (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2025-26/Slides/Picture3.jpg',
    caption: 'Field Evaluation with Farmers in Durg District (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2025-26/Slides/Picture4.jpg',
    caption: 'Scientist–Farmer Technical Workshop at KVK Anjora (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2025-26/Slides/Picture5.jpg',
    caption: 'Demonstration and Crop Observation in Durg District (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2025-26/Slides/Picture6.jpg',
    caption: 'Rural Agricultural Capacity Building Session (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2025-26/Slides/Picture7.jpg',
    caption: 'On-Campus Farmer Training and Field Guidance (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2025-26/Slides/Picture9.jpg',
    caption: 'Horticultural & Crop Technology Demonstration Field Visit (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2025-26/Slides/Picture10.jpg',
    caption: 'Agricultural Exhibition & Seed/Technology Awareness Stall (2025–26)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2023/Picture1.jpg',
    caption: 'KVK Anjora Official Extension Programme (2023)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/2023/Picture2.jpg',
    caption: 'Farmer Training & Field Demonstration Session (2023)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/22-23/Picture1.jpg',
    caption: 'District Agricultural Awareness Programme (2022–23)',
    category: '2025-26 Highlights',
    cropBanner: true,
  },
  {
    src: '/official/images/20-21/DSC07058.JPG',
    caption: 'KVK Durg Field Activity & Farmer Interaction (2020–21)',
    category: '2025-26 Highlights',
  },
  // OFT Field Trials
  {
    src: '/official/data7/images/assessment_of_integrated_disease_management_in_paddy.jpg',
    caption: 'Assessment of Integrated Disease Management in Paddy',
    category: 'OFT Field Trials',
  },
  {
    src: '/official/data7/images/assessment_of_hitech_vegetable_cultivation_techniques_of_capsicum_in_durg_district.jpg',
    caption: 'Assessment of Hi-tech vegetable cultivation techniques of capsicum in Durg district',
    category: 'OFT Field Trials',
  },
  {
    src: '/official/data7/images/assessment_of_high_yielding_variety_of__onion_under_wheat_onion_cropping_system.jpg',
    caption: 'Assessment of high yielding variety of onion under wheat-onion cropping system',
    category: 'OFT Field Trials',
  },
  {
    src: '/official/data7/images/assessment_of_inm_module_for_soybean.jpg',
    caption: 'Assessment of INM module for soybean',
    category: 'OFT Field Trials',
  },
  {
    src: '/official/data7/images/assessment___application_of_micronutrient_in_cole_crops_to_increase_yield_and_reduce_physiological_disorders.jpg',
    caption: 'Assessment of micronutrient application in cole crops to increase yield and reduce physiological disorders',
    category: 'OFT Field Trials',
  },
  {
    src: '/official/data7/images/assessment_of_ipm_tools_for_management_of_collar_rot__in_chickpea_.jpg',
    caption: 'Assessment of IPM tools for management of collar rot in chickpea',
    category: 'OFT Field Trials',
  },
  {
    src: '/official/data7/images/pigeon_pea_crop_under_drip_irrigation.jpg',
    caption: 'Pigeon pea crop under drip irrigation (OFT)',
    category: 'OFT Field Trials',
  },
  {
    src: '/official/data7/images/oft_on_sole_maize_crop.png',
    caption: 'OFT on sole maize crop',
    category: 'OFT Field Trials',
  },
  {
    src: '/official/data7/images/effect_of_azolla_feeding_on_kadaknath_breed_of_chicken.jpg',
    caption: 'Effect of Azolla feeding on Kadaknath breed of chicken',
    category: 'OFT Field Trials',
  },
  {
    src: '/official/data7/images/efficacy_of_different_acaricidel_drugs_for_control_of_ectoparasite.jpg',
    caption: 'Efficacy of different acaricidal drugs for control of ectoparasites',
    category: 'OFT Field Trials',
  },
  // FLD & CFLD
  {
    src: '/official/data8/images/cfld_on_chick_pea_at_village_khapri.jpg',
    caption: 'CFLD on chickpea at village Khapri',
    category: 'FLD & CFLD',
  },
  {
    src: '/official/data8/images/cfld_on_chick_pea_at_village_barhapur.jpg',
    caption: 'CFLD on chickpea at village Barhapur',
    category: 'FLD & CFLD',
  },
  {
    src: '/official/data8/images/cfld_on_kharif_pigeon_pea_under_ridge__farrow.jpg',
    caption: 'CFLD on Kharif pigeon pea under ridge and furrow',
    category: 'FLD & CFLD',
  },
  {
    src: '/official/data8/images/cfld_on_rabi_pigeon_pea_under_ridge__farrow.jpg',
    caption: 'CFLD on Rabi pigeon pea under ridge and furrow',
    category: 'FLD & CFLD',
  },
  {
    src: '/official/data8/images/cfld_on_mustard_at_village_chanjori.jpg',
    caption: 'CFLD on mustard at village Chanjori',
    category: 'FLD & CFLD',
  },
  {
    src: '/official/data8/images/cfld_on_mustard_at_village_thanod.jpg',
    caption: 'CFLD on mustard at village Thanod',
    category: 'FLD & CFLD',
  },
  {
    src: '/official/data8/images/cfld_on_safflower_at_village_nagpura.jpg',
    caption: 'CFLD on safflower at village Nagpura',
    category: 'FLD & CFLD',
  },
  {
    src: '/official/data8/images/cfld_on_soybean_at_village_agar.jpg',
    caption: 'CFLD on soybean at village Agar',
    category: 'FLD & CFLD',
  },
  {
    src: '/official/data8/images/demonstration_of_bioagent_for_control_of_sheath_blight_disease_in_paddy.jpg',
    caption: 'Demonstration of bio-agent for control of sheath blight disease in paddy',
    category: 'FLD & CFLD',
  },
  {
    src: '/official/data8/images/demonstration_of_fungicide_against_late_blight_of_tomato.jpg',
    caption: 'Demonstration of fungicide against late blight of tomato',
    category: 'FLD & CFLD',
  },
  {
    src: '/official/data8/images/demonstration_of_yellow_sticky_trap_for_management_of_yvmv_in_lady_finger.jpg',
    caption: 'Demonstration of yellow sticky trap for management of YVMV in lady finger',
    category: 'FLD & CFLD',
  },
  {
    src: '/official/data8/images/preparation_of_nutritious_chhattisgarhi_recipe.jpg',
    caption: 'Preparation of nutritious Chhattisgarhi recipe (Home Science Demonstration)',
    category: 'FLD & CFLD',
  },
  // Training & Farmers
  {
    src: '/official/data6/images/picture_083.jpg',
    caption: 'On-campus farmer training programme in Rabi season',
    category: 'Training & Farmers',
  },
  {
    src: '/official/data6/images/picture_117.jpg',
    caption: 'Off-campus farmer training programme in Kharif season',
    category: 'Training & Farmers',
  },
  {
    src: '/official/data6/images/picture_128.jpg',
    caption: 'Village-level farmer interaction and technical training',
    category: 'Training & Farmers',
  },
  {
    src: '/official/data6/images/picture_131.jpg',
    caption: 'Farm women training on oyster mushroom production',
    category: 'Training & Farmers',
  },
  {
    src: '/official/data6/images/20150315_021618.jpg',
    caption: 'Farmers training session at KVK Anjora',
    category: 'Training & Farmers',
  },
  {
    src: '/official/images/training13-14/ist/100_2997.JPG',
    caption: 'In-Service Extension Personnel Training Programme',
    category: 'Training & Farmers',
  },
  {
    src: '/official/images/training13-14/kst/100_2349.JPG',
    caption: 'Kisan Sangwari Training Programme at KVK Anjora',
    category: 'Training & Farmers',
  },
  {
    src: '/official/images/training13-14/RAWE/100_2759.JPG',
    caption: "Rural Youth & RAWE Students' Field Training",
    category: 'Training & Farmers',
  },
  {
    src: '/official/images/training13-14/sponsered/DSC01267.JPG',
    caption: 'Sponsored Training Programme (National Fertilizers Limited)',
    category: 'Training & Farmers',
  },
  {
    src: '/official/innovative_farmer/Untitled1.jpg',
    caption: 'Progressive & Innovative Farmer Documentation',
    category: 'Training & Farmers',
  },
  // Visitors & Dignitaries
  {
    src: '/official/data1/images/20150115_113610.jpg',
    caption: "Hon'ble Vice Chancellor CGKV visiting the KVK Mushroom Production Unit",
    category: 'Visitors & Dignitaries',
  },
  {
    src: '/official/data1/images/20150114_123127.jpg',
    caption: 'Joint Director Extension, JNKVV Jabalpur visiting KVK Instructional Farm',
    category: 'Visitors & Dignitaries',
  },
  {
    src: '/official/data1/images/20150312_012815.jpg',
    caption: 'Zonal Project Director (ZPD), ICAR Zone VII Jabalpur official visit',
    category: 'Visitors & Dignitaries',
  },
  {
    src: '/official/data1/images/100_4898.jpg',
    caption: 'Project Coordinator, ATMA Durg interacting at KVK Anjora',
    category: 'Visitors & Dignitaries',
  },
  {
    src: '/official/data1/images/dsc07238.jpg',
    caption: 'Chief Agronomist, ICL Israel visiting KVK Anjora demonstration plots',
    category: 'Visitors & Dignitaries',
  },
  {
    src: '/official/data1/images/dsc07676.jpg',
    caption: 'Principal Scientist, IARI New Delhi visiting KVK Anjora',
    category: 'Visitors & Dignitaries',
  },
  {
    src: '/official/data1/images/dscn2325.jpg',
    caption: 'Deputy Director Agriculture (DDA) Durg visiting Mushroom Production Unit',
    category: 'Visitors & Dignitaries',
  },
  {
    src: '/official/data1/images/dscn2327.jpg',
    caption: 'DDA Durg and agricultural officials inspecting KVK units',
    category: 'Visitors & Dignitaries',
  },
  // Farm & Campus
  {
    src: '/official/data3/images/dscn0070.jpg',
    caption: 'Sponge Gourd demonstration block at KVK Anjora Instructional Farm',
    category: 'Farm & Campus',
  },
  {
    src: '/official/data3/images/dscn0073.jpg',
    caption: 'Experimental plots at KVK Anjora Instructional Farm',
    category: 'Farm & Campus',
  },
  {
    src: '/official/data2/images/dsc00002.jpg',
    caption: 'KVK Anjora Office & Training Building',
    category: 'Farm & Campus',
  },
  {
    src: '/official/data2/images/dscn2658.jpg',
    caption: '1-Hectare Fish Farming & Water Conservation Pond Unit',
    category: 'Farm & Campus',
  },
  {
    src: '/official/data2/images/dscn2335.jpg',
    caption: 'Vermi-Compost & Oyster Mushroom Units at Anjora',
    category: 'Farm & Campus',
  },
];

export const TRAINING_YEARS: TrainingYearGroup[] = [
  {
    year: '2018-19',
    rows: [
      { category: 'Farmers and Farm Women', courses: 37, days: 37, maleSc: 93, maleSt: 60, maleOth: 629, femaleSc: 51, femaleSt: 58, femaleOth: 317, total: 1208 },
      { category: 'Rural Youths', courses: 7, days: 7, maleSc: 11, maleSt: 2, maleOth: 70, femaleSc: 7, femaleSt: 2, femaleOth: 47, total: 139 },
      { category: 'In-Service Personnel', courses: 5, days: 5, maleSc: 17, maleSt: 7, maleOth: 38, femaleSc: 20, femaleSt: 8, femaleOth: 49, total: 139 },
      { category: 'Vocational Training', courses: 4, days: 20, maleSc: 2, maleSt: 2, maleOth: 43, femaleSc: 8, femaleSt: 6, femaleOth: 60, total: 121 },
      { category: 'Sponsored / Collaborative', courses: 3, days: 3, maleSc: 23, maleSt: 4, maleOth: 4, femaleSc: 45, femaleSt: 2, femaleOth: 3, total: 81 },
      { category: 'Grand Total', courses: 56, days: 72, maleSc: 146, maleSt: 75, maleOth: 784, femaleSc: 131, femaleSt: 76, femaleOth: 476, total: 1688 },
    ],
  },
  {
    year: '2017-18',
    rows: [
      { category: 'Farmers and Farm Women', courses: 44, days: 48, maleSc: 91, maleSt: 73, maleOth: 762, femaleSc: 52, femaleSt: 64, femaleOth: 295, total: 1337 },
      { category: 'Rural Youths', courses: 4, days: 6, maleSc: 8, maleSt: 9, maleOth: 113, femaleSc: 5, femaleSt: 3, femaleOth: 51, total: 189 },
      { category: 'In-Service Personnel', courses: 4, days: 4, maleSc: 10, maleSt: 4, maleOth: 32, femaleSc: 8, femaleSt: 4, femaleOth: 55, total: 113 },
      { category: 'Vocational Training', courses: 6, days: 32, maleSc: 16, maleSt: 16, maleOth: 70, femaleSc: 12, femaleSt: 14, femaleOth: 51, total: 179 },
      { category: 'Sponsored / Collaborative', courses: 2, days: 2, maleSc: '—', maleSt: 2, maleOth: 17, femaleSc: '—', femaleSt: '—', femaleOth: 30, total: 49 },
      { category: 'Grand Total', courses: 60, days: 92, maleSc: 125, maleSt: 104, maleOth: 994, femaleSc: 77, femaleSt: 85, femaleOth: 482, total: 1867 },
    ],
  },
  {
    year: '2016-17',
    rows: [
      { category: 'Farmers and Farm Women', courses: 36, days: 43, maleSc: 70, maleSt: 95, maleOth: 444, femaleSc: 52, femaleSt: 59, femaleOth: 243, total: 963 },
      { category: 'Rural Youths', courses: 11, days: 14, maleSc: 10, maleSt: 17, maleOth: 181, femaleSc: 7, femaleSt: 10, femaleOth: 29, total: 254 },
      { category: 'In-Service Personnel', courses: 7, days: 8, maleSc: 14, maleSt: 13, maleOth: 98, femaleSc: 9, femaleSt: 9, femaleOth: 28, total: 171 },
      { category: 'Vocational Training', courses: 4, days: 24, maleSc: 5, maleSt: 6, maleOth: 36, femaleSc: 13, femaleSt: 2, femaleOth: 69, total: 131 },
      { category: 'Sponsored / Collaborative', courses: 9, days: 9, maleSc: 5, maleSt: 7, maleOth: 73, femaleSc: 5, femaleSt: 6, femaleOth: 24, total: 120 },
      { category: 'Grand Total', courses: 67, days: 98, maleSc: 104, maleSt: 138, maleOth: 832, femaleSc: 86, femaleSt: 86, femaleOth: 393, total: 1639 },
    ],
  },
  {
    year: '2015-16',
    rows: [
      { category: 'Farmers and Farm Women', courses: 51, days: 51, maleSc: 111, maleSt: 137, maleOth: 657, femaleSc: 28, femaleSt: 59, femaleOth: 71, total: 1058 },
      { category: 'Rural Youths', courses: 6, days: 6, maleSc: 14, maleSt: 15, maleOth: 111, femaleSc: 6, femaleSt: 7, femaleOth: 20, total: 173 },
      { category: 'In-Service Personnel', courses: 6, days: 6, maleSc: 14, maleSt: 6, maleOth: 101, femaleSc: 2, femaleSt: 4, femaleOth: 13, total: 140 },
      { category: 'Sponsored / Collaborative', courses: 5, days: 6, maleSc: 6, maleSt: 5, maleOth: 37, femaleSc: 26, femaleSt: 31, femaleOth: 59, total: 164 },
      { category: 'Grand Total', courses: 68, days: 69, maleSc: 145, maleSt: 163, maleOth: 906, femaleSc: 57, femaleSt: 101, femaleOth: 163, total: 1535 },
    ],
  },
  {
    year: '2014-15',
    rows: [
      { category: 'Farmers and Farm Women', courses: 51, days: 51, maleSc: 118, maleSt: 131, maleOth: 655, femaleSc: 28, femaleSt: 59, femaleOth: 84, total: 1075 },
      { category: 'Rural Youths', courses: 6, days: 6, maleSc: 18, maleSt: 16, maleOth: 104, femaleSc: 9, femaleSt: 7, femaleOth: 28, total: 182 },
      { category: 'In-Service Personnel', courses: 6, days: 6, maleSc: 13, maleSt: 6, maleOth: 88, femaleSc: 6, femaleSt: 5, femaleOth: 26, total: 144 },
      { category: 'Sponsored / Collaborative', courses: 5, days: 6, maleSc: 6, maleSt: 5, maleOth: 37, femaleSc: 26, femaleSt: 31, femaleOth: 59, total: 164 },
      { category: 'Grand Total', courses: 68, days: 69, maleSc: 155, maleSt: 158, maleOth: 884, femaleSc: 69, femaleSt: 102, femaleOth: 197, total: 1565 },
    ],
  },
  {
    year: '2013-14',
    rows: [
      { category: 'Farmers and Farm Women', courses: 47, days: 47, maleSc: 130, maleSt: 73, maleOth: 675, femaleSc: 34, femaleSt: 27, femaleOth: 282, total: 1221 },
      { category: 'Rural Youths', courses: 14, days: 14, maleSc: 36, maleSt: 39, maleOth: 167, femaleSc: 27, femaleSt: 35, femaleOth: 136, total: 440 },
      { category: 'In-Service Personnel', courses: 10, days: 10, maleSc: 29, maleSt: 30, maleOth: 137, femaleSc: 18, femaleSt: 14, femaleOth: 58, total: 286 },
      { category: 'Vocational Training', courses: 3, days: 12, maleSc: 7, maleSt: 7, maleOth: 83, femaleSc: 9, femaleSt: 7, femaleOth: 57, total: 170 },
      { category: 'Sponsored / Collaborative', courses: 44, days: 37, maleSc: 123, maleSt: 127, maleOth: 933, femaleSc: 27, femaleSt: 73, femaleOth: 157, total: 1440 },
      { category: 'Grand Total', courses: 118, days: 120, maleSc: 325, maleSt: 276, maleOth: 1995, femaleSc: 115, femaleSt: 156, femaleOth: 690, total: 3557 },
    ],
  },
  {
    year: '2012-13',
    rows: [
      { category: 'Farmers and Farm Women', courses: 57, days: 30, maleSc: 50, maleSt: 94, maleOth: 621, femaleSc: 107, femaleSt: 82, femaleOth: 392, total: 1346 },
      { category: 'Rural Youths', courses: 13, days: 5, maleSc: 23, maleSt: 34, maleOth: 204, femaleSc: 10, femaleSt: 5, femaleOth: 106, total: 382 },
      { category: 'In-Service Personnel', courses: 2, days: 3, maleSc: 2, maleSt: 2, maleOth: 40, femaleSc: 10, femaleSt: 12, femaleOth: 11, total: 77 },
      { category: 'Vocational Training', courses: 5, days: 1, maleSc: 0, maleSt: 0, maleOth: 0, femaleSc: 22, femaleSt: 32, femaleOth: 0, total: 54 },
      { category: 'Sponsored / Collaborative', courses: 53, days: 3, maleSc: 55, maleSt: 263, maleOth: 1220, femaleSc: 18, femaleSt: 52, femaleOth: 315, total: 1923 },
      { category: 'Grand Total', courses: 130, days: 42, maleSc: 130, maleSt: 393, maleOth: 2085, femaleSc: 167, femaleSt: 183, femaleOth: 824, total: 3782 },
    ],
  },
];

export const TRAINING_THEMES: TrainingThemeGroup[] = [
  {
    year: '2014-15',
    themes: [
      { discipline: 'Plant Protection', courses: '10', participants: '268' },
      { discipline: 'Soil Health & Fertility Management', courses: '12', participants: '371' },
      { discipline: 'Crop Production', courses: '10', participants: '260' },
      { discipline: 'Horticulture', courses: '14', participants: '469' },
      { discipline: 'Other', courses: '02', participants: '33' },
    ],
  },
  {
    year: '2013-14',
    themes: [
      { discipline: 'Plant Protection', courses: '10', participants: '238' },
      { discipline: 'Soil Health & Fertility Management', courses: '15', participants: '404' },
      { discipline: 'Crop Production', courses: '14', participants: '432' },
      { discipline: 'Horticulture', courses: '13', participants: '378' },
      { discipline: 'Home Science / Women Empowerment', courses: '14', participants: '319' },
      { discipline: 'Other', courses: '05', participants: '194' },
    ],
  },
  {
    year: '2012-13',
    themes: [
      { discipline: 'Plant Protection', courses: '18', participants: '488' },
      { discipline: 'Soil Health & Fertility Management', courses: '03', participants: '120' },
      { discipline: 'Crop Production', courses: '13', participants: '360' },
      { discipline: 'Horticulture', courses: '03', participants: '84' },
      { discipline: 'Home Science / Women Empowerment', courses: '14', participants: '339' },
      { discipline: 'Fisheries', courses: '15', participants: '282' },
      { discipline: 'Agro-Forestry', courses: '05', participants: '95' },
      { discipline: 'Other', courses: '02', participants: '50' },
    ],
  },
];

export const EXTENSION_YEARS: ExtensionYearGroup[] = [
  {
    year: '2014-15',
    rows: [
      { sno: 1, activity: 'Field Day', achievement: '02', beneficiaries: '138' },
      { sno: 2, activity: 'Workshop', achievement: '10', beneficiaries: '280' },
      { sno: 3, activity: 'Lectures delivered as resource persons', achievement: '40', beneficiaries: '2,620' },
      { sno: 4, activity: 'Newspaper coverage', achievement: '20', beneficiaries: 'Mass' },
      { sno: 5, activity: 'Radio talks', achievement: '04', beneficiaries: 'Mass' },
      { sno: 6, activity: 'TV talks', achievement: '02', beneficiaries: 'Mass' },
      { sno: 7, activity: 'Popular articles', achievement: '10', beneficiaries: 'Mass' },
      { sno: 8, activity: 'Extension literature', achievement: '05', beneficiaries: 'Mass' },
      { sno: 9, activity: 'Scientific visit to farmers’ field', achievement: '40', beneficiaries: '190' },
      { sno: 10, activity: 'Farmers visit to KVK', achievement: '105', beneficiaries: '4,060' },
      { sno: 11, activity: 'Diagnostic visits', achievement: '05', beneficiaries: '23' },
    ],
  },
  {
    year: '2013-14',
    rows: [
      { sno: 1, activity: 'Field Day', achievement: '01', beneficiaries: '32' },
      { sno: 2, activity: 'Kisan Mela', achievement: '01', beneficiaries: '925' },
      { sno: 3, activity: 'Kisan Ghosthi', achievement: '02', beneficiaries: '92' },
      { sno: 4, activity: 'Method Demonstrations', achievement: '03', beneficiaries: '28' },
      { sno: 5, activity: 'Workshop', achievement: '12', beneficiaries: '165' },
      { sno: 6, activity: 'Group meetings', achievement: '10', beneficiaries: '200' },
      { sno: 7, activity: 'Lectures delivered as resource persons', achievement: '30', beneficiaries: '800' },
      { sno: 8, activity: 'Newspaper coverage', achievement: '35', beneficiaries: 'Mass' },
      { sno: 9, activity: 'Radio talks', achievement: '12', beneficiaries: 'Mass' },
      { sno: 10, activity: 'TV talks', achievement: '01', beneficiaries: 'Mass' },
      { sno: 11, activity: 'Popular articles', achievement: '10', beneficiaries: 'Mass' },
      { sno: 12, activity: 'Extension literature', achievement: '07', beneficiaries: 'Mass' },
      { sno: 13, activity: 'Scientific visit to farmers’ field', achievement: '30', beneficiaries: '84' },
      { sno: 14, activity: 'Farmers visit to KVK', achievement: '130', beneficiaries: '2,050' },
      { sno: 15, activity: 'Diagnostic visits', achievement: '15', beneficiaries: '150' },
      { sno: 16, activity: 'Exposure visits', achievement: '05', beneficiaries: '177' },
    ],
  },
  {
    year: '2012-13',
    rows: [
      { sno: 1, activity: 'Field Day', achievement: '02', beneficiaries: '47' },
      { sno: 2, activity: 'Kisan Mela', achievement: '02', beneficiaries: 'Mass' },
      { sno: 3, activity: 'Kisan Ghosthi', achievement: '02', beneficiaries: '42' },
      { sno: 4, activity: 'Method Demonstrations', achievement: '01', beneficiaries: '15' },
      { sno: 5, activity: 'Workshop', achievement: '12', beneficiaries: '340' },
      { sno: 6, activity: 'Group meetings', achievement: '10', beneficiaries: '61' },
      { sno: 7, activity: 'Lectures delivered as resource persons', achievement: '18', beneficiaries: '240' },
      { sno: 8, activity: 'Newspaper coverage', achievement: '22', beneficiaries: 'Mass' },
      { sno: 9, activity: 'Radio talks', achievement: '08', beneficiaries: 'Mass' },
      { sno: 10, activity: 'TV talks', achievement: '08', beneficiaries: 'Mass' },
      { sno: 11, activity: 'Popular articles', achievement: '06', beneficiaries: 'Mass' },
      { sno: 12, activity: 'Extension literature', achievement: '16', beneficiaries: 'Mass' },
      { sno: 13, activity: 'Scientific visit to farmers’ field', achievement: '32', beneficiaries: '180' },
      { sno: 14, activity: 'Farmers visit to KVK', achievement: '68', beneficiaries: '68' },
      { sno: 15, activity: 'Diagnostic visits', achievement: '03', beneficiaries: '55' },
      { sno: 16, activity: 'Animal Health Camp', achievement: '01', beneficiaries: '42' },
    ],
  },
  {
    year: '2011-12',
    rows: [
      { sno: 1, activity: 'Field Day', achievement: '04', beneficiaries: '115' },
      { sno: 2, activity: 'Kisan Mela', achievement: '01', beneficiaries: 'Mass' },
      { sno: 3, activity: 'Kisan Ghosthi', achievement: '02', beneficiaries: '380' },
      { sno: 4, activity: 'Method Demonstrations', achievement: '10', beneficiaries: 'Mass' },
      { sno: 5, activity: 'Farmers Seminar', achievement: '83', beneficiaries: 'Mass' },
      { sno: 6, activity: 'Workshop', achievement: '09', beneficiaries: '300' },
      { sno: 7, activity: 'Newspaper coverage', achievement: '10', beneficiaries: 'Mass' },
      { sno: 8, activity: 'Radio talks', achievement: '10', beneficiaries: 'Mass' },
      { sno: 9, activity: 'TV talks', achievement: '12', beneficiaries: 'Mass' },
      { sno: 10, activity: 'Extension literature', achievement: '09', beneficiaries: '4,500' },
      { sno: 11, activity: 'Scientific visit to farmers’ field', achievement: '30', beneficiaries: '30' },
      { sno: 12, activity: 'Diagnostic visits', achievement: '24', beneficiaries: '24' },
      { sno: 13, activity: 'Soil Health Camp', achievement: '02', beneficiaries: '48' },
      { sno: 14, activity: 'Soil Test Campaigns', achievement: '10', beneficiaries: '10' },
      { sno: 15, activity: 'Farm Science Club conveners meet', achievement: '06', beneficiaries: '600' },
      { sno: 16, activity: 'Self Help Group conveners meetings', achievement: '02', beneficiaries: '52' },
      { sno: 17, activity: 'Mahila Mandals conveners meetings', achievement: '02', beneficiaries: '35' },
      { sno: 18, activity: 'Celebration of important days', achievement: '03', beneficiaries: '90' },
    ],
  },
];

export const KMA_HINDI_NOTICE = {
  heading: 'किसान मोबाइल संदेश (KMA) पंजीयन सूचना',
  body: '“कृषि विज्ञान केन्द्र, अंजोरा द्वारा मोबाईल में समसामयिक सलाह प्राप्त करने हेतु रजिस्ट्रेशन करवाने के लिये नीचे दिये लिंक पर क्लिक कर प्रारूप डाउनलोड करें तथा भरकर इस कार्यालय में जमा कर देवें।”',
  officeAddress:
    'कार्यालय का पता: कृषि विज्ञान केन्द्र, अंजोरा, दुर्ग (छ.ग.) पिन.- 491001 · टेलीफोन नं.- 0788-3292046 · ई-मेल: kvkdurg@gmail.com',
  formUrl: 'http://kvkdurgcg.org/kma/kmsform.pdf',
  messagesUrl: 'http://kvkdurgcg.org/kma/kms_new.pdf',
};

export const KMA_YEARLY_MESSAGES: KmaYearRow[] = [
  { year: '2013-14', messages: 79, farmers: '1,262' },
  { year: '2014-15', messages: 50, farmers: '4,000' },
  { year: '2015-16', messages: 80, farmers: '25,450' },
  { year: '2016-17', messages: 73, farmers: '25,500' },
  { year: '2017-18', messages: 81, farmers: '42,390' },
  { year: '2018-19', messages: 60, farmers: '43,800' },
];

export const KMA_BLOCKS: KmaBlockRow[] = [
  { sno: 1, block: 'Durg', farmers: 1086 },
  { sno: 2, block: 'Bemetara', farmers: 930 },
  { sno: 3, block: 'Berla', farmers: 917 },
  { sno: 4, block: 'Dhamdha', farmers: 520 },
  { sno: 5, block: 'Saja', farmers: 321 },
  { sno: 6, block: 'Dondilohara', farmers: 97 },
  { sno: 7, block: 'Patan', farmers: 40 },
  { sno: 8, block: 'Gunderdehi', farmers: 40 },
  { sno: 9, block: 'Navagarh', farmers: 34 },
  { sno: 10, block: 'Gurur', farmers: 32 },
  { sno: 11, block: 'Dondi', farmers: 17 },
  { sno: 12, block: 'Balod', farmers: 28 },
];

export const FOOTFALL_SUMMARY: {
  period: string;
  totalFarmers: string;
  totalOfficials: string;
  totalVips: string;
  grandTotal: string;
  rows: FootfallRow[];
} = {
  period: 'April 2010 – March 2013',
  totalFarmers: '1,981',
  totalOfficials: '553',
  totalVips: '189',
  grandTotal: '2,723',
  rows: [
    { sno: 1, month: 'Apr-10', farmers: 42, officials: 16, vips: 3, total: 61 },
    { sno: 2, month: 'May-10', farmers: 17, officials: 13, vips: 7, total: 37 },
    { sno: 3, month: 'Jun-10', farmers: 33, officials: 10, vips: 6, total: 49 },
    { sno: 4, month: 'Jul-10', farmers: 18, officials: 15, vips: 2, total: 35 },
    { sno: 5, month: 'Aug-10', farmers: 20, officials: 10, vips: 3, total: 33 },
    { sno: 6, month: 'Sept-10', farmers: 17, officials: 5, vips: 2, total: 24 },
    { sno: 7, month: 'Oct-10', farmers: 22, officials: 10, vips: 2, total: 34 },
    { sno: 8, month: 'Nov-10', farmers: 19, officials: 13, vips: 3, total: 35 },
    { sno: 9, month: 'Dec-10', farmers: 12, officials: 18, vips: 3, total: 33 },
    { sno: 10, month: 'Jan-11', farmers: 30, officials: 25, vips: 2, total: 57 },
    { sno: 11, month: 'Feb-11', farmers: 23, officials: 5, vips: 1, total: 29 },
    { sno: 12, month: 'Mar-11', farmers: 16, officials: 13, vips: 4, total: 33 },
    { sno: 13, month: 'Apr-11', farmers: 21, officials: 10, vips: 4, total: 35 },
    { sno: 14, month: 'May-11', farmers: 10, officials: 7, vips: 15, total: 32 },
    { sno: 15, month: 'Jun-11', farmers: 22, officials: 13, vips: 2, total: 40 },
    { sno: 16, month: 'Jul-11', farmers: 15, officials: 23, vips: 2, total: 40 },
    { sno: 17, month: 'Aug-11', farmers: 32, officials: 20, vips: 1, total: 53 },
    { sno: 18, month: 'Sept-11', farmers: 16, officials: 16, vips: 3, total: 35 },
    { sno: 19, month: 'Oct-11', farmers: 27, officials: 18, vips: 6, total: 51 },
    { sno: 20, month: 'Nov-11', farmers: 44, officials: 25, vips: 8, total: 77 },
    { sno: 21, month: 'Dec-11', farmers: 35, officials: 14, vips: 5, total: 54 },
    { sno: 22, month: 'Jan-12', farmers: 43, officials: 30, vips: 5, total: 78 },
    { sno: 23, month: 'Feb-12', farmers: 30, officials: 20, vips: 8, total: 58 },
    { sno: 24, month: 'Mar-12', farmers: 32, officials: 13, vips: 5, total: 50 },
    { sno: 25, month: 'Apr-12', farmers: 15, officials: 26, vips: 5, total: 46 },
    { sno: 26, month: 'May-12', farmers: 100, officials: 15, vips: 20, total: 135 },
    { sno: 27, month: 'Jun-12', farmers: 150, officials: 19, vips: 5, total: 174 },
    { sno: 28, month: 'Jul-12', farmers: 100, officials: 15, vips: 5, total: 120 },
    { sno: 29, month: 'Aug-12', farmers: 85, officials: 13, vips: 6, total: 104 },
    { sno: 30, month: 'Sept-12', farmers: 60, officials: 17, vips: 10, total: 87 },
    { sno: 31, month: 'Oct-12', farmers: 130, officials: 14, vips: 4, total: 148 },
    { sno: 32, month: 'Nov-12', farmers: 125, officials: 15, vips: 8, total: 148 },
    { sno: 33, month: 'Dec-12', farmers: 130, officials: 11, vips: 5, total: 146 },
    { sno: 34, month: 'Jan-13', farmers: 200, officials: 19, vips: 6, total: 225 },
    { sno: 35, month: 'Feb-13', farmers: 150, officials: 15, vips: 5, total: 170 },
    { sno: 36, month: 'Mar-13', farmers: 140, officials: 12, vips: 8, total: 160 },
  ],
};

export const OFFICIAL_VIDEOS: OfficialVideo[] = [
  {
    youtubeId: '5kV_52t13Fw',
    title: 'Mushroom Production Technique',
    description:
      'Step-by-step instructional demonstration on oyster mushroom cultivation prepared by Krishi Vigyan Kendra, Anjora, Durg for farmers, farm women, and rural youth.',
    embedUrl: 'https://www.youtube.com/embed/5kV_52t13Fw',
  },
  {
    youtubeId: '5IjM1BCjNhM',
    title: 'Organic Pesticide Preparation Technique',
    description:
      'Practical demonstration on preparing organic botanical pesticides for sustainable pest management in field and vegetable crops.',
    embedUrl: 'https://www.youtube.com/embed/5IjM1BCjNhM',
  },
];

export const DOWNLOAD_RESOURCES: DownloadResource[] = [
  // Advisories & Forms
  {
    category: 'Advisories & Forms',
    title: 'Applications invited for Teaching Posts (DSVCKV Official Circular 2026)',
    year: '2026',
    format: 'PDF',
    url: 'http://kvkdurgcg.org/news/NEWS%202026/11417__20260213025513.pdf',
  },
  {
    category: 'Advisories & Forms',
    title: 'Kisan Mobile Advisory (KMA) Registration Application Form (Hindi)',
    format: 'PDF',
    url: 'http://kvkdurgcg.org/kma/kmsform.pdf',
  },
  {
    category: 'Advisories & Forms',
    title: 'Kisan Mobile Advisory (KMA) Official Messages Archive',
    format: 'PDF',
    url: 'http://kvkdurgcg.org/kma/kms_new.pdf',
  },
  {
    category: 'Advisories & Forms',
    title: 'National Advisory for Agricultural Workers',
    format: 'PDF',
    url: 'http://kvkdurgcg.org/covid-19/national%20advisory/national_advisory.pdf',
  },
  {
    category: 'Advisories & Forms',
    title: 'State Advisory for Agricultural Workers (Chhattisgarh)',
    format: 'PDF',
    url: 'http://kvkdurgcg.org/covid-19/state%20advisory/State%20advisory.pdf',
  },
  // Action Plans
  { category: 'Action Plans', title: 'Annual Action Plan (2018–2019)', year: '2018-19', format: 'PDF', url: 'http://kvkdurgcg.org/action_plan_12-13/AAP-2018-19.PDF' },
  { category: 'Action Plans', title: 'Annual Action Plan (2017–2018)', year: '2017-18', format: 'PDF', url: 'http://kvkdurgcg.org/action_plan_12-13/AAP-2017-18.PDF' },
  { category: 'Action Plans', title: 'Annual Action Plan (2016–2017)', year: '2016-17', format: 'PDF', url: 'http://kvkdurgcg.org/action_plan_12-13/AAP-2016-17.PDF' },
  { category: 'Action Plans', title: 'Annual Action Plan (2015–2016)', year: '2015-16', format: 'PDF', url: 'http://kvkdurgcg.org/action_plan_12-13/AAP_2015-16.pdf' },
  { category: 'Action Plans', title: 'Annual Action Plan (2014–2015)', year: '2014-15', format: 'PDF', url: 'http://kvkdurgcg.org/action_plan_12-13/AAP_2014-15.pdf' },
  { category: 'Action Plans', title: 'Annual Action Plan (2013–2014)', year: '2013-14', format: 'PDF', url: 'http://kvkdurgcg.org/action_plan_12-13/ActionPlanDurg2013-14.pdf' },
  { category: 'Action Plans', title: 'Annual Action Plan (2012–2013)', year: '2012-13', format: 'PDF', url: 'http://kvkdurgcg.org/action_plan_12-13/ActionPlanYear2012-13.pdf' },
  // Annual Progress Reports
  { category: 'Annual Progress Reports', title: 'Annual Progress Report (2017–2018)', year: '2017-18', format: 'PDF', url: 'http://kvkdurgcg.org/action_plan_12-13/APR_17_18.PDF' },
  { category: 'Annual Progress Reports', title: 'Annual Progress Report (2016–2017)', year: '2016-17', format: 'PDF', url: 'http://kvkdurgcg.org/action_plan_12-13/APR_16_17.PDF' },
  { category: 'Annual Progress Reports', title: 'Annual Progress Report (2015–2016)', year: '2015-16', format: 'PDF', url: 'http://kvkdurgcg.org/action_plan_12-13/APR_15_16.PDF' },
  { category: 'Annual Progress Reports', title: 'Annual Progress Report (2011–2012)', year: '2011-12', format: 'PDF', url: 'http://kvkdurgcg.org/action_plan_12-13/APR_2011-12.pdf' },
  { category: 'Annual Progress Reports', title: 'FLD & OFT Consolidated Results Compendium (2011–12)', year: '2011-12', format: 'DOC', url: 'http://kvkdurgcg.org/action_plan_12-13/FLD_OFT_Result11-12.doc' },
  // Kisan Mitan Newsletters
  { category: 'Kisan Mitan Newsletters', title: 'Kisan Mitan Newsletter — Oct–Dec 2016', year: '2016-17', format: 'PDF', url: 'http://kvkdurgcg.org/ikm/Oct_Dec2016.pdf' },
  { category: 'Kisan Mitan Newsletters', title: 'Kisan Mitan Newsletter — July–Sept 2016', year: '2016-17', format: 'PDF', url: 'http://kvkdurgcg.org/ikm/July_Sept2016.pdf' },
  { category: 'Kisan Mitan Newsletters', title: 'Kisan Mitan Newsletter — July–Sept 2015', year: '2015-16', format: 'PDF', url: 'http://kvkdurgcg.org/ikm/July_sept2015.pdf' },
  { category: 'Kisan Mitan Newsletters', title: 'Kisan Mitan Newsletter — April–June 2015', year: '2015-16', format: 'PDF', url: 'http://kvkdurgcg.org/ikm/April_june2015.pdf' },
  { category: 'Kisan Mitan Newsletters', title: 'Kisan Mitan Newsletter — Jan–Mar 2015', year: '2014-15', format: 'PDF', url: 'http://kvkdurgcg.org/ikm/jan-mar15.pdf' },
  { category: 'Kisan Mitan Newsletters', title: 'Kisan Mitan Newsletter — Oct–Dec 2014', year: '2014-15', format: 'PDF', url: 'http://kvkdurgcg.org/ikm/oct-dec14.pdf' },
  { category: 'Kisan Mitan Newsletters', title: 'Kisan Mitan Newsletter (2013–14 Issue 1)', year: '2013-14', format: 'PDF', url: 'http://kvkdurgcg.org/ikm/IKMDURG.pdf' },
  { category: 'Kisan Mitan Newsletters', title: 'Kisan Mitan Newsletter (2013–14 Issue 2 — July)', year: '2013-14', format: 'PDF', url: 'http://kvkdurgcg.org/ikm/ikmjuly.pdf' },
  { category: 'Kisan Mitan Newsletters', title: 'Kisan Mitan Newsletter (2013–14 Issue 3)', year: '2013-14', format: 'PDF', url: 'http://kvkdurgcg.org/ikm/IKMDURG3.pdf' },
  { category: 'Kisan Mitan Newsletters', title: 'Kisan Mitan Newsletter (2013–14 Issue 4)', year: '2013-14', format: 'PDF', url: 'http://kvkdurgcg.org/ikm/IKMDURG4.pdf' },
  // Technical Bulletins & Books
  { category: 'Technical Bulletins & Books', title: 'KVK Durg Technical Bulletin — Part 1', format: 'PDF', url: 'http://kvkdurgcg.org/techbulletin/bulletin%20scan/PDF/scan0001.pdf' },
  { category: 'Technical Bulletins & Books', title: 'KVK Durg Technical Bulletin — Part 2', format: 'PDF', url: 'http://kvkdurgcg.org/techbulletin/bulletin%20scan/PDF/scan0002.pdf' },
  { category: 'Technical Bulletins & Books', title: 'KVK Durg Technical Bulletin — Part 3', format: 'PDF', url: 'http://kvkdurgcg.org/techbulletin/bulletin%20scan/PDF/scan0003.pdf' },
  { category: 'Technical Bulletins & Books', title: 'KVK Durg Technical Bulletin — Part 4', format: 'PDF', url: 'http://kvkdurgcg.org/techbulletin/bulletin%20scan/PDF/scan0004.pdf' },
  { category: 'Technical Bulletins & Books', title: 'KVK Durg Technical Bulletin — Part 5', format: 'PDF', url: 'http://kvkdurgcg.org/techbulletin/bulletin%20scan/PDF/scan0005.pdf' },
  { category: 'Technical Bulletins & Books', title: 'KVK Durg Technical Bulletin — Part 6', format: 'PDF', url: 'http://kvkdurgcg.org/techbulletin/bulletin%20scan/PDF/scan0006.pdf' },
  { category: 'Technical Bulletins & Books', title: 'KVK Durg Technical Book — Volume 1', format: 'PDF', url: 'http://kvkdurgcg.org/techbulletin/Book%20Scan/PDF/scan0054.pdf' },
  { category: 'Technical Bulletins & Books', title: 'KVK Durg Technical Book — Volume 2', format: 'PDF', url: 'http://kvkdurgcg.org/techbulletin/Book%20Scan/PDF/scan0055.pdf' },
  { category: 'Technical Bulletins & Books', title: 'KVK Durg Technical Book — Volume 3', format: 'PDF', url: 'http://kvkdurgcg.org/techbulletin/Book%20Scan/PDF/scan0056.pdf' },
  // Year Planners
  { category: 'Year Planners', title: 'Annual Year Planner (2015–2016)', year: '2015-16', format: 'PDF', url: 'http://kvkdurgcg.org/yrp/yrp15-16.pdf' },
  { category: 'Year Planners', title: 'Annual Year Planner (2014–2015)', year: '2014-15', format: 'PDF', url: 'http://kvkdurgcg.org/yrp/yrp14-15.pdf' },
  { category: 'Year Planners', title: 'Annual Year Planner (2013–2014)', year: '2013-14', format: 'PDF', url: 'http://kvkdurgcg.org/yrp/yrplanner.pdf' },
  // Monthly Progress Reports (2013-14)
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — April 2013', year: '2013-14', format: 'XLSX', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/April13.xlsx' },
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — May 2013', year: '2013-14', format: 'XLSX', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/May13.xlsx' },
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — June 2013', year: '2013-14', format: 'DOCX', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/June13.docx' },
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — July 2013', year: '2013-14', format: 'XLS', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/July13.xls' },
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — August 2013', year: '2013-14', format: 'XLSX', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/August13.xlsx' },
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — September 2013', year: '2013-14', format: 'XLSX', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/Sep13.xlsx' },
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — October 2013', year: '2013-14', format: 'XLSX', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/Oct13.xlsx' },
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — November 2013', year: '2013-14', format: 'XLSX', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/Nov13.xlsx' },
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — December 2013', year: '2013-14', format: 'XLSX', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/Dec13.xlsx' },
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — January 2014', year: '2013-14', format: 'XLSX', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/Jan14.xlsx' },
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — February 2014', year: '2013-14', format: 'DOCX', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/Feb14.docx' },
  { category: 'Monthly Progress Reports', title: 'Monthly Progress Report — March 2014', year: '2013-14', format: 'DOCX', url: 'http://kvkdurgcg.org/Reports/zpd_report_13-14/Mar14.docx' },
];
