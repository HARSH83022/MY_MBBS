export interface IndiaMedicalHub {
  id: string;
  name: string;
  stateCode: string;
  hubCity: string;
  coordinates: string;
  lat: number;
  lng: number;
  // Normalized 3D plane coordinates (center of India ~ 22° N, 80° E mapped to (0,0))
  // Range approximately: X in [-7, 7], Y in [-8, 9]
  normX: number;
  normY: number;
  totalColleges: number;
  totalSeats: number;
  govtFeeAnnual: string;
  pvtFeeAnnual: string;
  deemedFeeAnnual: string;
  serviceBondYears: string;
  serviceBondPenalty: string;
  counselingAuthority: string;
  quotaSplit: string;
  stipendDuringInternship: string;
  clinicalStrength: string;
  description: string;
  keyInstitutions: string[];
  strategicInsights: string[];
}

export const INDIA_HUBS: IndiaMedicalHub[] = [
  {
    id: 'karnataka',
    name: 'Karnataka',
    stateCode: 'KA',
    hubCity: 'Bengaluru / Manipal',
    coordinates: '12.97° N · 77.59° E',
    lat: 12.9716,
    lng: 77.5946,
    normX: -0.8,
    normY: -3.8,
    totalColleges: 72,
    totalSeats: 11745,
    govtFeeAnnual: '₹13,610 / year',
    pvtFeeAnnual: '₹10.92 Lakh / year',
    deemedFeeAnnual: '₹18.5L – ₹24.0 Lakh / year',
    serviceBondYears: '1 Year compulsory',
    serviceBondPenalty: '₹10 Lakh default clause',
    counselingAuthority: 'KEA (Karnataka Examinations Authority)',
    quotaSplit: '85% State Quota (Open to Non-Karnataka in Pvt Q Quota)',
    stipendDuringInternship: '₹25,000 – ₹30,000 / month',
    clinicalStrength: 'Pioneer in private medical education with attached 1,200+ bed multispecialty complexes.',
    description: 'The highest concentration of accredited medical universities in India with high patient inflow, premier deemed institutions (KMC Manipal, JSS, KS Hegde), and strictly regulated private tuition fees under KEA.',
    keyInstitutions: [
      'Bangalore Medical College & RI (BMCRI)',
      'Kasturba Medical College (KMC Manipal)',
      "St. John's Medical College, Bengaluru",
      'MS Ramaiah Medical College',
      'Mysore Medical College & RI (MMCRI)',
    ],
    strategicInsights: [
      'KEA conducts 100% centralized online counseling for all government and private seats.',
      'Non-Karnataka domicile students are eligible for Private Q-Quota seats without state residency bars.',
      'Fixed state bond of 1 year in government district/taluk hospitals with assured state stipend.',
    ],
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    stateCode: 'MH',
    hubCity: 'Mumbai / Pune',
    coordinates: '18.97° N · 72.82° E',
    lat: 18.975,
    lng: 72.8258,
    normX: -3.2,
    normY: -1.2,
    totalColleges: 68,
    totalSeats: 10825,
    govtFeeAnnual: '₹1.15 Lakh / year',
    pvtFeeAnnual: '₹8.5L – ₹14.0 Lakh / year',
    deemedFeeAnnual: '₹21.0L – ₹26.5 Lakh / year',
    serviceBondYears: '1 Year compulsory',
    serviceBondPenalty: '₹10 Lakh + seat penalty',
    counselingAuthority: 'State CET Cell, Mumbai (DMER)',
    quotaSplit: '85% State Quota (Strict 10th & 12th Maharashtra domicile rule)',
    stipendDuringInternship: '₹18,000 – ₹22,000 / month',
    clinicalStrength: 'Immense clinical diversity and heavy casualty patient load across Mumbai municipal hospitals.',
    description: 'Renowned for world-class clinical heritage institutes (GSMC KEM, Grant Medical GMC, BJMC Pune) offering unprecedented clinical bed-to-student ratios and comprehensive tertiary subspecialty rotations.',
    keyInstitutions: [
      'Seth GS Medical College & KEM Hospital, Mumbai',
      'Grant Government Medical College & JJ Group',
      'BJ Government Medical College, Pune',
      'Dr. D.Y. Patil Medical College, Navi Mumbai',
      'Lokmanya Tilak Municipal Medical College (Sion)',
    ],
    strategicInsights: [
      'Private college seats in Maharashtra are strictly reserved for state domicile candidates (Closed State for 85%).',
      'Heavy clinical exposure: tertiary municipal teaching hospitals often maintain >90% bed occupancy.',
      'One of the oldest and most structured residency training networks in the country.',
    ],
  },
  {
    id: 'delhi',
    name: 'Delhi NCR',
    stateCode: 'DL',
    hubCity: 'New Delhi',
    coordinates: '28.61° N · 77.20° E',
    lat: 28.6139,
    lng: 77.209,
    normX: -1.1,
    normY: 3.5,
    totalColleges: 10,
    totalSeats: 1550,
    govtFeeAnnual: '₹1,355 – ₹1,628 / year',
    pvtFeeAnnual: 'N/A (Exclusively Central / Govt)',
    deemedFeeAnnual: '₹19.5 Lakh / year (Hamdard)',
    serviceBondYears: '0 Years (Zero Bond)',
    serviceBondPenalty: 'Nil (Highest Liberty)',
    counselingAuthority: 'MCC (Medical Counselling Committee) & IPU / DU',
    quotaSplit: '15% AIQ + 85% Delhi State Quota (11th & 12th in Delhi)',
    stipendDuringInternship: '₹30,070 / month (Highest in India)',
    clinicalStrength: 'Apex national referral centers with state-of-the-art super-specialty research and diagnostics.',
    description: 'The pinnacle of Indian medical education with benchmark-setting central institutes (AIIMS New Delhi, Maulana Azad, VMMC Safdarjung, Lady Hardinge). Features zero mandatory rural bond obligations and premier internal PG quotas.',
    keyInstitutions: [
      'AIIMS New Delhi (All India Merit 1-50)',
      'Maulana Azad Medical College (MAMC)',
      'VMMC & Safdarjung Hospital',
      'Lady Hardinge Medical College (LHMC)',
      'University College of Medical Sciences (UCMS)',
    ],
    strategicInsights: [
      'Zero rural service bond penalty, granting absolute freedom to prepare for NEET PG / USMLE immediately upon MBBS graduation.',
      'DU and IPU quota graduates retain lucrative 50% internal institutional PG quota reservations.',
      'Highest medical internship stipend in the country (>₹30,000/month).',
    ],
  },
  {
    id: 'tamil-nadu',
    name: 'Tamil Nadu',
    stateCode: 'TN',
    hubCity: 'Chennai / Vellore',
    coordinates: '13.08° N · 80.27° E',
    lat: 13.0827,
    lng: 80.2707,
    normX: 0.3,
    normY: -4.5,
    totalColleges: 74,
    totalSeats: 11650,
    govtFeeAnnual: '₹14,500 / year',
    pvtFeeAnnual: '₹4.5L (Govt Q) / ₹13.5L (Mgmt)',
    deemedFeeAnnual: '₹22.0L – ₹26.0 Lakh / year',
    serviceBondYears: '5 Years (Govt Colleges)',
    serviceBondPenalty: '₹5 Lakh – ₹10 Lakh',
    counselingAuthority: 'DME Tamil Nadu Selection Committee',
    quotaSplit: '85% TN State Quota + 15% AIQ',
    stipendDuringInternship: '₹25,000 / month',
    clinicalStrength: 'Leading healthcare infrastructure with 100% district government hospital coverage.',
    description: 'The medical hub of South Asia known for top healthcare parameters and premier public medical colleges (Madras Medical College, Stanley, CMC Vellore). Offers heavily subsidized government fees alongside an extensive 5-year public service bond.',
    keyInstitutions: [
      'Madras Medical College (MMC), Chennai',
      'Christian Medical College (CMC), Vellore',
      'Stanley Medical College, Chennai',
      'PSG Institute of Medical Sciences, Coimbatore',
      'SRM Medical College Hospital & Research Centre',
    ],
    strategicInsights: [
      'Every revenue district in Tamil Nadu houses at least one functional government medical college.',
      'CMC Vellore offers 50% open merit seats via state counseling with high global clinical acclaim.',
      'Carefully audit the 5-year rural service bond condition in government medical colleges before committing.',
    ],
  },
  {
    id: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    stateCode: 'UP',
    hubCity: 'Lucknow / Varanasi',
    coordinates: '26.84° N · 80.94° E',
    lat: 26.8467,
    lng: 80.9462,
    normX: 0.6,
    normY: 2.3,
    totalColleges: 67,
    totalSeats: 9900,
    govtFeeAnnual: '₹36,000 – ₹54,000 / year',
    pvtFeeAnnual: '₹10.5L – ₹13.8 Lakh / year',
    deemedFeeAnnual: '₹18.0L – ₹22.0 Lakh / year',
    serviceBondYears: '2 Years compulsory',
    serviceBondPenalty: '₹20 Lakh bank guarantee',
    counselingAuthority: 'DGME Uttar Pradesh',
    quotaSplit: '85% State Quota (Private Colleges are 100% Open to All India)',
    stipendDuringInternship: '₹12,000 – ₹17,000 / month',
    clinicalStrength: 'Massive clinical patient demographic across northern India, high surgical case volumes.',
    description: 'The fastest growing medical education ecosystem in India with historic centers (KGMU Lucknow, IMS BHU Varanasi) and 30+ newly commissioned autonomous state medical colleges. All private medical seats are open to non-domicile students.',
    keyInstitutions: [
      "King George's Medical University (KGMU), Lucknow",
      'Institute of Medical Sciences, BHU Varanasi',
      'GSVM Medical College, Kanpur',
      'Sharda School of Medical Sciences, Greater Noida',
      'Era University & Medical College, Lucknow',
    ],
    strategicInsights: [
      '100% open private college policy: Candidates from ANY Indian state can participate in UP private counseling.',
      'Tuition fees in UP private colleges are strictly capped by the State Fee Regulatory Committee with non-hidden fee orders.',
      'Rapid infrastructure expansion under the "One District One Medical College" initiative.',
    ],
  },
  {
    id: 'gujarat',
    name: 'Gujarat',
    stateCode: 'GJ',
    hubCity: 'Ahmedabad / Vadodara',
    coordinates: '23.02° N · 72.57° E',
    lat: 23.0225,
    lng: 72.5714,
    normX: -3.5,
    normY: 0.5,
    totalColleges: 40,
    totalSeats: 7150,
    govtFeeAnnual: '₹25,000 (Govt) / ₹3.3L (GMERS)',
    pvtFeeAnnual: '₹8.5L – ₹16.0 Lakh / year',
    deemedFeeAnnual: '₹18.5L – ₹23.0 Lakh / year',
    serviceBondYears: '1 Year (Govt) / 1 Year (GMERS)',
    serviceBondPenalty: '₹20 Lakh (Govt) / ₹5 Lakh (GMERS)',
    counselingAuthority: 'ACPUGMEC (Admission Committee, Gandhinagar)',
    quotaSplit: '85% State Quota (Strict Gujarat Board/Domicile)',
    stipendDuringInternship: '₹21,800 / month',
    clinicalStrength: 'World-class hospital campuses including Ahmedabad Civil Hospital (one of Asia’s largest single medical campuses).',
    description: 'Pioneered the hybrid GMERS (Gujarat Medical Education and Research Society) semi-government model providing high subsidized training with extensive municipal hospital tie-ups and disciplined state counseling.',
    keyInstitutions: [
      'BJ Medical College & Civil Hospital, Ahmedabad',
      'Government Medical College, Vadodara',
      'GMERS Medical College, Gandhinagar',
      'Pramukhswami Medical College, Karamsad',
      'NHL Municipal Medical College, Ahmedabad',
    ],
    strategicInsights: [
      'GMERS colleges provide a viable middle tier between low-cost government seats and higher-fee private institutions.',
      'Ahmedabad Civil Hospital houses over 2,800 beds offering rare pathology and comprehensive trauma training.',
      'Strict 1-year service bond in rural primary healthcare centers (PHCs).',
    ],
  },
  {
    id: 'kerala',
    name: 'Kerala',
    stateCode: 'KL',
    hubCity: 'Kochi / Trivandrum',
    coordinates: '9.93° N · 76.26° E',
    lat: 9.9312,
    lng: 76.2673,
    normX: -1.3,
    normY: -6.0,
    totalColleges: 34,
    totalSeats: 4655,
    govtFeeAnnual: '₹27,580 / year',
    pvtFeeAnnual: '₹6.5L – ₹8.5 Lakh / year (Lowest in India)',
    deemedFeeAnnual: '₹19.0L – ₹23.5 Lakh / year',
    serviceBondYears: '1 Year (Govt)',
    serviceBondPenalty: '₹10 Lakh',
    counselingAuthority: 'CEE Kerala (Commissioner for Entrance Examinations)',
    quotaSplit: '85% State Quota (15% Open to Non-Kerala in Pvt Colleges)',
    stipendDuringInternship: '₹25,000 / month',
    clinicalStrength: 'Benchmark primary and secondary healthcare delivery with lowest infant mortality and highest life expectancy.',
    description: 'Recognized for the most affordable private medical college tuition fees across India due to stringent fee regulatory committee oversight. Offers world-class medical ethics and preventive public health education.',
    keyInstitutions: [
      'Government Medical College, Thiruvananthapuram',
      'Government Medical College, Kozhikode',
      'Amrita School of Medicine, Kochi',
      'Jubilee Mission Medical College, Thrissur',
      'T.D. Medical College, Alappuzha',
    ],
    strategicInsights: [
      'Annual private medical tuition fee (~₹6.5 Lakhs to ₹8.5 Lakhs) is the lowest among all Indian states.',
      'CEE Kerala opens 15% of private college seats to non-Kerala candidates via KEAM registration.',
      'High focus on community medicine, public health protocols, and evidence-based diagnosis.',
    ],
  },
];

// Simplified coordinates outlining India mainland contour for 3D vector rendering
export const INDIA_MAP_CONTOUR: [number, number][] = [
  // Northwest / Kashmir / Ladakh
  [-1.2, 7.8],
  [-0.6, 8.2],
  [0.4, 8.0],
  [1.0, 7.2],
  // Northern border / Himalayas / Nepal border
  [0.8, 5.8],
  [1.5, 4.8],
  [2.2, 4.2],
  [3.2, 3.8],
  // Northeast (Sikkim, Assam, Arunachal, Nagaland, Mizoram)
  [4.0, 3.9],
  [4.5, 4.5],
  [5.6, 4.3],
  [6.0, 3.2],
  [5.2, 2.0],
  [4.2, 1.8],
  // Bengal / East coast down to Odisha
  [3.2, 1.5],
  [3.0, 0.4],
  [2.4, -0.8],
  // Andhra / Tamil Nadu East Coast
  [1.6, -2.5],
  [0.8, -4.2],
  [0.2, -5.8],
  [-0.2, -6.8], // Kanyakumari southern tip
  // Kerala / Karnataka West Coast
  [-1.0, -6.2],
  [-1.6, -4.8],
  [-2.4, -3.2],
  [-3.2, -1.8],
  // Maharashtra / Goa Coast
  [-3.8, -0.6],
  // Gujarat / Gulf of Khambhat / Kutch
  [-4.8, 0.2],
  [-5.8, 0.4],
  [-5.2, 1.4],
  [-4.2, 1.8],
  // Rajasthan / Punjab / Western Border
  [-3.5, 3.2],
  [-2.8, 4.5],
  [-2.2, 5.8],
  [-1.8, 7.0],
  [-1.2, 7.8], // close loop
];
