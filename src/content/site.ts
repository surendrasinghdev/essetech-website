/**
 * All homepage copy lives here so it can be changed in one place.
 * Source: the client's live site (essetech-secure.tech), lightly edited
 * for length and flow in each section. No figures were invented: the only
 * numbers used (500+, 24/7, CAGE code, registration number) come from the live site.
 */

export const site = {
  name: "EsseTech Secure",
  shortName: "EsseTech",
  tagline: "Where Technology Meets Trusted Security",
  url: "https://essetech-secure.tech",
  description:
    "EsseTech Secure delivers enterprise-grade cybersecurity: managed detection & response, SOC monitoring, cloud security, incident response and vulnerability assessments that keep your business secure 24/7.",
  email: "info@essetech-secure.tech",
  phone: "(985) 277-9472",
  phoneHref: "tel:+19852779472",
  address: "92 W Paces Ferry RD NW Unit 7003, Atlanta, GA 30305",
  mapUrl: "https://maps.app.goo.gl/tjxtaMhK3a8sUU5ZA",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Blog", href: "/blog/" },
  { label: "Team", href: "/team/" },
  { label: "Contact", href: "/contact/" },
];

export const hero = {
  eyebrow: "Advanced cybersecurity solutions",
  title: ["Protect your business", "from modern cyber threats"],
  subtitle:
    "Enterprise-grade cybersecurity that defends your organisation against ransomware, data breaches, advanced persistent threats and evolving digital risks, around the clock.",
  primaryCta: { label: "Schedule Consultation", href: "/contact/" },
  secondaryCta: { label: "Explore Services", href: "/services/" },
  // Labels that float around the animated vault cabinet
  tags: ["AI Threat Detection", "Cloud Security", "Data Protection", "24/7 SOC Monitoring"],
};

export type Service = {
  slug: string;
  title: string;
  body: string;
  points: [string, string];
  visual: "radar" | "pulse" | "shield" | "cloud" | "identity" | "data" | "network" | "gauge";
};

export const serviceList: Service[] = [
  {
    slug: "managed-detection-response",
    title: "Managed Detection & Response",
    body: "Detect and neutralise advanced threats with proactive monitoring, behavioural analytics and real-time incident response.",
    points: ["Proactive threat hunting", "Behavioural analytics"],
    visual: "radar",
  },
  {
    slug: "soc-monitoring",
    title: "SOC Monitoring",
    body: "Continuous Security Operations Center monitoring that spots suspicious activity and escalates critical events in real time.",
    points: ["24/7 continuous monitoring", "Rapid incident escalation"],
    visual: "pulse",
  },
  {
    slug: "incident-response",
    title: "Incident Response",
    body: "Minimise downtime and recover quickly with expert-led incident response, digital forensics and containment.",
    points: ["Threat containment", "Digital forensics & recovery"],
    visual: "shield",
  },
  {
    slug: "cloud-security",
    title: "Cloud Security",
    body: "Secure public, private and hybrid cloud environments with workload monitoring and secure cloud architecture.",
    points: ["Cloud visibility", "Misconfiguration risk reduction"],
    visual: "cloud",
  },
  {
    slug: "identity-access-management",
    title: "Identity & Access Management",
    body: "Control who can reach what. Secure digital identities and stop unauthorised access across your IT environment.",
    points: ["Privileged access management", "Third-party access security"],
    visual: "identity",
  },
  {
    slug: "data-protection",
    title: "Data Protection",
    body: "Protect your most valuable asset. Prevent data loss and keep sensitive information secure in use, in transit and at rest.",
    points: ["Data loss prevention", "Data classification & visibility"],
    visual: "data",
  },
  {
    slug: "vulnerability-assessments",
    title: "Vulnerability Assessments",
    body: "Find weaknesses, misconfigurations and exploitable vulnerabilities before attackers can compromise your systems.",
    points: ["Network & application review", "Configuration analysis"],
    visual: "network",
  },
  {
    slug: "cyber-risk-assessments",
    title: "Cyber Risk Assessments",
    body: "Understand your risk exposure, evaluate threats and prioritise the security improvements that matter most.",
    points: ["Threat analysis", "Risk prioritisation"],
    visual: "gauge",
  },
];

const bySlug = (s: string) => serviceList.find((x) => x.slug === s)!;

// Scrolling ticker under the hero
export const capabilities = serviceList.map((s) => s.title);

export const about = {
  eyebrow: "Trusted cybersecurity experts",
  heading: ["Our commitment", "to digital security", "excellence."],
  body: "EsseTech Secure is a trusted cybersecurity partner helping organisations strengthen their digital infrastructure against evolving cyber threats. From cloud security and vulnerability assessments to managed detection and response, we deliver advanced protection that safeguards critical business assets while keeping operations running.",
  highlights: ["AI-powered threat detection", "24/7 security monitoring"],
  cta: { label: "Learn more about us", href: "/about/" },
  stats: [
    { value: 500, suffix: "+", label: "Protected endpoints" },
    { value: 24, suffix: "/7", label: "Threat monitoring" },
  ],
  recognition: {
    eyebrow: "Industry recognition",
    title: "Trusted, certified & industry aligned",
    // Logos and captions as shown on the live homepage (logo files in public/partners/).
    items: [
      { label: "SAM.gov registered", detail: "CAGE Code 16GQ9", logo: "/partners/sam-gov.png", alt: "SAM.gov", w: 476, h: 106 },
      { label: "PIEE", detail: "Procurement Integrated Enterprise Environment", logo: "/partners/piee.png", alt: "PIEE, Procurement Integrated Enterprise Environment", w: 320, h: 123 },
      { label: "Registration", detail: "532284", logo: "/partners/naics.svg", alt: "NAICS", w: 592, h: 720 },
      { label: "DISA", detail: "Defense Information Systems Agency", logo: "/partners/disa.png", alt: "Defense Information Systems Agency seal", w: 225, h: 225 },
    ],
  },
};

export const layers = {
  eyebrow: "Defence in depth",
  title: ["One partner.", "Every layer covered."],
  note: "Layered protection across your network, cloud, identities and incident response.",
  items: [
    { n: "01", title: "Network", visual: "network", href: "/services/vulnerability-assessments/",
      body: "Evaluate networks, servers and connected devices to find vulnerabilities before they are exploited." },
    { n: "02", title: "Cloud", visual: "cloud", href: "/services/cloud-security/",
      body: "Gain visibility across cloud assets, workloads and user activity, and close risky misconfigurations." },
    { n: "03", title: "Identity", visual: "identity", href: "/services/identity-access-management/",
      body: "Make sure users only reach the systems and data their role requires, privileged accounts included." },
    { n: "04", title: "Response", visual: "response", href: "/services/incident-response/",
      body: "Isolate affected systems fast, investigate the root cause and restore operations with confidence." },
  ],
} as const;

export const services = {
  eyebrow: "Our services",
  title: ["Comprehensive cybersecurity", "for modern businesses"],
  subtitle:
    "Eight specialist services that work as one defence: detecting threats early, protecting what matters and proving where you stand.",
  tabs: [
    {
      id: "detect",
      label: "Detect & Respond",
      items: [bySlug("managed-detection-response"), bySlug("soc-monitoring"), bySlug("incident-response")],
    },
    {
      id: "protect",
      label: "Protect",
      items: [bySlug("cloud-security"), bySlug("identity-access-management"), bySlug("data-protection")],
    },
    {
      id: "assess",
      label: "Assess",
      items: [bySlug("vulnerability-assessments"), bySlug("cyber-risk-assessments")],
    },
  ],
};

export const workflow = {
  eyebrow: "How we work",
  title: ["From first conversation", "to continuous protection"],
  intro: "A clear, three-step engagement built around your infrastructure, your risks and the way your business runs.",
  steps: [
    {
      title: "Security Assessment",
      body: "We discuss your infrastructure, risks and cybersecurity challenges with our specialists to identify vulnerabilities and security gaps.",
    },
    {
      title: "Tailored Strategy",
      body: "We build a customised cybersecurity framework and defence strategy aligned with your business operations.",
    },
    {
      title: "Continuous Protection",
      body: "Proactive monitoring, threat detection and rapid incident response keep you secure and resilient for the long term.",
    },
  ],
};

export const command = {
  eyebrow: "Stay ahead",
  title: ["Strengthen your", "cyber defences today."],
  subtitle:
    "Cyber threats evolve every day. Our experts keep you ahead with proactive monitoring, advanced threat intelligence and rapid response designed to minimise risk and maximise resilience.",
};

export const careers = {
  eyebrow: "Build meaningful careers",
  title: "Build your career in cybersecurity",
  body: "Join a team of cybersecurity innovators protecting businesses against sophisticated digital threats. Work alongside experts in threat intelligence, incident response, cloud security and AI-driven defence.",
  cta: { label: "View open positions", href: "/careers/" },
  areas: ["Threat intelligence", "Incident response", "Cloud security", "AI-driven defence"],
};

export const cta = {
  title: ["Protecting businesses through", "advanced cybersecurity solutions."],
  button: { label: "Book a Security Consultation", href: "/contact/" },
};

export const footer = {
  blurb: "Protecting businesses through advanced cybersecurity solutions.",
  columns: [
    {
      title: "Company",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about/" },
        { label: "Team", href: "/team/" },
        { label: "Blog", href: "/blog/" },
        { label: "Careers", href: "/careers/" },
        { label: "Contact", href: "/contact/" },
      ],
    },
    {
      title: "Services",
      links: serviceList.map((s) => ({ label: s.title, href: `/services/${s.slug}/` })),
    },
  ],
};
