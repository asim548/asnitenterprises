export const services = [
  {
    slug: 'power-distribution',
    title: 'Power Distribution & Utility Systems',
    icon: '⚡',
    shortDesc: 'End-to-end power distribution network design, deployment, and maintenance for DISCOs and utilities.',
    capabilities: [
      'Advanced Power Management Systems (APMS)',
      'Advanced Metering Infrastructure (AMI) and AMR systems',
      'Transmission and distribution network planning and design',
      'HT and LT distribution network construction and rehabilitation',
      '11kV switchgear, LT panels, MCC, ATS, and PFI panel installation',
      'Grid station rehabilitation and substation upgradation',
      'Electrical protection systems and SCADA integration',
      'SAIFI and SAIDI reduction programs',
      'Technical loss identification and reduction programs',
    ],
  },
  {
    slug: 'information-technology',
    title: 'Information Technology & Digital Solutions',
    icon: '💻',
    shortDesc: 'Enterprise-grade IT and digital solutions bridging operational technology with information technology.',
    capabilities: [
      'Enterprise application development and lifecycle management',
      'Utility-specific billing and customer management systems',
      'Geographic Information Systems (GIS)',
      'Advanced Metering Infrastructure data management platforms',
      'SCADA systems integration and real-time monitoring',
      'Data analytics and executive management reporting',
      'Cybersecurity solutions for critical utility environments',
      'Cloud computing and enterprise IT infrastructure',
      'OT/IT convergence and API development',
    ],
  },
  {
    slug: 'telecommunications',
    title: 'Telecommunications Infrastructure',
    icon: '📡',
    shortDesc: 'Fiber optic and wireless communication networks for utilities, smart grids, and enterprise environments.',
    capabilities: [
      'Fiber optic network design, installation, and commissioning',
      'OPGW and ADSS fiber optic cable systems',
      'Telecom infrastructure for smart grid and AMI backbones',
      'Wireless communication systems for field deployment',
      'MPLS, Ethernet, and IP-based utility network integration',
      'Communication system maintenance and fault management',
      'Structured cabling and enterprise LAN/WAN infrastructure',
    ],
  },
  {
    slug: 'renewable-energy',
    title: 'Renewable & Sustainable Energy',
    icon: '☀️',
    shortDesc: 'Solar PV design, hybrid energy systems, and renewable energy consultancy across Pakistan.',
    capabilities: [
      'Solar photovoltaic (PV) system design and commissioning',
      'Rooftop and ground-mounted solar projects',
      'Net metering studies and DISCO technical approvals',
      'Hybrid energy systems: solar-diesel and solar-battery',
      'Energy storage system (ESS) design and grid integration',
      'Energy conservation audits and demand-side management',
      'Renewable energy feasibility studies and financial modelling',
    ],
  },
  {
    slug: 'industrial-electrification',
    title: 'Industrial & Infrastructure Electrification',
    icon: '🏭',
    shortDesc: 'Complete electrification solutions for industrial plants, manufacturing facilities, and urban infrastructure.',
    capabilities: [
      'Industrial power system design: HT intake and MV distribution',
      'Motor Control Centers (MCC) and Variable Speed Drives (VSD)',
      'Industrial ventilation and mechanical-electrical integration',
      'Firefighting and fire detection systems',
      'Lightning protection and surge protection coordination',
      'Electric fence and perimeter security electrification',
      'Emergency power systems: UPS, generator integration, ATS',
    ],
  },
  {
    slug: 'engineering-consultancy',
    title: 'Engineering & Consultancy Services',
    icon: '📋',
    shortDesc: "Independent technical advisory, feasibility studies, and owner's engineer services.",
    capabilities: [
      'Power system engineering, load flow analysis, protection coordination',
      'Feasibility studies and business case development',
      'Detailed design engineering for electrical and T&D projects',
      'Technical specifications and bills of quantities (BOQ)',
      "Owner's Engineer and Independent Technical Advisor services",
      'Quality assurance, technical inspection, and factory acceptance testing',
      'Engineering audits and asset condition assessments',
      'Project management: planning, scheduling, cost control',
    ],
  },
  {
    slug: 'operations-maintenance',
    title: 'Operations & Maintenance Services',
    icon: '🔧',
    shortDesc: 'Preventive and corrective maintenance programs with defined SLAs for power and industrial systems.',
    capabilities: [
      'Preventive maintenance: time-based, condition-based, predictive',
      'Corrective maintenance and emergency fault response',
      'Transformer maintenance, oil sampling, dielectric testing',
      'Power generator O&M and load testing',
      'Asset lifecycle management and capital expenditure advisory',
      'Shutdown maintenance coordination for industrial clients',
    ],
  },
  {
    slug: 'smart-grid-ami',
    title: 'Advanced Metering & Smart Grid Solutions',
    icon: '📊',
    shortDesc: 'AMI system architecture, smart meter deployment, and SCADA integration for utility digital transformation.',
    capabilities: [
      'AMI system architecture design and end-to-end deployment',
      'Automatic Meter Reading (AMR) solution implementation',
      'Smart meter supply, installation, commissioning, and maintenance',
      'Head-End System (HES) and MDMS integration',
      'SCADA system integration and real-time monitoring',
      'Smart grid technology assessment and implementation roadmap',
    ],
  },
  {
    slug: 'hr-staffing',
    title: 'Human Resource & Technical Staffing',
    icon: '👥',
    shortDesc: 'Technical staffing and embedded engineering teams for utility infrastructure and national programs.',
    capabilities: [
      'Technical staffing solutions for utility infrastructure and national government programs',
      'Embedded engineering teams for DISCO and national infrastructure program support',
      'Professional training, competency development, and technical capacity building programs',
    ],
  },
];

export const coreBusinessAreas = [
  {
    title: 'Engineering Consultancy & Advisory',
    description: "Owner's engineer, independent technical advisory, feasibility studies, detailed design, procurement support, and quality assurance services for power, infrastructure, IT, and technology projects.",
    icon: '📐',
  },
  {
    title: 'EPC & Project Delivery',
    description: 'End-to-end engineering, procurement, and construction management — from contract award through to formal client handover — for electrical, IT, and telecom infrastructure projects across Pakistan.',
    icon: '🏗️',
  },
  {
    title: 'Operations & Maintenance Services',
    description: 'Systematic preventive and corrective maintenance programs, comprehensive asset management, emergency response services, and performance optimization for power, industrial, and digital systems.',
    icon: '🔧',
  },
  {
    title: 'Digital Transformation Solutions',
    description: 'AMI, GIS, SCADA, TMS, and enterprise IT system deployment and management — supporting utility and industrial digitalization programs at national scale with measurable operational impact.',
    icon: '💡',
  },
];

export function getServiceBySlug(slug) {
  return services.find((s) => s.slug === slug);
}

export const homepageServices = [
  'power-distribution',
  'information-technology',
  'telecommunications',
  'renewable-energy',
  'industrial-electrification',
];

export const servicesPageSlugs = [
  'engineering-consultancy',
  'power-distribution',
  'smart-grid-ami',
  'information-technology',
  'telecommunications',
  'operations-maintenance',
  'renewable-energy',
  'hr-staffing',
];
