export const MANIFESTO = [
  "Intelligence is not what you know.",
  "It is what you decide.",
  "We build systems that understand context,",
  "not systems that process commands.",
  "Every decision carries consequence.",
  "Every consequence deserves a system.",
  "We exist at the threshold of information and action.",
  "The question is never what the data says.",
  "The question is always: what happens next?",
  "This is what we build.",
];

export const PHILOSOPHY = [
  "Intelligence should serve decision, not decorate it.",
  "Every deployment is a commitment to the people it serves.",
  "Simplicity at the surface. Depth at the core.",
  "We move at the speed of trust, not hype.",
  "The best systems are invisible until they are needed.",
  "Technology without ethics is power without purpose.",
  "We build for the decisions that matter most.",
];

export const SHIFT_WORDS = ["Information", "Context", "Intelligence", "Decision", "Action"];

export const CHALLENGES = [
  {
    sector: "Government",
    headline: "Data everywhere.\nVisibility nowhere.",
    body: "Public institutions manage millions of citizens, assets, and outcomes simultaneously. We build the cognitive layer that turns overwhelming complexity into clear, accountable decisions.",
    tags: ["Policy Intelligence", "Civic Operations", "Public Services"],
  },
  {
    sector: "Enterprise",
    headline: "Operations demand clarity,\nnot more dashboards.",
    body: "Enterprises drown in data and starve for insight. We architect decision systems that synthesize across departments, surfaces, and signals — so leaders act, not just analyze.",
    tags: ["Operations Intelligence", "Strategic Decisions", "Enterprise AI"],
  },
  {
    sector: "Communities",
    headline: "Local needs require\nlocal intelligence.",
    body: "Communities deserve systems that understand their unique context, culture, and constraints. We build adaptive intelligence that serves people where they are.",
    tags: ["Community Intelligence", "Local Governance", "Social Systems"],
  },
];

export const DEPLOYMENTS = [
  {
    category: "Public Services",
    copy: "Citizen intelligence platform serving 2.3M residents across public service touchpoints — from permit requests to emergency response coordination.",
    region: "Southeast Asia",
  },
  {
    category: "Infrastructure",
    copy: "Smart grid decision system optimizing energy distribution across a national power network spanning 847 substations in real time.",
    region: "Middle East",
  },
  {
    category: "Logistics",
    copy: "Supply chain intelligence layer reducing routing inefficiency by 34% across a 12-country distribution network.",
    region: "Europe",
  },
  {
    category: "Hospitality",
    copy: "Guest experience intelligence deployed across 140 properties — predicting, personalizing, and responding before requests are made.",
    region: "Global",
  },
  {
    category: "Communities",
    copy: "Urban decision network supporting city council deliberations with context synthesis, impact modeling, and scenario planning.",
    region: "North America",
  },
];

export const CAREERS = [
  {
    role: "Innovation & Growth Manager",
    overview: "Drive strategic growth through market intelligence and partnership development across new verticals.",
    responsibilities: [
      "Identify and pursue strategic partnership opportunities",
      "Lead market expansion initiatives across new sectors",
      "Develop intelligence-driven growth frameworks",
    ],
    requirements: [
      "5+ years in growth or business development",
      "Experience in enterprise tech or AI sectors",
      "Proven track record building partnerships at scale",
    ],
  },
  {
    role: "Technical Lead",
    overview: "Architect and lead the development of core intelligence systems that power decisions at scale.",
    responsibilities: [
      "Lead technical architecture decisions for AI systems",
      "Guide a team of engineers across backend and AI layers",
      "Define and enforce engineering standards and practices",
    ],
    requirements: [
      "8+ years software engineering experience",
      "Deep expertise in distributed systems or ML pipelines",
      "Demonstrated experience leading engineering teams",
    ],
  },
  {
    role: "Product Builder",
    overview: "Shape products that translate machine intelligence into human-centered outcomes.",
    responsibilities: [
      "Define product vision and roadmap across client deployments",
      "Bridge technical capability with user and stakeholder needs",
      "Lead product discovery and validation processes",
    ],
    requirements: [
      "5+ years product management in tech",
      "Background in AI or data-driven products",
      "Strong systems thinking and communication skills",
    ],
  },
  {
    role: "Full Stack Engineer",
    overview: "Build the systems that power decisions at scale — from data pipelines to interfaces people trust.",
    responsibilities: [
      "Develop and maintain scalable backend services",
      "Build responsive, accessible client-facing interfaces",
      "Contribute to AI integration and data pipeline architecture",
    ],
    requirements: [
      "3+ years full stack development experience",
      "Proficiency in TypeScript, Python, and modern frameworks",
      "Familiarity with cloud infrastructure and REST/GraphQL APIs",
    ],
  },
];

export const APPLICATION_STEPS = [
  "Application",
  "Conversation",
  "Practical Challenge",
  "Final Interview",
  "Welcome Aboard",
];

export const NODES = [
  { id: "citizen",        label: "Citizen",        x: 0,    y: -0.7,  z: 0.1  },
  { id: "operations",    label: "Operations",    x: 0.68,  y: -0.3,  z: -0.15 },
  { id: "knowledge",     label: "Knowledge",     x: 0.55,  y: 0.55,  z: 0.2  },
  { id: "infrastructure",label: "Infrastructure",x: -0.55, y: 0.55,  z: -0.1 },
  { id: "intelligence",  label: "Intelligence",  x: -0.68, y: -0.3,  z: 0.05 },
  { id: "decision",      label: "Decision",      x: 0,     y: 0.05,  z: 0    },
  { id: "action",        label: "Action",        x: 0,     y: 0.85,  z: 0.15 },
];

export const NODE_COPY: Record<string, string> = {
  citizen:       "Every citizen is a signal. Every request, a data point worth understanding.",
  operations:    "The machinery of governance runs on decisions. We make them visible.",
  knowledge:     "Raw data is noise. Context turns noise into knowledge.",
  infrastructure:"Systems must understand what they carry, not just move it.",
  intelligence:  "Intelligence is the layer that connects context to consequence.",
  decision:      "Every action begins with a decision. We architect the moment before action.",
  action:        "The final output. Measurable. Accountable. Traceable back to its source.",
};

export const EDGES: [string, string][] = [
  ["citizen", "decision"],
  ["operations", "decision"],
  ["knowledge", "decision"],
  ["infrastructure", "decision"],
  ["intelligence", "decision"],
  ["decision", "action"],
  ["citizen", "operations"],
  ["citizen", "intelligence"],
  ["operations", "knowledge"],
  ["intelligence", "infrastructure"],
];
