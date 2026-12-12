import { ConstructionProject, ProjectDraftInput } from '../types/portal';

export interface FieldGalleryItem {
  id: string;
  src: string;
  figure: string;
  kicker: string;
  title: string;
  caption: string;
  fit: 'cover' | 'contain';
}

export const PORTAL_IMAGES = {
  heroEstate: '/assets/aistudio/9fa4536f65cb779aed72885ba633aab2_9a48f795.jpeg',
  tfpLogo: '/assets/aistudio/1796975439713_ba2a41b6.png',
} as const;

export const FIELD_GALLERY: FieldGalleryItem[] = [
  {
    id: 'nyumba-za-watumishi',
    src: '/assets/aistudio/nyumba_za_watumishi_b00dabb0.jpeg',
    figure: 'Fig. 2',
    kicker: 'EAC Housing Estate · Civil & Residential Works',
    title: 'Staff Quarters & Planned Residential Cluster',
    caption: 'Completed staff housing units with graded estate access roads and perimeter drainage.',
    fit: 'cover',
  },
  {
    id: 'structural-columns',
    src: '/assets/aistudio/1784533564338-j_0487748b.png',
    figure: 'Fig. 3',
    kicker: 'Multi-Storey Works · Structural Concrete',
    title: 'Upper-Deck Column Formwork & Colonnade Framing',
    caption: 'Reinforced concrete column risers, timber bracing, and finished ground colonnade.',
    fit: 'cover',
  },
  {
    id: 'campus-compound',
    src: '/assets/aistudio/images3_14aaaaee.jpg',
    figure: 'Fig. 4',
    kicker: 'Institutional Complex · Public Facilities',
    title: 'Regional Training & Institutional Hall Compound',
    caption: 'Multi-wing institutional facility and auxiliary staff housing blocks on graded grounds.',
    fit: 'cover',
  },
  {
    id: 'mastery-campus',
    src: '/assets/aistudio/imagesmmmm_fe8ca699.jpg',
    figure: 'Fig. 5',
    kicker: 'Education & Public Works · Civil Infrastructure',
    title: 'Elevated Walkway & Institutional Wing Handover',
    caption: 'Completed two-storey institutional wings linked by an elevated covered skyway.',
    fit: 'cover',
  },
  {
    id: 'roof-trusses',
    src: '/assets/aistudio/images9_3e05b14a.jpg',
    figure: 'Fig. 6',
    kicker: 'Residential Build · Masonry & Timber Roofing',
    title: 'Timber Truss Erection & Stone-Coated Roof Tiling',
    caption: 'Load-bearing masonry superstructure fitted with treated timber trusses and roof tiles.',
    fit: 'cover',
  },
  {
    id: 'nyumba-manyara',
    src: '/assets/aistudio/nyumba_manyara_0b0e2b52.jpg',
    figure: 'Fig. 7',
    kicker: 'Double-Storey Quarters · Superstructure',
    title: 'Two-Storey Staff Residence Block Construction',
    caption: 'Multi-level masonry block construction with pitched steel roofing and site earthworks.',
    fit: 'cover',
  },
  {
    id: 'interior-finishing',
    src: '/assets/aistudio/e5213537882f57e373962b89b809eb6f_0b7f032f.jpg',
    figure: 'Fig. 8',
    kicker: 'Interior Finishing · Plaster & Gypsum Ceiling',
    title: 'Recessed Ceiling Moulding & Interior Wall Finishing',
    caption: 'Multi-tier ceiling installation, arched window framing, and interior surface coating.',
    fit: 'cover',
  },
  {
    id: 'exterior-render',
    src: '/assets/aistudio/images_aa870bbf.jpg',
    figure: 'Fig. 9',
    kicker: 'Architectural Elevation · Completed Facade',
    title: 'Contemporary Residence & Paved Forecourt Elevation',
    caption: 'Modernist parapet facade, stone-clad pillar detailing, and interlocking block paving.',
    fit: 'cover',
  },
  {
    id: 'floor-plan-blueprint',
    src: '/assets/aistudio/imageseeee_f3277bd7.jpg',
    figure: 'Fig. 10',
    kicker: 'Technical Drawing · Architectural Blueprint',
    title: 'Standard 4-Bedroom Residence & Carport Floor Plan',
    caption: 'Dimensioned layout covering living, dining, kitchen, store, bedrooms, and service quarters.',
    fit: 'contain',
  },
  {
    id: 'road-grader',
    src: '/assets/aistudio/1_fb259ebf.jpeg',
    figure: 'Fig. 11',
    kicker: 'Rural Roads · Earthworks & Sub-Grade Grading',
    title: 'Motor Grader Corridor Profiling & Site Inspection',
    caption: 'Heavy motor grader shaping rural feeder alignment under field engineering supervision.',
    fit: 'cover',
  },
  {
    id: 'aggregate-paving',
    src: '/assets/aistudio/2_1a2388c2.jpg',
    figure: 'Fig. 12',
    kicker: 'Rural Roads · Crushed Stone Base Course',
    title: 'Mechanical Paver Laying Aggregate Base Layer',
    caption: 'Precision aggregate spreading across prepared sub-base on regional logistics corridor.',
    fit: 'cover',
  },
  {
    id: 'crew-subbase',
    src: '/assets/aistudio/3_8f4ef804.jpg',
    figure: 'Fig. 13',
    kicker: 'Civil Works · Surface Preparation & Safety',
    title: 'Roadway Compaction Crew & Pavement Finishing',
    caption: 'Civil engineering crew leveling wearing-course edge lines alongside paving machinery.',
    fit: 'cover',
  },
  {
    id: 'asphalt-roller',
    src: '/assets/aistudio/4_e0a2abb1.jpg',
    figure: 'Fig. 14',
    kicker: 'Highway Works · Bituminous Surfacing',
    title: 'Vibratory Roller Asphalt Compaction & Survey Control',
    caption: 'Twin-drum compaction of freshly laid bituminous surfacing with grade verification.',
    fit: 'cover',
  },
  {
    id: 'completed-highway',
    src: '/assets/aistudio/5_3dbb6901.jpg',
    figure: 'Fig. 15',
    kicker: 'Completed Corridor · Surface & Signage',
    title: 'Finished Two-Lane All-Weather Trunk Highway',
    caption: 'Completed asphalt carriageway with thermoplastic lane markings and safety signage.',
    fit: 'cover',
  },
  {
    id: 'urban-widening',
    src: '/assets/aistudio/6_0b06f7b8.jpg',
    figure: 'Fig. 16',
    kicker: 'Corridor Expansion · Dual Carriageway Median',
    title: 'Peri-Urban Road Widening & Central Median Base',
    caption: 'Compacted central carriageway expansion flanked by active dual-direction transit lanes.',
    fit: 'cover',
  },
  {
    id: 'aerial-bridge-corridor',
    src: '/assets/aistudio/7_99ea573f.jpg',
    figure: 'Fig. 17',
    kicker: 'Aerial Survey · Regional Bridge & Corridor',
    title: 'Aerial Alignment of Bridge Crossing & Approach Embankment',
    caption: 'Overhead view of structural river crossing linking graded regional road approaches.',
    fit: 'cover',
  },
  {
    id: 'bridge-piers',
    src: '/assets/aistudio/8_42d7e0e6.jpg',
    figure: 'Fig. 18',
    kicker: 'Structural Civil Works · River Viaduct',
    title: 'Reinforced Concrete Bridge Piers & Abutment Formwork',
    caption: 'Cast-in-situ concrete bridge piers, crossheads, and falsework staging at crossing site.',
    fit: 'cover',
  },
];

export const PROJECT_SITE_GALLERY_IDS: Record<string, string> = {
  'EAC-CON-01': 'urban-widening',
  'EAC-CON-02': 'aggregate-paving',
  'EAC-CON-03': 'bridge-piers',
  'EAC-CON-04': 'completed-highway',
  'EAC-CON-05': 'aerial-bridge-corridor',
  'EAC-CON-06': 'road-grader',
};

export const CORRIDOR_GALLERY_IDS = [
  'road-grader',
  'aggregate-paving',
  'crew-subbase',
  'asphalt-roller',
  'completed-highway',
  'urban-widening',
  'aerial-bridge-corridor',
  'bridge-piers',
] as const;

export const TENDER_BRIEF = {
  tenderCode: 'TENDER / NO 2220/ BATCH.160/2023/FAO',
  roleTitle: 'Project Director — Trust Fund Project E.A.C.',
  engagement: 'Regional Directorate Appointment',
  businessHours: 'Mon – Fri · 08:00 – 17:00 EAT',
  sector: 'Construction Sector',
  dutyStation: 'Nairobi, Kenya (with EAC Partner State Travel)',
  administeringOffice: 'F.A.O. Zonal Office Nairobi – Kenya',
  sponsorAttribution: 'An NGO Sponsored F.A.O. Zonal Office Nairobi – Kenya',
  portalUrl: 'https://www.trustfundproject.com',
  contactEmail: 'info@trustfundproject.com',
  phone: '+254785219636',
  poBox: 'P.O.BOX 8016 NAIROBI-KENYA',
  summaryLead:
    'The Trust Fund Project E.A.C., operating under the sponsorship framework of the F.A.O. Zonal Office Nairobi – Kenya, oversees civil engineering, regional housing, water infrastructure, and agro-logistics construction works across East African Community Partner States.',
  mandatePillars: [
    {
      index: '01',
      title: 'Regional Capital Governance & Fiduciary Oversight',
      description:
        'Direct end-to-end budget allocation, tranche disbursements, and independent audit readiness across donor-backed construction corridors in Kenya, Tanzania, Uganda, Rwanda, Burundi, South Sudan, and DR Congo.',
    },
    {
      index: '02',
      title: 'Civil Engineering & Contractor Procurement Standards',
      description:
        'Enforce FIDIC-aligned tendering, structural quality assurance, environmental and social safeguards, and milestone verification before certifying interim payment certificates.',
    },
    {
      index: '03',
      title: 'Inter-Governmental & Zonal Office Liaison',
      description:
        'Coordinate seamlessly with the Nairobi Zonal Office, national ministries of public works, municipal authorities, and NGO co-financing partners to eliminate right-of-way and customs bottlenecks.',
    },
    {
      index: '04',
      title: 'Resilient Agro-Logistics & Water Infrastructure Delivery',
      description:
        'Prioritize climate-resilient grain aggregation hubs, feeder road bridges, and irrigation conveyance works that strengthen regional food security across EAC corridors.',
    },
  ],
  eligibilityCriteria: [
    'Advanced degree in Civil Engineering, Construction Management, Infrastructure Finance, or a closely related discipline.',
    'Minimum 12 years of progressive leadership on multilateral, NGO-sponsored, or donor-funded construction programmes across East Africa.',
    'Demonstrated mastery of FIDIC contract administration, procurement compliance, and multi-million-dollar trust fund accounting.',
    'Active registration with a recognized engineering or project management statutory body (EBK, ERB, or international equivalent).',
    'Full-time availability anchored at the Nairobi Zonal Office with capacity for frequent field inspections across EAC Partner States.',
  ],
  procurementSchedule: [
    {
      phase: 'Phase 01',
      milestone: 'Official Notice Publication & Dossier Release',
      window: 'Batch 160 · Open Window',
      detail: 'Terms of reference and regional construction schedule available via portal.',
    },
    {
      phase: 'Phase 02',
      milestone: 'Candidate Applications & Construction Bid Submissions',
      window: 'Rolling Evaluation',
      detail: 'Electronic dossiers receive instant verifiable TFP-2220 reference receipts.',
    },
    {
      phase: 'Phase 03',
      milestone: 'Technical Panel Shortlisting & Credential Audit',
      window: 'Zonal Office Review',
      detail: 'Nairobi Zonal Office procurement board verifies statutory and financial standing.',
    },
    {
      phase: 'Phase 04',
      milestone: 'Appointment & Site Handover Mobilization',
      window: 'Full-Time Induction',
      detail: 'Contract execution and direct assumption of EAC Construction Sector portfolio.',
    },
  ],
} as const;

export const BASELINE_PROJECTS_INPUT: ProjectDraftInput[] = [
  {
    code: 'EAC-CON-01',
    title: 'Athi River Regional Grain & Cold-Chain Logistics Hub',
    country: 'Kenya',
    location: 'Machakos / Nairobi Corridor',
    sectorCategory: 'Agricultural Logistics',
    status: 'Active Works',
    allocatedBudgetUsd: 14800000,
    disbursedUsd: 9620000,
    completionPercent: 68,
    contractorName: 'Rift Valley Civil & Steel Consortium',
    targetCompletionDate: 'Q3 2027',
    summary:
      'Construction of six reinforced-concrete grain silos, temperature-controlled produce bays, and heavy-axle weighbridge aprons serving eastern Kenya and cross-border EAC transit.',
  },
  {
    code: 'EAC-CON-02',
    title: 'Kagera Basin Irrigation Conveyance & Embankment Works',
    country: 'Tanzania',
    location: 'Bukoba / Kagera Zone',
    sectorCategory: 'Water Infrastructure',
    status: 'Active Works',
    allocatedBudgetUsd: 11250000,
    disbursedUsd: 7875000,
    completionPercent: 74,
    contractorName: 'Lake Victoria Hydro-Engineering Ltd',
    targetCompletionDate: 'Q2 2027',
    summary:
      'Concrete-lined primary conveyance canals, spillway control gates, and 18 km of terraced embankment stabilization supporting 4,200 hectares of smallholder agriculture.',
  },
  {
    code: 'EAC-CON-03',
    title: 'Malaba–Tororo Cross-Border Feeder Bridge & Customs Yard',
    country: 'Uganda',
    location: 'Tororo / Malaba Border',
    sectorCategory: 'Civil Works',
    status: 'Active Works',
    allocatedBudgetUsd: 19400000,
    disbursedUsd: 10282000,
    completionPercent: 52,
    contractorName: 'East African Structural Works JV',
    targetCompletionDate: 'Q4 2027',
    summary:
      'Dual-span prestressed concrete river viaduct, heavy freight staging apron, and solar-powered inspection canopies designed to cut agricultural freight dwell times.',
  },
  {
    code: 'EAC-CON-04',
    title: 'Nyagatare Rural Feeder Roads & Culvert Rehabilitation',
    country: 'Rwanda',
    location: 'Eastern Province',
    sectorCategory: 'Rural Roads',
    status: 'Completed',
    allocatedBudgetUsd: 6850000,
    disbursedUsd: 6790000,
    completionPercent: 100,
    contractorName: 'Kigali Civil Surfaces Co.',
    targetCompletionDate: 'Completed Q4 2026',
    summary:
      'All-weather double bituminous surface treatment across 42 km of farm-to-market access corridors including 19 box culverts and roadside drainage channels.',
  },
  {
    code: 'EAC-CON-05',
    title: 'Gitega Regional Cooperative Storage & Seed Testing Complex',
    country: 'Burundi',
    location: 'Gitega Central Plateau',
    sectorCategory: 'Public Facilities',
    status: 'Procurement',
    allocatedBudgetUsd: 5400000,
    disbursedUsd: 810000,
    completionPercent: 14,
    contractorName: 'Zonal Procurement Evaluation Panel',
    targetCompletionDate: 'Q1 2028',
    summary:
      'Structural works package comprising climate-resilient warehouse bays, quality assurance laboratory wing, and rainwater harvesting cisterns. Tender evaluation underway.',
  },
  {
    code: 'EAC-CON-06',
    title: 'Nimule–Juba Agro-Supply Corridor Borehole & Road Causeway',
    country: 'South Sudan',
    location: 'Eastern Equatoria',
    sectorCategory: 'Water Infrastructure',
    status: 'Procurement',
    allocatedBudgetUsd: 8900000,
    disbursedUsd: 1335000,
    completionPercent: 18,
    contractorName: 'Pre-Qualification Shortlist Stage',
    targetCompletionDate: 'Q2 2028',
    summary:
      'Raised concrete low-water causeways paired with 14 solar-pumped livestock and community water stations along the northern EAC humanitarian logistics spine.',
  },
];

export const BASELINE_PROJECTS_PREVIEW: ConstructionProject[] = BASELINE_PROJECTS_INPUT.map(
  (item, idx) => ({
    id: `baseline-${idx + 1}`,
    ...item,
    updatedByUid: 'baseline-reference',
    createdAtIso: '2026-11-15T08:00:00.000Z',
    updatedAtIso: '2026-12-01T10:30:00.000Z',
    isBaselinePreview: true,
  })
);
