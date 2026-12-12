import { ProjectStatus } from '../types/portal';

export type Language = 'en' | 'sw' | 'fr';

export const LANGUAGE_OPTIONS: { code: Language; label: string; shortLabel: string }[] = [
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'sw', label: 'Kiswahili', shortLabel: 'SW' },
  { code: 'fr', label: 'Français', shortLabel: 'FR' },
];

export interface PortalTranslations {
  brandName: string;
  nav: {
    overview: string;
    projects: string;
    workspace: string;
    viewLedger: string;
    openMenu: string;
    closeMenu: string;
  };
  footer: {
    orgTitle: string;
    sponsorAttribution: string;
    light: string;
    dark: string;
    themeAria: string;
    languageAria: string;
  };
  statuses: Record<ProjectStatus, string>;
  overview: {
    printSubtitle: string;
    sector: string;
    eacLabel: string;
    heroTitle: string;
    heroLead: string;
    exploreProjects: string;
    directorWorkspace: string;
    printOverview: string;
    heroAlt: string;
    heroFallbackTitle: string;
    heroFallbackSubtitle: string;
    heroCaption: string;
    strip: {
      directorateLabel: string;
      directorateValue: string;
      dutyHoursLabel: string;
      dutyStation: string;
      businessHoursValue: string;
      portfolioLabel: string;
      regionalWorksSuffix: string;
      portalLabel: string;
    };
    authority: {
      eyebrow: string;
      name: string;
      sectorMandateLabel: string;
      sectorMandateValue: string;
      businessHoursLabel: string;
      weekendClosed: string;
      officialPortalLabel: string;
      jurisdictionLabel: string;
      jurisdictionValue: string;
    };
    gallery: {
      eyebrow: string;
      heading: string;
      viewFullLedger: string;
      closePreview: string;
    };
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    baselineBadge: string;
    managePortfolio: string;
    kpis: {
      totalAllocation: string;
      acrossPackages: (count: number) => string;
      disbursedToDate: string;
      utilizationRatio: (pct: number) => string;
      activeSites: string;
      activeSupervision: string;
      avgCompletion: string;
      weightedPortfolio: string;
    };
    filters: {
      allProjects: string;
      allStates: string;
      searchPlaceholder: string;
      emptyTitle: string;
      emptyBody: string;
      resetFilters: string;
    };
    table: {
      code: string;
      projectSector: string;
      partnerState: string;
      status: string;
      allocatedUsd: string;
      disbursedUsd: string;
      progress: string;
      handover: string;
    };
    drawer: {
      closeLabel: string;
      allocatedBudget: string;
      capitalDisbursed: string;
      physicalCompletion: string;
      executionStatus: string;
      sectorCategory: string;
      corridorLocality: string;
      leadContractor: string;
      targetHandover: string;
      lastUpdated: string;
      technicalScope: string;
      updateInWorkspace: string;
      siteDocumentation: string;
    };
    sitePhotos: {
      eyebrow: string;
      heading: string;
      closePreview: string;
    };
  };
  workspace: {
    verifying: string;
    officeName: string;
    signInTitle: string;
    signInBody: string;
    signInButton: string;
    returnOverview: string;
    authRequiredTitle: string;
    authRequiredBody: (email: string) => string;
    userUidLabel: string;
    authAdminHint: (adminEmail: string) => string;
    viewEacProjects: string;
    signOut: string;
    authorizedSession: string;
    oversightHeading: string;
    tabs: {
      portfolio: (count: number) => string;
      access: string;
    };
    dismiss: string;
    portfolioSection: {
      heading: string;
      baselineNotice: string;
      liveNotice: string;
      publishBaseline: string;
      publishingBaseline: string;
      addPackage: string;
      editPackage: (code: string) => string;
      newPackage: string;
      cancel: string;
      codeLabel: string;
      titleLabel: string;
      stateLabel: string;
      locationLabel: string;
      sectorLabel: string;
      statusLabel: string;
      allocatedLabel: string;
      disbursedLabel: string;
      completionLabel: string;
      contractorLabel: string;
      handoverLabel: string;
      summaryLabel: string;
      savePackage: string;
      savingPackage: string;
      tableCode: string;
      tableTitle: string;
      tableStatus: string;
      tableAllocated: string;
      tableProgress: string;
      tableActions: string;
    };
    accessSection: {
      heading: string;
      subtitle: string;
      uidLabel: string;
      uidPlaceholder: string;
      emailLabel: string;
      roleLabel: string;
      roleOfficer: string;
      roleDirector: string;
      grantAccess: string;
      granting: string;
      registryHeading: string;
      primaryDirectorNote: string;
      directorBadge: string;
    };
  };
  galleryItems: Record<
    string,
    {
      kicker: string;
      title: string;
      caption: string;
    }
  >;
}

const EN: PortalTranslations = {
  brandName: 'Trust Fund Project',
  nav: {
    overview: 'Field Portfolio',
    projects: 'EAC Projects',
    workspace: 'Director Workspace',
    viewLedger: 'View Budget Ledger',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  footer: {
    orgTitle: 'PROJECT — TRUST FUND PROJECT',
    sponsorAttribution: 'An NGO Sponsored F.A.O. Zonal Office Nairobi – Kenya',
    light: 'Light',
    dark: 'Dark',
    themeAria: 'Color theme switcher',
    languageAria: 'Language selector',
  },
  statuses: {
    Completed: 'Completed',
    Procurement: 'Procurement',
    'Active Works': 'Active Works',
  },
  overview: {
    printSubtitle: 'Construction Sector Overview',
    sector: 'Construction Sector',
    eacLabel: 'East African Community',
    heroTitle: 'Project Director — Trust Fund Project E.A.C.',
    heroLead:
      'The Trust Fund Project E.A.C., operating under the sponsorship framework of the F.A.O. Zonal Office Nairobi – Kenya, oversees civil engineering, regional housing, water infrastructure, and agro-logistics construction works across East African Community Partner States.',
    exploreProjects: 'Explore EAC Projects',
    directorWorkspace: 'Director Workspace',
    printOverview: 'Print Overview',
    heroAlt: 'Aerial view of planned Trust Fund Project construction housing estate across East Africa',
    heroFallbackTitle: 'EAC Regional Housing & Civil Works',
    heroFallbackSubtitle: 'Trust Fund Project Construction Sector Portfolio',
    heroCaption:
      'Fig. 1 — Aerial view of regional staff housing & civil infrastructure development, Construction Sector Mandate.',
    strip: {
      directorateLabel: 'Programme Directorate',
      directorateValue: 'Trust Fund Project E.A.C.',
      dutyHoursLabel: 'Duty Station & Business Hours',
      dutyStation: 'Nairobi, Kenya',
      businessHoursValue: 'Mon – Fri · 08:00 – 17:00 EAT',
      portfolioLabel: 'EAC Construction Portfolio',
      regionalWorksSuffix: 'Regional Works',
      portalLabel: 'Zonal Office Portal',
    },
    authority: {
      eyebrow: 'Administering Authority',
      name: 'PROJECT — TRUST FUND PROJECT',
      sectorMandateLabel: 'Sector Mandate',
      sectorMandateValue: 'Construction Sector',
      businessHoursLabel: 'Business Hours',
      weekendClosed: 'Sat – Sun · Closed',
      officialPortalLabel: 'Official Portal',
      jurisdictionLabel: 'Regional Jurisdiction',
      jurisdictionValue: 'East African Community (E.A.C.)',
    },
    gallery: {
      eyebrow: 'Active Regional Works',
      heading: 'EAC Construction Sector Field Portfolio',
      viewFullLedger: 'View Full Budget Ledger',
      closePreview: 'Close photo preview',
    },
  },
  projects: {
    eyebrow: 'Trust Fund Project E.A.C. · Construction Sector',
    heading: 'EAC Construction Portfolio & Budget Ledger',
    subtitle:
      'Regional capital allocations, physical milestone progress, and contractor standing overseen by the Project Director under the F.A.O. Zonal Office Nairobi – Kenya.',
    baselineBadge: 'Reference Schedule · Baseline Data',
    managePortfolio: 'Manage Portfolio',
    kpis: {
      totalAllocation: 'Total Trust Fund Allocation',
      acrossPackages: (count) => `Across ${count} regional packages`,
      disbursedToDate: 'Disbursed Capital to Date',
      utilizationRatio: (pct) => `${pct}% utilization ratio`,
      activeSites: 'Active Construction Sites',
      activeSupervision: 'Under active engineering supervision',
      avgCompletion: 'Average Physical Completion',
      weightedPortfolio: 'Weighted across portfolio works',
    },
    filters: {
      allProjects: 'All Projects',
      allStates: 'All EAC Partner States',
      searchPlaceholder: 'Search code, site, contractor...',
      emptyTitle: 'No matching EAC construction projects',
      emptyBody: 'Adjust your status or Partner State filters to view active construction works.',
      resetFilters: 'Reset Filters',
    },
    table: {
      code: 'Code',
      projectSector: 'Project & Sector',
      partnerState: 'Partner State',
      status: 'Status',
      allocatedUsd: 'Allocated (USD)',
      disbursedUsd: 'Disbursed (USD)',
      progress: 'Progress',
      handover: 'Handover',
    },
    drawer: {
      closeLabel: 'Close project details',
      allocatedBudget: 'Allocated Budget',
      capitalDisbursed: 'Capital Disbursed',
      physicalCompletion: 'Physical Works Completion',
      executionStatus: 'Execution Status',
      sectorCategory: 'Sector Category',
      corridorLocality: 'Corridor / Locality',
      leadContractor: 'Lead Contractor / Stage',
      targetHandover: 'Target Handover',
      lastUpdated: 'Last Ledger Update',
      technicalScope: 'Technical Scope & Deliverables',
      updateInWorkspace: 'Update in Director Workspace',
      siteDocumentation: 'Site Field Photography',
    },
    sitePhotos: {
      eyebrow: 'Civil & Road Corridor Works',
      heading: 'Project Site Progress & Field Photography',
      closePreview: 'Close photo preview',
    },
  },
  workspace: {
    verifying: 'Verifying Zonal Office credentials...',
    officeName: 'F.A.O. Zonal Office Nairobi – Kenya',
    signInTitle: 'Project Director & Zonal Workspace',
    signInBody:
      'Sign in with your authorized Zonal Office Google account to manage EAC Construction Sector capital allocations, milestone progress, and regional project packages.',
    signInButton: 'Sign in with Google',
    returnOverview: 'Return to Field Portfolio',
    authRequiredTitle: 'Zonal Office Authorization Required',
    authRequiredBody: (email) =>
      `You are signed in as ${email}, which does not currently hold Zonal Office Director or Officer permissions.`,
    userUidLabel: 'User UID',
    authAdminHint: (adminEmail) =>
      `Authorized administrator (${adminEmail}) can grant officer access using the UID above in Zonal Office Access.`,
    viewEacProjects: 'View EAC Projects',
    signOut: 'Sign Out',
    authorizedSession: 'Authorized Session',
    oversightHeading: 'Project Director Oversight Workspace',
    tabs: {
      portfolio: (count) => `EAC Portfolio Manager (${count})`,
      access: 'Zonal Office Access',
    },
    dismiss: 'Dismiss',
    portfolioSection: {
      heading: 'EAC Construction Sector Packages',
      baselineNotice:
        'Currently displaying baseline reference schedule. Publish baseline records to Firestore or add new construction packages.',
      liveNotice: 'Live Firestore portfolio synchronized with the public EAC Projects ledger.',
      publishBaseline: 'Publish Baseline Portfolio to Firestore',
      publishingBaseline: 'Publishing Baseline...',
      addPackage: 'Add Construction Package',
      editPackage: (code) => `Edit Package ${code}`,
      newPackage: 'New EAC Construction Package',
      cancel: 'Cancel',
      codeLabel: 'Project Code *',
      titleLabel: 'Project Title *',
      stateLabel: 'Partner State *',
      locationLabel: 'Location *',
      sectorLabel: 'Sector *',
      statusLabel: 'Status *',
      allocatedLabel: 'Allocated Budget (USD) *',
      disbursedLabel: 'Disbursed Capital (USD) *',
      completionLabel: 'Completion (%) *',
      contractorLabel: 'Lead Contractor / Stage *',
      handoverLabel: 'Target Handover *',
      summaryLabel: 'Technical Scope & Deliverables *',
      savePackage: 'Save Construction Package',
      savingPackage: 'Saving Package...',
      tableCode: 'Code',
      tableTitle: 'Title',
      tableStatus: 'Status',
      tableAllocated: 'Allocated',
      tableProgress: 'Progress',
      tableActions: 'Actions',
    },
    accessSection: {
      heading: 'Authorize Zonal Office Staff',
      subtitle:
        'Add verified Nairobi Zonal Office staff by their Firebase User UID to grant portfolio governance permissions.',
      uidLabel: 'Firebase UID *',
      uidPlaceholder: 'Enter user UID',
      emailLabel: 'Staff Email *',
      roleLabel: 'Role *',
      roleOfficer: 'Programme Officer',
      roleDirector: 'Project Director',
      grantAccess: 'Grant Access',
      granting: 'Authorizing...',
      registryHeading: 'Authorized Zonal Office Registry',
      primaryDirectorNote: 'Primary Bootstrapped Zonal Office Director',
      directorBadge: 'Director',
    },
  },
  galleryItems: {
    'nyumba-za-watumishi': {
      kicker: 'EAC Housing Estate · Civil & Residential Works',
      title: 'Staff Quarters & Planned Residential Cluster',
      caption: 'Completed staff housing units with graded estate access roads and perimeter drainage.',
    },
    'structural-columns': {
      kicker: 'Multi-Storey Works · Structural Concrete',
      title: 'Upper-Deck Column Formwork & Colonnade Framing',
      caption: 'Reinforced concrete column risers, timber bracing, and finished ground colonnade.',
    },
    'campus-compound': {
      kicker: 'Institutional Complex · Public Facilities',
      title: 'Regional Training & Institutional Hall Compound',
      caption: 'Multi-wing institutional facility and auxiliary staff housing blocks on graded grounds.',
    },
    'mastery-campus': {
      kicker: 'Education & Public Works · Civil Infrastructure',
      title: 'Elevated Walkway & Institutional Wing Handover',
      caption: 'Completed two-storey institutional wings linked by an elevated covered skyway.',
    },
    'roof-trusses': {
      kicker: 'Residential Build · Masonry & Timber Roofing',
      title: 'Timber Truss Erection & Stone-Coated Roof Tiling',
      caption: 'Load-bearing masonry superstructure fitted with treated timber trusses and roof tiles.',
    },
    'nyumba-manyara': {
      kicker: 'Double-Storey Quarters · Superstructure',
      title: 'Two-Storey Staff Residence Block Construction',
      caption: 'Multi-level masonry block construction with pitched steel roofing and site earthworks.',
    },
    'interior-finishing': {
      kicker: 'Interior Finishing · Plaster & Gypsum Ceiling',
      title: 'Recessed Ceiling Moulding & Interior Wall Finishing',
      caption: 'Multi-tier ceiling installation, arched window framing, and interior surface coating.',
    },
    'exterior-render': {
      kicker: 'Architectural Elevation · Completed Facade',
      title: 'Contemporary Residence & Paved Forecourt Elevation',
      caption: 'Modernist parapet facade, stone-clad pillar detailing, and interlocking block paving.',
    },
    'floor-plan-blueprint': {
      kicker: 'Technical Drawing · Architectural Blueprint',
      title: 'Standard 4-Bedroom Residence & Carport Floor Plan',
      caption: 'Dimensioned layout covering living, dining, kitchen, store, bedrooms, and service quarters.',
    },
    'road-grader': {
      kicker: 'Rural Roads · Earthworks & Sub-Grade Grading',
      title: 'Motor Grader Corridor Profiling & Site Inspection',
      caption: 'Heavy motor grader shaping rural feeder alignment under field engineering supervision.',
    },
    'aggregate-paving': {
      kicker: 'Rural Roads · Crushed Stone Base Course',
      title: 'Mechanical Paver Laying Aggregate Base Layer',
      caption: 'Precision aggregate spreading across prepared sub-base on regional logistics corridor.',
    },
    'crew-subbase': {
      kicker: 'Civil Works · Surface Preparation & Safety',
      title: 'Roadway Compaction Crew & Pavement Finishing',
      caption: 'Civil engineering crew leveling wearing-course edge lines alongside paving machinery.',
    },
    'asphalt-roller': {
      kicker: 'Highway Works · Bituminous Surfacing',
      title: 'Vibratory Roller Asphalt Compaction & Survey Control',
      caption: 'Twin-drum compaction of freshly laid bituminous surfacing with grade verification.',
    },
    'completed-highway': {
      kicker: 'Completed Corridor · Surface & Signage',
      title: 'Finished Two-Lane All-Weather Trunk Highway',
      caption: 'Completed asphalt carriageway with thermoplastic lane markings and safety signage.',
    },
    'urban-widening': {
      kicker: 'Corridor Expansion · Dual Carriageway Median',
      title: 'Peri-Urban Road Widening & Central Median Base',
      caption: 'Compacted central carriageway expansion flanked by active dual-direction transit lanes.',
    },
    'aerial-bridge-corridor': {
      kicker: 'Aerial Survey · Regional Bridge & Corridor',
      title: 'Aerial Alignment of Bridge Crossing & Approach Embankment',
      caption: 'Overhead view of structural river crossing linking graded regional road approaches.',
    },
    'bridge-piers': {
      kicker: 'Structural Civil Works · River Viaduct',
      title: 'Reinforced Concrete Bridge Piers & Abutment Formwork',
      caption: 'Cast-in-situ concrete bridge piers, crossheads, and falsework staging at crossing site.',
    },
  },
};

const SW: PortalTranslations = {
  brandName: 'Trust Fund Project',
  nav: {
    overview: 'Miradi ya Nyanjani',
    projects: 'Miradi ya EAC',
    workspace: 'Ofisi ya Mkurugenzi',
    viewLedger: 'Tazama Leja ya Bajeti',
    openMenu: 'Fungua menyu ya urambazaji',
    closeMenu: 'Funga menyu ya urambazaji',
  },
  footer: {
    orgTitle: 'PROJECT — TRUST FUND PROJECT',
    sponsorAttribution: 'Inafadhiliwa na NGO kupitia Ofisi ya Kanda ya F.A.O. Nairobi – Kenya',
    light: 'Mwanga',
    dark: 'Giza',
    themeAria: 'Kibadilishaji cha mandhari ya rangi',
    languageAria: 'Chagua lugha',
  },
  statuses: {
    Completed: 'Imekamilika',
    Procurement: 'Ununuzi',
    'Active Works': 'Ujenzi Unaendelea',
  },
  overview: {
    printSubtitle: 'Muhtasari wa Sekta ya Ujenzi',
    sector: 'Sekta ya Ujenzi',
    eacLabel: 'Jumuiya ya Afrika Mashariki',
    heroTitle: 'Mkurugenzi wa Mradi — Trust Fund Project E.A.C.',
    heroLead:
      'Mradi wa Trust Fund Project E.A.C., unaoendeshwa chini ya ufadhili wa Ofisi ya Kanda ya F.A.O. Nairobi – Kenya, unasimamia uhandisi wa kiraia, makazi ya kikanda, miundombinu ya maji, na ujenzi wa vituo vya kilimo katika Nchi Wanachama wa Jumuiya ya Afrika Mashariki.',
    exploreProjects: 'Chunguza Miradi ya EAC',
    directorWorkspace: 'Ofisi ya Mkurugenzi',
    printOverview: 'Chapisha Muhtasari',
    heroAlt: 'Mwonekano wa angani wa mradi wa makazi wa Trust Fund Project katika Afrika Mashariki',
    heroFallbackTitle: 'Makazi ya Kikanda na Kazi za Ujenzi za EAC',
    heroFallbackSubtitle: 'Kwingineko ya Sekta ya Ujenzi ya Trust Fund Project',
    heroCaption:
      'Kielelezo 1 — Mwonekano wa angani wa makazi ya wafanyakazi wa kikanda na maendeleo ya miundombinu ya kiraia.',
    strip: {
      directorateLabel: 'Idara ya Mpango',
      directorateValue: 'Trust Fund Project E.A.C.',
      dutyHoursLabel: 'Kituo cha Kazi na Saa za Kazi',
      dutyStation: 'Nairobi, Kenya',
      businessHoursValue: 'Jumatatu – Ijumaa · 08:00 – 17:00 EAT',
      portfolioLabel: 'Miradi ya Ujenzi ya EAC',
      regionalWorksSuffix: 'Kazi za Kikanda',
      portalLabel: 'Tovuti ya Ofisi ya Kanda',
    },
    authority: {
      eyebrow: 'Mamlaka ya Usimamizi',
      name: 'PROJECT — TRUST FUND PROJECT',
      sectorMandateLabel: 'Sekta ya Utendaji',
      sectorMandateValue: 'Sekta ya Ujenzi',
      businessHoursLabel: 'Saa za Kazi',
      weekendClosed: 'Jumamosi – Jumapili · Imefungwa',
      officialPortalLabel: 'Tovuti Rasmi',
      jurisdictionLabel: 'Eneo la Kikanda',
      jurisdictionValue: 'Jumuiya ya Afrika Mashariki (E.A.C.)',
    },
    gallery: {
      eyebrow: 'Kazi Zinazoendelea Kikanda',
      heading: 'Picha za Kazi za Sekta ya Ujenzi za EAC',
      viewFullLedger: 'Tazama Leja Kamili ya Bajeti',
      closePreview: 'Funga hakikisho la picha',
    },
  },
  projects: {
    eyebrow: 'Trust Fund Project E.A.C. · Sekta ya Ujenzi',
    heading: 'Miradi ya Ujenzi ya EAC na Leja ya Bajeti',
    subtitle:
      'Mgawanyo wa mitaji ya kikanda, maendeleo ya hatua za ujenzi, na hali ya wakandarasi chini ya usimamizi wa Mkurugenzi wa Mradi katika Ofisi ya Kanda ya F.A.O. Nairobi – Kenya.',
    baselineBadge: 'Ratiba ya Marejeleo · Data ya Awali',
    managePortfolio: 'Simamia Miradi',
    kpis: {
      totalAllocation: 'Jumla ya Mgao wa Mfuko wa Dhamana',
      acrossPackages: (count) => `Katika miradi ${count} ya kikanda`,
      disbursedToDate: 'Fedha Zilizotolewa Hadi Sasa',
      utilizationRatio: (pct) => `Matumizi ya ${pct}%`,
      activeSites: 'Maeneo ya Ujenzi Yanayoendelea',
      activeSupervision: 'Chini ya usimamizi wa kihandisi',
      avgCompletion: 'Wastani wa Kukamilika kwa Kazi',
      weightedPortfolio: 'Wastani wa miradi yote',
    },
    filters: {
      allProjects: 'Miradi Yote',
      allStates: 'Nchi Zote za EAC',
      searchPlaceholder: 'Tafuta msimbo, eneo, mkandarasi...',
      emptyTitle: 'Hakuna miradi ya ujenzi ya EAC inayolingana',
      emptyBody: 'Badilisha vichujio vya hali au nchi ili kuona miradi inayofanya kazi.',
      resetFilters: 'Weka Upya Vichujio',
    },
    table: {
      code: 'Msimbo',
      projectSector: 'Mradi na Sekta',
      partnerState: 'Nchi Mshirika',
      status: 'Hali',
      allocatedUsd: 'Bajeti (USD)',
      disbursedUsd: 'Imetolewa (USD)',
      progress: 'Maendeleo',
      handover: 'Makabidhiano',
    },
    drawer: {
      closeLabel: 'Funga maelezo ya mradi',
      allocatedBudget: 'Bajeti Iliyotengwa',
      capitalDisbursed: 'Fedha Zilizotolewa',
      physicalCompletion: 'Ukamilishaji wa Ujenzi',
      executionStatus: 'Hali ya Utekelezaji',
      sectorCategory: 'Aina ya Sekta',
      corridorLocality: 'Eneo / Ukanda',
      leadContractor: 'Mkandarasi Mkuu / Hatua',
      targetHandover: 'Tarehe ya Makabidhiano',
      lastUpdated: 'Sasisho la Mwisho la Leja',
      technicalScope: 'Upeo wa Kiufundi na Matokeo',
      updateInWorkspace: 'Sasisha katika Ofisi ya Mkurugenzi',
      siteDocumentation: 'Picha ya Eneo la Mradi',
    },
    sitePhotos: {
      eyebrow: 'Kazi za Barabara na Miundombinu',
      heading: 'Maendeleo ya Ujenzi na Picha za Maeneo ya Miradi',
      closePreview: 'Funga hakikisho la picha',
    },
  },
  workspace: {
    verifying: 'Inathibitisha vitambulisho vya Ofisi ya Kanda...',
    officeName: 'Ofisi ya Kanda ya F.A.O. Nairobi – Kenya',
    signInTitle: 'Ofisi ya Mkurugenzi wa Mradi na Kanda',
    signInBody:
      'Ingia ukitumia akaunti yako ya Google iliyoidhinishwa na Ofisi ya Kanda ili kusimamia bajeti za Sekta ya Ujenzi ya EAC, maendeleo ya miradi, na vifurushi vya kikanda.',
    signInButton: 'Ingia na Google',
    returnOverview: 'Rudi kwenye Miradi ya Nyanjani',
    authRequiredTitle: 'Idhini ya Ofisi ya Kanda Inahitajika',
    authRequiredBody: (email) =>
      `Umeingia kama ${email}, ambayo kwa sasa haina ruhusa ya Mkurugenzi au Afisa wa Ofisi ya Kanda.`,
    userUidLabel: 'Kitambulisho cha Mtumiaji (UID)',
    authAdminHint: (adminEmail) =>
      `Msimamizi aliyeidhinishwa (${adminEmail}) anaweza kutoa ruhusa kwa kutumia UID iliyo hapo juu katika Ufikiaji wa Ofisi ya Kanda.`,
    viewEacProjects: 'Tazama Miradi ya EAC',
    signOut: 'Ondoka',
    authorizedSession: 'Kikao Kilichoidhinishwa',
    oversightHeading: 'Kituo cha Usimamizi cha Mkurugenzi wa Mradi',
    tabs: {
      portfolio: (count) => `Usimamizi wa Miradi ya EAC (${count})`,
      access: 'Ufikiaji wa Ofisi ya Kanda',
    },
    dismiss: 'Funga',
    portfolioSection: {
      heading: 'Vifurushi vya Sekta ya Ujenzi vya EAC',
      baselineNotice:
        'Kwa sasa inaonyesha ratiba ya marejeleo ya awali. Chapisha rekodi za awali kwenye Firestore au ongeza miradi mipya.',
      liveNotice: 'Kwingineko ya moja kwa moja ya Firestore iliyosawazishwa na leja ya umma ya EAC.',
      publishBaseline: 'Chapisha Miradi ya Awali kwenye Firestore',
      publishingBaseline: 'Inachapisha...',
      addPackage: 'Ongeza Mradi wa Ujenzi',
      editPackage: (code) => `Hariri Mradi ${code}`,
      newPackage: 'Mradi Mpya wa Ujenzi wa EAC',
      cancel: 'Ghairi',
      codeLabel: 'Msimbo wa Mradi *',
      titleLabel: 'Jina la Mradi *',
      stateLabel: 'Nchi Mshirika *',
      locationLabel: 'Mahali *',
      sectorLabel: 'Sekta *',
      statusLabel: 'Hali *',
      allocatedLabel: 'Bajeti Iliyotengwa (USD) *',
      disbursedLabel: 'Fedha Zilizotolewa (USD) *',
      completionLabel: 'Ukamilishaji (%) *',
      contractorLabel: 'Mkandarasi Mkuu / Hatua *',
      handoverLabel: 'Makabidhiano Yanayotarajiwa *',
      summaryLabel: 'Upeo wa Kiufundi na Matokeo *',
      savePackage: 'Hifadhi Mradi wa Ujenzi',
      savingPackage: 'Inahifadhi...',
      tableCode: 'Msimbo',
      tableTitle: 'Jina',
      tableStatus: 'Hali',
      tableAllocated: 'Bajeti',
      tableProgress: 'Maendeleo',
      tableActions: 'Vitendo',
    },
    accessSection: {
      heading: 'Idhinisha Wafanyakazi wa Ofisi ya Kanda',
      subtitle:
        'Ongeza wafanyakazi waliothibitishwa wa Ofisi ya Kanda ya Nairobi kwa kutumia Firebase UID ili kuwapa ruhusa za usimamizi.',
      uidLabel: 'Firebase UID *',
      uidPlaceholder: 'Weka UID ya mtumiaji',
      emailLabel: 'Barua pepe ya Mfanyakazi *',
      roleLabel: 'Wadhifa *',
      roleOfficer: 'Afisa wa Mpango',
      roleDirector: 'Mkurugenzi wa Mradi',
      grantAccess: 'Toa Ruhusa',
      granting: 'Inaidhinisha...',
      registryHeading: 'Orodha ya Wafanyakazi Walioidhinishwa',
      primaryDirectorNote: 'Mkurugenzi Mkuu wa Awali wa Ofisi ya Kanda',
      directorBadge: 'Mkurugenzi',
    },
  },
  galleryItems: {
    'nyumba-za-watumishi': {
      kicker: 'Makazi ya EAC · Kazi za Kiraia na Makazi',
      title: 'Nyumba za Watumishi na Eneo la Makazi Lililopangwa',
      caption: 'Nyumba za watumishi zilizokamilika pamoja na barabara za ndani na mifereji ya maji.',
    },
    'structural-columns': {
      kicker: 'Ujenzi wa Ghorofa · Zege Imara',
      title: 'Uundaji wa Nguzo za Ghorofa ya Juu na Ukumbi wa Nguzo',
      caption: 'Nguzo za zege zenye nondo, mihimili ya mbao, na ukumbi wa chini uliokamilika.',
    },
    'campus-compound': {
      kicker: 'Majengo ya Taasisi · Vituo vya Umma',
      title: 'Ukumbi wa Mafunzo ya Kikanda na Eneo la Taasisi',
      caption: 'Majengo ya kitaasisi yenye kumbi nyingi na nyumba za watumishi kwenye uwanja uliotayarishwa.',
    },
    'mastery-campus': {
      kicker: 'Elimu na Kazi za Umma · Miundombinu',
      title: 'Daraja la Juu la Waenda kwa Miguu na Majengo ya Taasisi',
      caption: 'Majengo ya ghorofa mbili yaliyounganishwa na daraja la juu lenye paa.',
    },
    'roof-trusses': {
      kicker: 'Ujenzi wa Makazi · Uashi na Kuezeka',
      title: 'Ufungaji wa Kenchi za Mbao na Vigae vya Paa',
      caption: 'Kuta imara za mawe na matofali zilizowekewa mbao zilizotibiwa na vigae vya paa.',
    },
    'nyumba-manyara': {
      kicker: 'Makazi ya Ghorofa Mbili · Muundo Mkuu',
      title: 'Ujenzi wa Jengo la Ghorofa Mbili la Makazi ya Wafanyakazi',
      caption: 'Ujenzi wa ghorofa kwa matofali, paa la chuma, na usawazishaji wa ardhi.',
    },
    'interior-finishing': {
      kicker: 'Umaliziaji wa Ndani · Plasta na Dari ya Gypsum',
      title: 'Upambaji wa Dari na Umaliziaji wa Kuta za Ndani',
      caption: 'Dari ya ngazi nyingi, fremu za madirisha yenye matao, na upakaji rangi wa ndani.',
    },
    'exterior-render': {
      kicker: 'Mwonekano wa Nje · Mbele ya Jengo Iliyokamilika',
      title: 'Makazi ya Kisasa na Uwanja wa Mawe Yaliyopangwa',
      caption: 'Uso wa kisasa wa jengo, nguzo zilizopambwa kwa mawe, na barabara ya vigae vya mawe.',
    },
    'floor-plan-blueprint': {
      kicker: 'Mchoro wa Kiufundi · Ramani ya Usanifu',
      title: 'Mpangilio wa Nyumba ya Vyumba 4 vya Kulala na Karakana',
      caption: 'Mchoro wenye vipimo vya sebule, chumba cha kulia, jiko, stoo, vyumba vya kulala, na bafu.',
    },
    'road-grader': {
      kicker: 'Barabara za Vijijini · Kuchonga na Kusawazisha',
      title: 'Greda Likisawazisha Njia ya Barabara Chini ya Ukaguzi',
      caption: 'Greda zito likitengeneza njia ya barabara chini ya usimamizi wa wahandisi.',
    },
    'aggregate-paving': {
      kicker: 'Barabara za Vijijini · Tabaka la Kokoto',
      title: 'Mashine ya Kuweka Kokoto Kwenye Msingi wa Barabara',
      caption: 'Uwekaji sahihi wa kokoto juu ya tabaka la chini katika ukanda wa usafirishaji.',
    },
    'crew-subbase': {
      kicker: 'Kazi za Kiraia · Maandalizi ya Uso wa Barabara',
      title: 'Timu ya Ujenzi Ikimalizia Kingo za Barabara',
      caption: 'Wafanyakazi wa uhandisi wakisawazisha kingo za barabara pamoja na mitambo ya lami.',
    },
    'asphalt-roller': {
      kicker: 'Barabara Kuu · Kuweka Lami',
      title: 'Rola ya Kuteleza Ikikandamiza Lami Mpya',
      caption: 'Ukandamizaji wa lami mpya pamoja na ukaguzi wa vipimo vya mwinuko.',
    },
    'completed-highway': {
      kicker: 'Ukanda Uliokamilika · Lami na Alama',
      title: 'Barabara Kuu ya Njia Mbili Iliyokamilika',
      caption: 'Barabara ya lami iliyokamilika ikiwa na alama za mistari na vibao vya usalama.',
    },
    'urban-widening': {
      kicker: 'Upanuzi wa Barabara · Njia Mbili',
      title: 'Upanuzi wa Barabara ya Mjini na Msingi wa Kati',
      caption: 'Upanuzi wa barabara ya kati kati ya njia zinazotumika pande zote mbili.',
    },
    'aerial-bridge-corridor': {
      kicker: 'Picha ya Angani · Daraja na Barabara',
      title: 'Mwonekano wa Angani wa Daraja na Njia za Kuingia',
      caption: 'Mwonekano wa juu wa daraja linalounganisha barabara za kikanda zilizosawazishwa.',
    },
    'bridge-piers': {
      kicker: 'Miundombinu Mikubwa · Nguzo za Daraja',
      title: 'Nguzo za Zege za Daraja na Miundo ya Kiegemeo',
      caption: 'Nguzo za zege zilizojengwa eneo la mradi pamoja na viunzi vya kuhimili daraja.',
    },
  },
};

const FR: PortalTranslations = {
  brandName: 'Trust Fund Project',
  nav: {
    overview: 'Portfolio de terrain',
    projects: 'Projets CAE',
    workspace: 'Espace Directeur',
    viewLedger: 'Consulter le budget',
    openMenu: 'Ouvrir le menu de navigation',
    closeMenu: 'Fermer le menu de navigation',
  },
  footer: {
    orgTitle: 'PROJECT — TRUST FUND PROJECT',
    sponsorAttribution: 'Bureau zonal F.A.O. parrainé par une ONG à Nairobi – Kenya',
    light: 'Clair',
    dark: 'Sombre',
    themeAria: 'Sélecteur de thème de couleur',
    languageAria: 'Sélecteur de langue',
  },
  statuses: {
    Completed: 'Achevé',
    Procurement: 'Passation',
    'Active Works': 'Travaux en cours',
  },
  overview: {
    printSubtitle: 'Aperçu du secteur de la construction',
    sector: 'Secteur de la construction',
    eacLabel: "Communauté d'Afrique de l'Est",
    heroTitle: 'Directeur de Projet — Trust Fund Project E.A.C.',
    heroLead:
      "Le Trust Fund Project E.A.C., opérant sous le parrainage du Bureau zonal F.A.O. de Nairobi – Kenya, supervise les travaux de génie civil, de logements régionaux, d'infrastructures hydrauliques et d'agro-logistique dans les États partenaires de la Communauté d'Afrique de l'Est.",
    exploreProjects: 'Explorer les projets CAE',
    directorWorkspace: 'Espace Directeur',
    printOverview: "Imprimer l'aperçu",
    heroAlt: "Vue aérienne d'un lotissement résidentiel du Trust Fund Project en Afrique de l'Est",
    heroFallbackTitle: 'Logements régionaux et travaux de génie civil CAE',
    heroFallbackSubtitle: 'Portefeuille du secteur construction Trust Fund Project',
    heroCaption:
      "Fig. 1 — Vue aérienne des logements du personnel régional et des infrastructures civiles, secteur de la construction.",
    strip: {
      directorateLabel: 'Direction du programme',
      directorateValue: 'Trust Fund Project E.A.C.',
      dutyHoursLabel: "Lieu d'affectation & Horaires",
      dutyStation: 'Nairobi, Kenya',
      businessHoursValue: 'Lun – Ven · 08:00 – 17:00 EAT',
      portfolioLabel: 'Portefeuille construction CAE',
      regionalWorksSuffix: 'Chantiers régionaux',
      portalLabel: 'Portail du bureau zonal',
    },
    authority: {
      eyebrow: 'Autorité administrante',
      name: 'PROJECT — TRUST FUND PROJECT',
      sectorMandateLabel: 'Mandat sectoriel',
      sectorMandateValue: 'Secteur de la construction',
      businessHoursLabel: "Horaires d'ouverture",
      weekendClosed: 'Sam – Dim · Fermé',
      officialPortalLabel: 'Portail officiel',
      jurisdictionLabel: 'Juridiction régionale',
      jurisdictionValue: "Communauté d'Afrique de l'Est (E.A.C.)",
    },
    gallery: {
      eyebrow: 'Travaux régionaux actifs',
      heading: 'Portfolio de terrain — Secteur construction CAE',
      viewFullLedger: 'Voir le grand livre budgétaire',
      closePreview: "Fermer l'aperçu de la photo",
    },
  },
  projects: {
    eyebrow: 'Trust Fund Project E.A.C. · Secteur de la construction',
    heading: 'Portefeuille de construction CAE et registre budgétaire',
    subtitle:
      'Allocations régionales de capitaux, avancement physique des chantiers et situation des entrepreneurs supervisés par le Directeur de Projet sous le Bureau zonal F.A.O. de Nairobi – Kenya.',
    baselineBadge: 'Calendrier de référence · Données de base',
    managePortfolio: 'Gérer le portefeuille',
    kpis: {
      totalAllocation: 'Allocation totale du fonds',
      acrossPackages: (count) => `Sur ${count} lots régionaux`,
      disbursedToDate: 'Capitaux décaissés à ce jour',
      utilizationRatio: (pct) => `Taux d'utilisation de ${pct}%`,
      activeSites: 'Chantiers actifs',
      activeSupervision: "Sous supervision technique active",
      avgCompletion: 'Avancement physique moyen',
      weightedPortfolio: "Moyenne pondérée du portefeuille",
    },
    filters: {
      allProjects: 'Tous les projets',
      allStates: 'Tous les États partenaires CAE',
      searchPlaceholder: 'Rechercher code, site, entrepreneur...',
      emptyTitle: 'Aucun projet de construction CAE correspondant',
      emptyBody: 'Ajustez vos filtres de statut ou de pays pour afficher les travaux en cours.',
      resetFilters: 'Réinitialiser les filtres',
    },
    table: {
      code: 'Code',
      projectSector: 'Projet & Secteur',
      partnerState: 'État partenaire',
      status: 'Statut',
      allocatedUsd: 'Alloué (USD)',
      disbursedUsd: 'Décaissé (USD)',
      progress: 'Avancement',
      handover: 'Livraison',
    },
    drawer: {
      closeLabel: 'Fermer les détails du projet',
      allocatedBudget: 'Budget alloué',
      capitalDisbursed: 'Capital décaissé',
      physicalCompletion: 'Avancement physique des travaux',
      executionStatus: "Statut d'exécution",
      sectorCategory: 'Catégorie sectorielle',
      corridorLocality: 'Corridor / Localité',
      leadContractor: 'Entrepreneur principal / Phase',
      targetHandover: 'Livraison prévue',
      lastUpdated: 'Dernière mise à jour',
      technicalScope: 'Portée technique et livrables',
      updateInWorkspace: "Mettre à jour dans l'Espace Directeur",
      siteDocumentation: 'Photographie de chantier',
    },
    sitePhotos: {
      eyebrow: 'Travaux routiers et corridors civils',
      heading: 'Avancement sur site et photographies de chantier',
      closePreview: "Fermer l'aperçu de la photo",
    },
  },
  workspace: {
    verifying: 'Vérification des accréditations du bureau zonal...',
    officeName: 'Bureau zonal F.A.O. Nairobi – Kenya',
    signInTitle: 'Espace Directeur de Projet & Bureau Zonal',
    signInBody:
      'Connectez-vous avec votre compte Google autorisé du bureau zonal pour gérer les budgets de construction CAE, les jalons physiques et les lots régionaux.',
    signInButton: 'Se connecter avec Google',
    returnOverview: 'Retour au portfolio de terrain',
    authRequiredTitle: 'Autorisation du bureau zonal requise',
    authRequiredBody: (email) =>
      `Vous êtes connecté en tant que ${email}, ce qui ne dispose pas actuellement des droits de Directeur ou de Chargé de bureau zonal.`,
    userUidLabel: 'UID utilisateur',
    authAdminHint: (adminEmail) =>
      `L'administrateur autorisé (${adminEmail}) peut accorder l'accès à l'aide de l'UID ci-dessus dans Accès Bureau Zonal.`,
    viewEacProjects: 'Voir les projets CAE',
    signOut: 'Se déconnecter',
    authorizedSession: 'Session autorisée',
    oversightHeading: 'Espace de supervision du Directeur de Projet',
    tabs: {
      portfolio: (count) => `Gestion du portefeuille CAE (${count})`,
      access: 'Accès Bureau Zonal',
    },
    dismiss: 'Fermer',
    portfolioSection: {
      heading: 'Lots du secteur de la construction CAE',
      baselineNotice:
        'Affichage du calendrier de référence initial. Publiez les données de base dans Firestore ou ajoutez de nouveaux lots.',
      liveNotice: 'Portefeuille Firestore en direct synchronisé avec le registre public des projets CAE.',
      publishBaseline: 'Publier le portefeuille initial dans Firestore',
      publishingBaseline: 'Publication en cours...',
      addPackage: 'Ajouter un lot de construction',
      editPackage: (code) => `Modifier le lot ${code}`,
      newPackage: 'Nouveau lot de construction CAE',
      cancel: 'Annuler',
      codeLabel: 'Code projet *',
      titleLabel: 'Titre du projet *',
      stateLabel: 'État partenaire *',
      locationLabel: 'Localisation *',
      sectorLabel: 'Secteur *',
      statusLabel: 'Statut *',
      allocatedLabel: 'Budget alloué (USD) *',
      disbursedLabel: 'Capital décaissé (USD) *',
      completionLabel: 'Avancement (%) *',
      contractorLabel: 'Entrepreneur principal / Phase *',
      handoverLabel: 'Livraison prévue *',
      summaryLabel: 'Portée technique et livrables *',
      savePackage: 'Enregistrer le lot',
      savingPackage: 'Enregistrement...',
      tableCode: 'Code',
      tableTitle: 'Titre',
      tableStatus: 'Statut',
      tableAllocated: 'Alloué',
      tableProgress: 'Avancement',
      tableActions: 'Actions',
    },
    accessSection: {
      heading: 'Autoriser le personnel du bureau zonal',
      subtitle:
        'Ajoutez le personnel vérifié du bureau zonal de Nairobi par son UID Firebase pour accorder les permissions de gestion.',
      uidLabel: 'UID Firebase *',
      uidPlaceholder: "Saisir l'UID utilisateur",
      emailLabel: 'E-mail professionnel *',
      roleLabel: 'Rôle *',
      roleOfficer: 'Chargé de programme',
      roleDirector: 'Directeur de projet',
      grantAccess: "Accorder l'accès",
      granting: 'Autorisation...',
      registryHeading: 'Registre du personnel autorisé',
      primaryDirectorNote: 'Directeur principal initial du bureau zonal',
      directorBadge: 'Directeur',
    },
  },
  galleryItems: {
    'nyumba-za-watumishi': {
      kicker: 'Lotissement CAE · Travaux civils & résidentiels',
      title: 'Logements du personnel et ensemble résidentiel planifié',
      caption: 'Unités résidentielles achevées avec voiries nivelées et drainage périphérique.',
    },
    'structural-columns': {
      kicker: 'Bâtiments à étages · Béton armé',
      title: 'Coffrage des poteaux supérieurs et colonnade',
      caption: "Poteaux en béton armé, étaiement bois et colonnade d'entrée achevée.",
    },
    'campus-compound': {
      kicker: 'Complexe institutionnel · Équipements publics',
      title: 'Centre de formation régional et pavillons annexes',
      caption: 'Bâtiment institutionnel multi-ailes et blocs résidentiels sur terrain aménagé.',
    },
    'mastery-campus': {
      kicker: 'Éducation & Travaux publics · Infrastructures',
      title: 'Passerelle surélevée et livraison des ailes institutionnelles',
      caption: 'Ailes à deux niveaux reliées par une passerelle couverte surélevée.',
    },
    'roof-trusses': {
      kicker: 'Construction résidentielle · Maçonnerie & Charpente',
      title: 'Pose de charpente bois et couverture en tuiles minérales',
      caption: 'Gros œuvre en maçonnerie équipé de fermes traitées et de tuiles.',
    },
    'nyumba-manyara': {
      kicker: 'Résidence R+1 · Superstructure',
      title: 'Construction de logements collectifs à deux niveaux',
      caption: 'Maçonnerie multi-niveaux avec charpente métallique et terrassements.',
    },
    'interior-finishing': {
      kicker: 'Finitions intérieures · Plâtre & Faux plafond',
      title: 'Moulures de plafond et enduits muraux intérieurs',
      caption: 'Faux plafond à gradins, menuiseries cintrées et revêtements intérieurs.',
    },
    'exterior-render': {
      kicker: 'Façade architecturale · Élévation achevée',
      title: 'Résidence contemporaine et parvis pavé',
      caption: 'Façade moderne à acrotère, piliers parementés en pierre et pavage autobloquant.',
    },
    'floor-plan-blueprint': {
      kicker: "Plan technique · Dessin d'architecture",
      title: 'Plan standard de résidence 4 chambres avec abri voiture',
      caption: 'Plan coté comprenant séjour, salle à manger, cuisine, cellier, chambres et dépendances.',
    },
    'road-grader': {
      kicker: 'Routes rurales · Terrassement et profilage',
      title: 'Niveleuse sur tracé routier et inspection de chantier',
      caption: 'Niveleuse lourde façonnant la plateforme routière sous supervision technique.',
    },
    'aggregate-paving': {
      kicker: 'Routes rurales · Couche de base concassée',
      title: 'Finisseur répandant la couche de base granulaire',
      caption: 'Mise en œuvre précise des granulats sur la couche de fondation du corridor.',
    },
    'crew-subbase': {
      kicker: 'Génie civil · Finition de chaussée et sécurité',
      title: 'Équipe de compactage et réglage des bordures',
      caption: 'Équipe de chantier réglant les bords de chaussée devant le finisseur.',
    },
    'asphalt-roller': {
      kicker: 'Axes routiers · Revêtement bitumineux',
      title: 'Compacteur vibrant sur enrobé et contrôle topographique',
      caption: "Compactage mécanique de l'enrobé bitumineux avec vérification des pentes.",
    },
    'completed-highway': {
      kicker: 'Corridor achevé · Chaussée et signalisation',
      title: 'Route bitumée à deux voies toutes saisons achevée',
      caption: 'Chaussée achevée dotée de marquages routiers et de panneaux de signalisation.',
    },
    'urban-widening': {
      kicker: 'Élargissement · Terre-plein central',
      title: 'Élargissement périurbain et couche de base médiane',
      caption: 'Plateforme médiane compactée bordée par deux voies de circulation actives.',
    },
    'aerial-bridge-corridor': {
      kicker: 'Vue aérienne · Pont et corridor régional',
      title: "Tracé aérien du franchissement et des remblais d'accès",
      caption: 'Vue d’ensemble du franchissement reliant les approches routières aménagées.',
    },
    'bridge-piers': {
      kicker: 'Ouvrages d’art · Viaduc en béton armé',
      title: 'Piles de pont en béton armé et coffrage de culée',
      caption: 'Piles coulées en place, chevêtres et échafaudages sur le site du pont.',
    },
  },
};

export const TRANSLATIONS: Record<Language, PortalTranslations> = {
  en: EN,
  sw: SW,
  fr: FR,
};
