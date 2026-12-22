// Blog posts. The first post is the one published on the client's live blog.
// The other two are DRAFTS written for this redesign so the blog layout has
// more than one entry. They need the client's review before launch.

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date
  category: "Risk" | "Monitoring" | "Response";
  visual: "gauge" | "pulse" | "shield";
  draft?: boolean;
  intro: string[];
  sections: { heading: string; body: string[] }[];
  faq?: { q: string; a: string }[];
  closing?: { heading: string; body: string };
};

export const posts: Post[] = [
  {
    slug: "why-cyber-risk-assessments-are-essential-for-modern-businesses",
    title: "Why Cyber Risk Assessments Are Essential for Modern Businesses",
    excerpt:
      "As cyber threats continue to evolve, organizations must understand their security risks before they become costly incidents.",
    date: "2026-05-30",
    category: "Risk",
    visual: "gauge",
    intro: [
      "As cyber threats continue to evolve, organizations must understand their security risks before they become costly incidents. A Cyber Risk Assessment helps businesses identify vulnerabilities, evaluate threats, and prioritize security improvements that strengthen overall resilience. By gaining visibility into potential weaknesses before attackers exploit them, organizations can make informed security decisions and allocate resources more effectively.",
      "In today’s rapidly changing threat landscape, proactive risk management has become a critical business requirement. Cyber Risk Assessments not only improve security visibility but also help organizations reduce exposure to cyber threats, minimize operational disruptions, and build a stronger foundation for long-term cybersecurity resilience.",
    ],
    sections: [
      {
        heading: "What Is Included in a Cyber Risk Assessment?",
        body: [
          "A Cyber Risk Assessment provides a structured evaluation of an organization’s cybersecurity posture. The process begins by identifying critical assets, systems, and sensitive data that require protection. Security professionals then analyze potential threats and evaluate vulnerabilities that could be exploited by cybercriminals.",
          "The assessment also measures the potential impact and likelihood of identified risks, allowing organizations to prioritize remediation efforts. This comprehensive approach helps businesses understand where their greatest risks exist and develop strategies to strengthen security controls.",
        ],
      },
      {
        heading: "Key Benefits of Cyber Risk Assessments",
        body: [
          "Organizations that regularly assess cyber risks are better prepared to defend against modern threats. A well-executed assessment provides greater visibility into security weaknesses while helping leadership teams make more informed cybersecurity decisions. It also supports stronger compliance efforts and improves overall readiness to respond to security incidents.",
          "Beyond reducing risk, Cyber Risk Assessments help organizations align their cybersecurity strategies with business objectives. This ensures that security investments are focused on areas that deliver the greatest protection and long-term value.",
        ],
      },
      {
        heading: "Common Cyber Risks Businesses Face Today",
        body: [
          "Businesses face a growing range of cyber threats that continue to increase in sophistication. Ransomware attacks, credential theft, data breaches, cloud security risks, and insider threats remain among the most common challenges organizations encounter. These threats can result in operational disruption, financial losses, regulatory penalties, and reputational damage.",
          "As organizations adopt new technologies and expand their digital environments, their attack surfaces continue to grow. Understanding these risks through regular assessments helps businesses proactively strengthen their defenses and reduce potential exposure.",
        ],
      },
      {
        heading: "Factors That Influence Cyber Risk Exposure",
        body: [
          "Every organization has unique risk factors that influence its cybersecurity posture. Technology infrastructure, cloud adoption, remote workforce environments, third-party vendor relationships, and industry-specific threats all play a significant role in determining overall risk exposure.",
          "Organizations operating in highly regulated industries often face additional compliance and security requirements. Regular Cyber Risk Assessments help identify how these factors impact security and provide actionable recommendations for reducing risk.",
        ],
      },
    ],
    faq: [
      {
        q: "What is a Cyber Risk Assessment?",
        a: "A Cyber Risk Assessment is a structured process used to identify, evaluate, and prioritize cybersecurity risks that may impact business operations.",
      },
      {
        q: "How often should Cyber Risk Assessments be performed?",
        a: "Organizations should perform assessments regularly and after major technology or infrastructure changes.",
      },
      {
        q: "Can Cyber Risk Assessments help prevent cyberattacks?",
        a: "While no assessment can eliminate all risk, they significantly improve visibility and help organizations address vulnerabilities before attackers exploit them.",
      },
      {
        q: "Who should conduct a Cyber Risk Assessment?",
        a: "Qualified cybersecurity professionals with expertise in risk analysis, threat evaluation, and security controls should perform assessments.",
      },
    ],
    closing: {
      heading: "Strengthen Your Security Posture Today",
      body: "Understanding cyber risks is the first step toward building a stronger security foundation. EsseTech Secure provides comprehensive Cyber Risk Assessment services that help organizations identify vulnerabilities, reduce risk, and improve cybersecurity resilience.",
    },
  },
  {
    slug: "what-24-7-soc-monitoring-does-for-your-business",
    title: "What 24/7 SOC Monitoring Actually Does for Your Business",
    excerpt:
      "Attackers do not keep office hours. Here is what continuous Security Operations Center monitoring looks like in practice, and why it matters.",
    date: "2026-12-15",
    category: "Monitoring",
    visual: "pulse",
    draft: true,
    intro: [
      "Cyberattacks can happen at any hour, and many are timed for nights, weekends and holidays, when fewer people are watching. A Security Operations Center (SOC) closes that gap by keeping continuous watch over your environment and acting on what it finds.",
    ],
    sections: [
      {
        heading: "Watching everything, all the time",
        body: [
          "A SOC collects security events from networks, endpoints, cloud services and critical systems in one place. Instead of each tool raising its own alerts in isolation, analysts see the full picture and can spot activity that only looks suspicious when the pieces are put together.",
        ],
      },
      {
        heading: "From alert to answer",
        body: [
          "Raw alerts are not the goal. Each one is investigated to decide whether it is harmless, suspicious or a real incident, and how much it could affect the business. Threat intelligence helps analysts recognise known attacker behaviour and prioritise what matters first.",
          "When something is serious, it is escalated immediately with the context your team needs to act, or handed straight to incident response.",
        ],
      },
      {
        heading: "Why it pays off",
        body: [
          "The earlier a threat is detected, the smaller the damage. Continuous monitoring shortens the time an attacker can move around unnoticed, reduces downtime and gives leadership a clear, ongoing view of the organisation’s security posture.",
        ],
      },
    ],
    faq: [
      {
        q: "Do we still need our own IT team?",
        a: "Yes. SOC monitoring works alongside your team: it watches, investigates and escalates, while your people keep running and improving your systems.",
      },
      {
        q: "What does a SOC monitor?",
        a: "Typically networks, endpoints, cloud environments and critical systems, so suspicious activity is visible wherever it starts.",
      },
    ],
    closing: {
      heading: "Gain continuous visibility",
      body: "EsseTech Secure provides 24/7 SOC monitoring designed to detect threats early, improve response times and reduce cyber risk.",
    },
  },
  {
    slug: "first-hours-of-a-cyber-incident",
    title: "The First Hours of a Cyber Incident: What to Do and What to Avoid",
    excerpt:
      "When a breach is discovered, the first decisions shape everything that follows. A calm, practical guide to the first hours.",
    date: "2026-12-08",
    category: "Response",
    visual: "shield",
    draft: true,
    intro: [
      "Discovering suspicious activity or a confirmed breach is stressful. The decisions made in the first hours have a large effect on how much damage is done and how quickly the business recovers. Having a plan before it happens is the best protection.",
    ],
    sections: [
      {
        heading: "Contain before you clean",
        body: [
          "The first priority is to stop the threat from spreading: isolate affected systems from the network and disable compromised accounts. Avoid wiping or rebuilding machines straight away, because that can destroy the evidence needed to understand what happened.",
        ],
      },
      {
        heading: "Preserve evidence",
        body: [
          "Logs, memory and disk images help investigators determine the attack method, what was accessed and whether the attacker is still present. Keep a written timeline of what was observed and every action taken.",
        ],
      },
      {
        heading: "Bring in experts early",
        body: [
          "Engage an incident response team as soon as suspicious activity, unauthorised access or ransomware is detected. Experienced responders can contain the threat faster, run forensic analysis and guide recovery while your team keeps the business running.",
        ],
      },
      {
        heading: "Recover and learn",
        body: [
          "Restore systems from known-good backups, monitor closely for signs that the attacker returns, and review what allowed the incident to happen. Each incident is a chance to strengthen controls for the future.",
        ],
      },
    ],
    closing: {
      heading: "Respond faster. Recover stronger.",
      body: "EsseTech Secure’s incident response team helps organisations contain threats, investigate root causes and restore operations with confidence.",
    },
  },
];

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export const readMinutes = (p: Post) => {
  const words = [...p.intro, ...p.sections.flatMap((s) => [s.heading, ...s.body]), ...(p.faq ?? []).flatMap((f) => [f.q, f.a])]
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 220));
};
