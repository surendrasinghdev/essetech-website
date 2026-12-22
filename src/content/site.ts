/**
 * All homepage copy lives here so it can be swapped in one place.
 *
 * ⚠️ PLACEHOLDER CONTENT
 * The live site (essetech-secure.tech) could not be read from the build
 * environment, so every string, number and contact detail below is a
 * stand-in. Replace each value with the client's real copy before launch.
 * Search for "TODO(content)" to find every spot.
 */

export const site = {
  name: "EsseTech Secure",
  shortName: "EsseTech",
  tagline: "Where Technology Meets Trusted Security",
  url: "https://essetech-secure.tech",
  description:
    "EsseTech protects businesses with proactive cybersecurity: assessment, monitoring and response, built around your infrastructure.", // TODO(content)
  email: "hello@essetech-secure.tech", // TODO(content)
  phone: "+00 000 000 0000", // TODO(content)
  address: "Your office address", // TODO(content)
};

export const nav = [
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Blog", href: "/blog/" },
  { label: "Team", href: "/team/" },
  { label: "Contact", href: "/contact/" },
];

export const hero = {
  eyebrow: "Cybersecurity · Built to defend", // TODO(content)
  title: ["Security that locks", "every layer down"], // TODO(content)
  subtitle:
    "We find the gaps before attackers do, then harden, monitor and protect your systems, data and people around the clock.", // TODO(content)
  primaryCta: { label: "Get a Security Assessment", href: "/contact/" },
  secondaryCta: { label: "Explore Services", href: "/services/" },
  // Labels that float around the animated vault cabinet
  tags: ["Threat Isolation", "Data Encryption", "Access Control", "24/7 Monitoring"], // TODO(content)
};

export const capabilities = [
  // Scrolling marquee under the hero. TODO(content)
  "Penetration Testing",
  "Vulnerability Assessment",
  "Cloud Security",
  "Network Defense",
  "Incident Response",
  "Security Audits",
  "Compliance",
  "Endpoint Protection",
];

export const stats = {
  heading: ["Driven by real-world", "intelligence, we build", "security that holds."], // TODO(content)
  items: [
    // TODO(content): replace with verified client numbers only
    { value: 250, suffix: "+", label: "Security assessments delivered" },
    { value: 99.9, suffix: "%", decimals: 1, label: "Monitored uptime across client systems" },
    { value: 24, suffix: "/7", label: "Threat monitoring and response" },
    { value: 15, suffix: "min", label: "Average time to first response" },
  ],
};

export const services = {
  eyebrow: "What we do",
  title: ["Need to secure your", "digital ecosystem?"],
  subtitle:
    "From a one-time audit to continuous protection, every engagement is scoped around how your business actually runs.", // TODO(content)
  tabs: [
    // TODO(content): map to the client's real service list
    {
      id: "assess",
      label: "Assess",
      items: [
        { title: "Penetration Testing", body: "Real-world attack simulation against your web apps, APIs and networks." },
        { title: "Vulnerability Assessment", body: "Continuous scanning with prioritised, plain-language remediation." },
        { title: "Security Audit", body: "A full review of policies, configuration and controls against best practice." },
      ],
    },
    {
      id: "protect",
      label: "Protect",
      items: [
        { title: "Network Security", body: "Firewall, segmentation and traffic hardening that blocks lateral movement." },
        { title: "Cloud Security", body: "Locked-down configuration for AWS, Azure and GCP workloads." },
        { title: "Endpoint Protection", body: "Every laptop, server and device hardened and monitored." },
      ],
    },
    {
      id: "respond",
      label: "Respond",
      items: [
        { title: "Incident Response", body: "A rapid team that contains, investigates and recovers from attacks." },
        { title: "24/7 Monitoring", body: "Round-the-clock detection with alerts ranked by real risk." },
        { title: "Forensics", body: "Evidence-grade analysis of what happened, how, and how to stop it." },
      ],
    },
    {
      id: "comply",
      label: "Comply",
      items: [
        { title: "Compliance Readiness", body: "Get audit-ready for ISO 27001, SOC 2, GDPR and more." },
        { title: "Policy & Governance", body: "Security policies your team will actually follow." },
        { title: "Security Training", body: "Phishing simulations and awareness training for every employee." },
      ],
    },
  ],
};

export const layers = {
  eyebrow: "Defense in depth",
  title: ["One partner.", "Every layer protected."],
  note: "Connected protection. No gaps. No guesswork.", // TODO(content)
  items: [
    { n: "01", title: "Network", body: "Monitor traffic and stop suspicious behaviour in real time.", visual: "network" },
    { n: "02", title: "Cloud", body: "Protect infrastructure, workloads and sensitive data in the cloud.", visual: "cloud" },
    { n: "03", title: "Identity", body: "Secure identities, access permissions and privileged accounts.", visual: "identity" },
    { n: "04", title: "Response", body: "Detect, investigate and respond to incidents faster.", visual: "response" },
  ] as const,
};

export const command = {
  eyebrow: "Visibility",
  title: ["Every threat.", "One command center."],
  subtitle: "A clear view of your security posture, and the power to act on it.", // TODO(content)
};

export const workflow = {
  eyebrow: "How we work",
  title: ["From first scan", "to full control"],
  steps: [
    // TODO(content)
    { title: "Discover", body: "We map your assets, users and attack surface so nothing stays hidden." },
    { title: "Assess", body: "Manual and automated testing exposes real, exploitable risk, ranked by impact." },
    { title: "Harden", body: "We fix what matters first and help your team close the gaps for good." },
    { title: "Monitor", body: "Continuous detection and response keeps you protected as threats evolve." },
  ],
};

export const cta = {
  title: ["Streamline your security with", "unified visibility and rapid response."], // TODO(content)
  button: { label: "Book a Free Consultation", href: "/contact/" },
};

export const footer = {
  newsletter: "Get security insights in your inbox.", // TODO(content)
  columns: [
    { title: "Company", links: [{ label: "About", href: "/about/" }, { label: "Team", href: "/team/" }, { label: "Blog", href: "/blog/" }, { label: "Contact", href: "/contact/" }] },
    { title: "Services", links: [{ label: "Penetration Testing", href: "/services/" }, { label: "Cloud Security", href: "/services/" }, { label: "Incident Response", href: "/services/" }, { label: "Compliance", href: "/services/" }] },
  ],
  socials: [
    // TODO(content): real profile URLs
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
    { label: "Instagram", href: "#" },
  ],
};
