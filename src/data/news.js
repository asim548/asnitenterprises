export const newsArticles = [
  {
    slug: 'ami-deployment-major-disco',
    title: 'ASNIT Completes AMI Deployment for Major DISCO',
    date: '2025-11-15',
    category: 'Power Utility',
    author: 'ASNIT Communications',
    excerpt: 'ASNIT successfully completed a large-scale Advanced Metering Infrastructure deployment, enabling intelligent, data-driven utility operations across multiple distribution circles.',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&q=80',
    featured: true,
    body: [
      'ASNIT Enterprises & Consultants has successfully completed a major Advanced Metering Infrastructure (AMI) deployment for one of Pakistan\'s leading power distribution companies. The project encompassed end-to-end system design, procurement support, field installation management, and integration with Head-End System (HES) and Meter Data Management System (MDMS) platforms.',
      'The deployment enables the utility to transition from conventional metering to intelligent, data-driven operations — supporting real-time consumption monitoring, automated billing, outage detection, and network performance analytics. ASNIT\'s team managed the complete rollout across multiple distribution circles, ensuring compliance with NEPRA technical codes and international AMI standards.',
      'This milestone reinforces ASNIT\'s position as a trusted partner for utility digital transformation programs across Pakistan\'s power sector. The project was delivered on schedule with rigorous quality assurance and comprehensive field commissioning protocols.',
    ],
  },
  {
    slug: 'renewable-energy-portfolio-expansion',
    title: 'ASNIT Expands Renewable Energy Portfolio with New Solar Projects',
    date: '2025-10-28',
    category: 'Renewable Energy',
    author: 'ASNIT Communications',
    excerpt: 'New rooftop and ground-mounted solar PV projects strengthen ASNIT\'s renewable energy delivery capability for commercial and institutional clients.',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&q=80',
    featured: false,
    body: [
      'ASNIT Enterprises & Consultants has expanded its renewable energy portfolio with the successful commissioning of multiple solar photovoltaic projects for commercial and institutional clients across Pakistan. The projects include both rooftop and ground-mounted installations, designed to maximize energy yield while meeting DISCO net metering requirements.',
      'ASNIT\'s renewable energy team managed the complete project lifecycle — from feasibility studies and system design through equipment procurement, installation, testing, commissioning, and net metering documentation. Hybrid energy configurations incorporating battery storage were also deployed for clients requiring enhanced energy resilience.',
      'As Pakistan continues its transition towards a diversified energy mix, ASNIT remains committed to delivering sustainable, technically robust renewable energy solutions that deliver measurable returns for our clients.',
    ],
  },
  {
    slug: 'digital-transformation-power-sector',
    title: "Digital Transformation in Pakistan's Power Sector: ASNIT's Role",
    date: '2025-09-12',
    category: 'Industry Insights',
    author: 'Engr. Nasir Ayaz Khan',
    excerpt: 'How integrated engineering and digital solutions are modernizing Pakistan\'s ageing power distribution infrastructure.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
    featured: false,
    body: [
      'Pakistan\'s power distribution sector faces a dual challenge: an ageing physical infrastructure and an urgent need for digital modernization. Distribution companies (DISCOs) must simultaneously rehabilitate networks, reduce technical losses, improve reliability metrics, and deploy smart grid technologies — all within constrained budgets and regulatory frameworks.',
      'ASNIT Enterprises & Consultants has positioned itself at the intersection of traditional power engineering and digital innovation. Our integrated approach combines GIS network mapping, AMI deployment, SCADA integration, and enterprise IT platforms to deliver holistic digital transformation programs rather than isolated technology implementations.',
      'The e-Ops (Electronic Operations System) program at MEPCO exemplifies this approach — combining operational system rollout, technical advisory, and Board-level reporting to drive measurable improvements in utility performance. As the sector evolves, ASNIT remains committed to building infrastructure that endures and deploying technology that empowers utilities to operate more intelligently.',
    ],
  },
  {
    slug: 'orbique-technologies-partnership',
    title: 'ASNIT Strategic Partnership with ORBIQE Technologies',
    date: '2025-08-05',
    category: 'Company News',
    author: 'ASNIT Communications',
    excerpt: 'Formal alliance strengthens ASNIT\'s smart metering, automation, and smart grid integration capabilities.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80',
    featured: false,
    body: [
      'ASNIT Enterprises & Consultants has formalized a strategic alliance with ORBIQE Technologies Pvt. Limited, a leading provider of digital solutions, automation platforms, and smart grid integration technologies. This partnership significantly extends ASNIT\'s technical capability envelope for large-scale utility digitalization programs.',
      'Through this alliance, ASNIT clients benefit from access to advanced smart metering platforms, automation solutions, and integrated smart grid technologies — backed by ASNIT\'s proven project delivery expertise and deep understanding of Pakistan\'s power sector regulatory environment.',
      'The partnership reflects ASNIT\'s commitment to maintaining strategic technology alliances that enable us to resource complex, national-scale infrastructure programs with confidence and technical depth.',
    ],
  },
];

export function getArticleBySlug(slug) {
  return newsArticles.find((a) => a.slug === slug);
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
