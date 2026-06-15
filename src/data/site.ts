export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Sectors', href: '/sectors' },
  { label: 'Projects', href: '/projects' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]

export const differentiators = [
  {
    title: 'Buildability before sign-off',
    description:
      'Coordination is only useful when systems can be installed, accessed and maintained on site. SHA tests design intent against construction reality.',
  },
  {
    title: 'Integrated technical delivery',
    description:
      'Mechanical, electrical, public health, sustainability and BIM workflows are coordinated as one delivery system, not treated as isolated tasks.',
  },
  {
    title: 'Construction-ready information',
    description:
      'Output is matched to stage, programme and trade interfaces so contractors receive information that can be actioned, not reworked.',
  },
  {
    title: 'Technical assurance that holds up',
    description:
      'Reviews focus on risk, coordination pressure points and the details that tend to fail once procurement and installation begin.',
  },
]

export const services = [
  {
    slug: 'mechanical-design',
    name: 'Mechanical Design',
    summary:
      'Heating, cooling, ventilation and plant strategies designed around performance, maintainability and installation logic.',
    what: 'Mechanical design for new build, refurbishment and technically constrained environments.',
    why: 'Poor plant placement or inaccessible distribution routes create cost, delay and operational headaches long after design issue dates.',
    how: 'SHA develops system strategies, plantroom layouts and distribution routes with buildability reviews, access checks and coordinated BIM output.',
    bullets: ['HVAC strategy', 'Plantroom design', 'Distribution coordination', 'Refurbishment planning'],
  },
  {
    slug: 'electrical-design',
    name: 'Electrical Design',
    summary:
      'Power, lighting, containment and life-safety systems planned as part of the wider coordination strategy.',
    what: 'Electrical engineering from incoming supply strategy through final distribution, lighting and specialist systems.',
    why: 'Electrical design is rarely standalone. It drives space, plant interfaces, containment and the order in which trades can work.',
    how: 'SHA coordinates electrical infrastructure with architectural, mechanical and structural constraints to produce disciplined, construction-ready packages.',
    bullets: ['LV distribution', 'Lighting design', 'Containment coordination', 'Emergency and life-safety systems'],
  },
  {
    slug: 'public-health',
    name: 'Public Health Engineering',
    summary:
      'Water, drainage and sanitary systems designed to meet performance, hygiene and practical coordination requirements.',
    what: 'Public health design covering domestic water, drainage, sanitaryware layouts and infrastructure planning.',
    why: 'Public health routes compete for space and frequently clash with structure, ceiling zones and maintenance access.',
    how: 'SHA coordinates pipework strategy early, protects service zones and checks access and falls against real construction constraints.',
    bullets: ['Domestic water services', 'Above-ground drainage', 'Sanitary coordination', 'Plant and riser interfaces'],
  },
  {
    slug: 'energy-sustainability',
    name: 'Energy & Sustainability',
    summary:
      'Performance analysis that supports planning, compliance and better-informed technical decisions.',
    what: 'Energy and sustainability support including DSM, Part L, TM59 and broader environmental performance advice.',
    why: 'Compliance work should inform design decisions, not sit at the end of the process as a reporting exercise.',
    how: 'SHA integrates performance modelling with system design and façade, occupancy and overheating considerations from early stages onward.',
    bullets: ['Dynamic simulation modelling', 'Part L compliance', 'TM59 overheating studies', 'BREEAM support'],
  },
  {
    slug: 'bim-coordination',
    name: 'BIM & Coordination',
    summary:
      'Revit MEP-led coordination aligned to ISO 19650 principles and focused on what can actually be built.',
    what: 'BIM production, spatial coordination and model-based information management.',
    why: 'A model can be clash-free and still fail on access, sequencing, fixings or workable installation space.',
    how: 'SHA uses BIM to resolve service strategy, trade interfaces and access requirements, not just to produce geometry.',
    bullets: ['Revit MEP workflows', 'ISO 19650-aligned delivery', 'Spatial coordination', 'Access and clearance checking'],
  },
  {
    slug: 'technical-assurance',
    name: 'Technical Assurance',
    summary:
      'Independent review and delivery support to reduce coordination risk and improve confidence at key stages.',
    what: 'Technical assurance, design reviews and client-side support across live projects.',
    why: 'Complex projects need disciplined review. Problems are cheaper to fix in design than in site instructions and rework.',
    how: 'SHA challenges assumptions, reviews design packages and supports project teams with focused technical input where risk is highest.',
    bullets: ['Design reviews', 'Risk-led coordination checks', 'Client-side technical input', 'Construction-stage support'],
  },
]

export const sectors = [
  {
    name: 'Residential',
    challenge: 'Tight service zones, phased delivery, acoustic sensitivity and heavy coordination pressure across repetitive floorplates.',
    approach: 'SHA aligns service strategy with risers, ceiling zones, apartment planning and programme constraints from the outset.',
  },
  {
    name: 'Commercial',
    challenge: 'High servicing density, fit-out flexibility, landlord-tenant interfaces and operational resilience requirements.',
    approach: 'SHA develops adaptable service infrastructure and clear coordination logic that supports both shell-and-core and CAT A / CAT B outcomes.',
  },
  {
    name: 'Education',
    challenge: 'Operational continuity, budget sensitivity, ventilation requirements and constrained refurbishment windows.',
    approach: 'SHA prioritises practical phasing, maintainable systems and performance-led design that works for estate teams as well as project teams.',
  },
  {
    name: 'Healthcare',
    challenge: 'Critical environments, resilience, infection control, intense servicing demands and zero tolerance for coordination failure.',
    approach: 'SHA applies disciplined spatial planning, service segregation and rigorous technical review to protect performance and maintainability.',
  },
  {
    name: 'Industrial / Specialist',
    challenge: 'Process interfaces, infrastructure loads, robust servicing strategies and non-standard technical constraints.',
    approach: 'SHA structures design around function, buildability and operational reality rather than forcing specialist spaces into generic design patterns.',
  },
]

export const projects = [
  {
    name: 'Waterfront Mixed-Use Quarter',
    location: 'Liverpool',
    type: 'Residential / Commercial',
    summary:
      'Illustrative project profile focused on plantroom coordination, riser strategy and construction-ready M&E information across a phased waterfront scheme.',
    tags: ['Buildability reviews', 'Revit MEP coordination', 'Stage 3-5 support'],
  },
  {
    name: 'Advanced Learning Campus',
    location: 'Birmingham',
    type: 'Education',
    summary:
      'Illustrative project profile showing how SHA would align ventilation, electrical infrastructure and phased refurbishment planning in a live campus environment.',
    tags: ['Refurbishment', 'Phasing logic', 'Access-led coordination'],
  },
  {
    name: 'Specialist Clinical Hub',
    location: 'North West',
    type: 'Healthcare',
    summary:
      'Illustrative project profile centred on resilient services, maintenance access and high-density coordination in critical areas.',
    tags: ['Critical services', 'Technical assurance', 'Maintenance access'],
  },
]

export const processSteps = [
  {
    title: 'Define technical intent',
    description:
      'At early RIBA stages SHA sets service strategy, space demands, coordination principles and the risks likely to drive the programme later.',
  },
  {
    title: 'Coordinate with reality',
    description:
      'Models, layouts and reviews are tested against access, maintenance, sequencing and the practical limits of the construction environment.',
  },
  {
    title: 'Issue delivery-ready information',
    description:
      'Packages are structured to support procurement, coordination and installation rather than simply meeting a drawing issue milestone.',
  },
  {
    title: 'Support on the ground',
    description:
      'SHA remains close to the live project, helping teams close out design queries, protect intent and reduce avoidable site friction.',
  },
]

export const caseStudy = {
  eyebrow: 'Illustrative case study',
  name: 'Buildability-led mixed-use coordination package',
  client: 'Confidential developer',
  location: 'Liverpool City Region',
  value: 'Confidential',
  background:
    'The project combined residential accommodation, active ground-floor uses and constrained back-of-house service zones. Spatial pressure across risers, ceiling voids and plant spaces made a conventional clash-detection-only workflow insufficient.',
  overview:
    'SHA was engaged to shape the M&E coordination strategy, test buildability through the model and issue information aligned with live delivery constraints. The brief covered mechanical, electrical, public health and BIM-led coordination support through detailed design development.',
  solutionBlocks: [
    {
      title: 'Service strategy',
      text: 'Primary routes, risers and plant interfaces were rationalised early to reduce later redesign pressure and protect workable installation zones.',
    },
    {
      title: 'Model-based coordination',
      text: 'Revit MEP workflows were used to coordinate services around structure, architecture and contractor requirements, with particular focus on service hierarchy and access.',
    },
    {
      title: 'Access and maintenance checks',
      text: 'Buildability reviews looked beyond clash status to confirm valve access, plant replacement routes, maintenance clearances and realistic installation sequencing.',
    },
    {
      title: 'Technical assurance',
      text: 'High-risk areas were reviewed in detail so coordination decisions could be locked with more confidence before site escalation.',
    },
  ],
  challengeSolutions: [
    {
      challenge: 'Congested riser interfaces risked repeated redesign.',
      solution:
        'SHA restructured service hierarchy and route ownership early, reducing coordination churn and protecting future trade access.',
    },
    {
      challenge: 'Plant spaces were technically workable on screen but not maintainable in practice.',
      solution:
        'Maintenance envelopes and replacement paths were checked as part of coordination sign-off, not left to late-stage discovery.',
    },
    {
      challenge: 'Programme pressure required clear issue packages for downstream teams.',
      solution:
        'Information was packaged to match delivery needs, with coordinated outputs focused on decision points and on-site use.',
    },
  ],
  outcome:
    'The result was a more disciplined coordination package, fewer unresolved spatial risks and a clearer path from design intent to practical installation. The value was not just cleaner models. It was better delivery confidence.',
}

export const careersRoles = [
  {
    title: 'Mechanical Engineer',
    summary: 'Project delivery, plant and system design, coordination reviews and technically credible client communication.',
  },
  {
    title: 'Electrical Engineer',
    summary: 'Infrastructure strategy, coordinated electrical design and disciplined detail development across complex projects.',
  },
  {
    title: 'Revit / BIM Coordinator',
    summary: 'Model production, service coordination, issue management and model information quality aligned to delivery needs.',
  },
  {
    title: 'Sustainability Consultant',
    summary: 'DSM, Part L, TM59 and environmental analysis integrated into real project decision-making.',
  },
]

export const offices = [
  {
    city: 'Liverpool',
    detail: 'Prototype office listing for regional project delivery across the North West and wider UK.',
  },
  {
    city: 'Birmingham',
    detail: 'Prototype office listing supporting Midlands, national delivery and collaborative project teams.',
  },
]

export const contactDetails = {
  email: 'hello@sha-mep.co.uk',
  phone: '+44 (0)151 555 0182',
  note: 'Prototype contact details. Replace with live SHA data before launch.',
}
