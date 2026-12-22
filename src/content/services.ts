// Service page content, taken from the client's live service pages (essetech-secure.tech).
// Two leftover template sentences on the live MDR page (home-care text) were removed/rewritten.

export type ServiceDetail = {
  heroTitle: string;
  intro: string;
  ctaLabel: string;
  overviewTitle: string;
  overview: string;
  benefits: { title: string; body: string }[];
  capabilitiesTitle: string;
  capabilities: { title: string; body: string }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  closingTitle: string;
  closing: string;
  closingCta: string;
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "cyber-risk-assessments": {
    "heroTitle": "Cyber Risk Assessment Services",
    "intro": "Understand your organization’s cyber risk exposure and make informed security decisions. EsseTech Secure provides comprehensive Cyber Risk Assessment services that help identify vulnerabilities, evaluate threats, and prioritize security improvements to strengthen your overall cybersecurity posture.",
    "ctaLabel": "Request Security Assessment",
    "overviewTitle": "Identify Risks Before They Become Security Incidents",
    "overview": "Organizations face an increasingly complex threat landscape that requires proactive risk management. Our Cyber Risk Assessment services help businesses identify critical assets, evaluate potential threats, assess vulnerabilities, and develop effective strategies to reduce cyber risk and improve resilience.",
    "benefits": [
      {
        "title": "Risk Identification",
        "body": "Identify critical assets, potential threats, and security weaknesses across your environment."
      },
      {
        "title": "Threat Analysis",
        "body": "Evaluate current and emerging cyber threats that may impact business operations."
      },
      {
        "title": "Vulnerability Assessment",
        "body": "Assess vulnerabilities and security gaps that could be exploited by threat actors."
      },
      {
        "title": "Risk Prioritization",
        "body": "Determine the likelihood and potential impact of identified risks to support informed decision-making."
      },
      {
        "title": "Strategic Recommendations",
        "body": "Receive actionable guidance and mitigation strategies to strengthen security controls."
      }
    ],
    "capabilitiesTitle": "Core Cyber Risk Assessment Capabilities",
    "capabilities": [
      {
        "title": "Cyber Risk Evaluation",
        "body": "Analyze risks across systems, networks, applications, and business processes."
      },
      {
        "title": "Security Gap Analysis",
        "body": "Identify weaknesses in existing cybersecurity controls and policies."
      },
      {
        "title": "Risk Management Planning",
        "body": "Develop practical strategies to reduce cyber risk and improve organizational resilience."
      },
      {
        "title": "Continuous Risk Monitoring",
        "body": "Support ongoing risk management efforts as threats and business environments evolve."
      }
    ],
    "faqTitle": "Frequently Asked Questions",
    "faq": [
      {
        "q": "What is a Cyber Risk Assessment?",
        "a": "A Cyber Risk Assessment is a structured process used to identify, evaluate, and prioritize cybersecurity risks that could impact an organization’s operations, data, and critical assets."
      },
      {
        "q": "Why are Cyber Risk Assessments important?",
        "a": "They help organizations understand their security exposure, prioritize investments, reduce vulnerabilities, and improve overall cybersecurity resilience."
      },
      {
        "q": "How often should a Cyber Risk Assessment be performed?",
        "a": "Organizations should perform assessments regularly and whenever significant changes occur within their technology environment or business operations."
      }
    ],
    "closingTitle": "Make Smarter Security Decisions",
    "closing": "Gain a clear understanding of your cyber risks and build a stronger security foundation with expert-led Cyber Risk Assessment services.",
    "closingCta": "Request Security Assessment"
  },
  "identity-access-management": {
    "heroTitle": "Identity & Access Management Services",
    "intro": "Protect critical systems and sensitive data with advanced Identity & Access Management solutions. EsseTech Secure helps organizations control user access, secure digital identities, and reduce the risk of unauthorized access across modern IT environments.",
    "ctaLabel": "Request Security Assessment",
    "overviewTitle": "Secure Identities. Control Access. Reduce Risk.",
    "overview": "Identity-based attacks remain one of the most common methods used by cybercriminals to gain unauthorized access to business systems. Our Identity & Access Management services help organizations strengthen authentication, manage user privileges, and protect sensitive information through secure access controls.",
    "benefits": [
      {
        "title": "Identity Management",
        "body": "Manage digital identities securely throughout the user lifecycle, from onboarding to offboarding."
      },
      {
        "title": "Access Control",
        "body": "Ensure users only have access to the systems, applications, and data required for their roles."
      },
      {
        "title": "Privileged Access Management",
        "body": "Protect administrative accounts and privileged users from unauthorized access and misuse."
      },
      {
        "title": "Third-Party Access Security",
        "body": "Control and monitor access granted to vendors, contractors, and external partners."
      },
      {
        "title": "Identity Governance",
        "body": "Maintain visibility, accountability, and compliance through continuous access reviews and governance controls."
      }
    ],
    "capabilitiesTitle": "Core Identity & Access Management Capabilities",
    "capabilities": [
      {
        "title": "Identity Lifecycle Management",
        "body": "Manage user identities, permissions, and access rights throughout their lifecycle."
      },
      {
        "title": "Privileged Access Management",
        "body": "Secure high-risk accounts that have elevated access to critical business systems."
      },
      {
        "title": "Role-Based Access Control",
        "body": "Assign access privileges based on job responsibilities to strengthen security and operational efficiency."
      },
      {
        "title": "Identity Governance & Compliance",
        "body": "Monitor and review user access rights to support security policies and regulatory requirements."
      }
    ],
    "faqTitle": "Frequently Asked Questions",
    "faq": [
      {
        "q": "Why is Identity & Access Management important?",
        "a": "Identity & Access Management helps organizations prevent unauthorized access, protect sensitive information, and reduce the risk of data breaches."
      },
      {
        "q": "What is Privileged Access Management?",
        "a": "Privileged Access Management secures administrative and high-level accounts that have access to critical systems, applications, and business data."
      },
      {
        "q": "How does IAM improve cybersecurity?",
        "a": "IAM strengthens authentication, enforces access controls, reduces insider threats, and helps organizations maintain compliance with security requirements."
      }
    ],
    "closingTitle": "Protect Every Identity. Secure Every Access Point.",
    "closing": "Strengthen your cybersecurity posture with advanced Identity & Access Management solutions designed to protect users, control access, and safeguard critical business assets.",
    "closingCta": "Request Security Assessment"
  },
  "cloud-security": {
    "heroTitle": "Cloud Security Services",
    "intro": "Secure your cloud environment with advanced protection strategies designed to safeguard critical data, applications, and infrastructure. EsseTech Secure helps organizations reduce cloud risks, improve visibility, and strengthen security across public, private, and hybrid cloud environments.",
    "ctaLabel": "Request Security Assessment",
    "overviewTitle": "Strengthening Security Across Modern Cloud Environments",
    "overview": "As organizations continue adopting cloud technologies, security challenges become increasingly complex. Our Cloud Security services help businesses maintain visibility, protect sensitive information, and defend against evolving cyber threats while supporting digital transformation initiatives.",
    "benefits": [
      {
        "title": "Cloud Visibility",
        "body": "Gain comprehensive visibility across cloud assets, workloads, and user activities."
      },
      {
        "title": "Secure Cloud Architecture",
        "body": "Build and maintain secure cloud environments aligned with industry best practices."
      },
      {
        "title": "Threat Detection",
        "body": "Identify and respond to suspicious activities before they impact business operations."
      },
      {
        "title": "Risk Reduction",
        "body": "Minimize security gaps, misconfigurations, and vulnerabilities across cloud platforms."
      },
      {
        "title": "Compliance Support",
        "body": "Support regulatory compliance requirements through continuous security monitoring."
      }
    ],
    "capabilitiesTitle": "Core Cloud Security Capabilities",
    "capabilities": [
      {
        "title": "Cloud Security Management",
        "body": "Protect cloud infrastructure through continuous monitoring and security controls."
      },
      {
        "title": "Workload Security Monitoring",
        "body": "Monitor cloud workloads and applications for suspicious behavior and security threats."
      },
      {
        "title": "Cloud Threat Detection",
        "body": "Detect unauthorized access attempts, malicious activity, and emerging cyber risks."
      },
      {
        "title": "Incident Response",
        "body": "Rapidly investigate and respond to cloud-based security incidents."
      }
    ],
    "faqTitle": "Common Questions About Cloud Security",
    "faq": [
      {
        "q": "Why is cloud security important?",
        "a": "Cloud environments store critical business data and applications, making them attractive targets for cybercriminals. Effective cloud security reduces risk and protects valuable assets."
      },
      {
        "q": "Do you support hybrid cloud environments?",
        "a": "Yes. Our solutions support public, private, and hybrid cloud environments to provide comprehensive security coverage."
      },
      {
        "q": "Can cloud security improve compliance?",
        "a": "Yes. Continuous monitoring, access controls, and security governance help organizations meet compliance requirements."
      }
    ],
    "closingTitle": "Secure Your Cloud Infrastructure Today",
    "closing": "Protect your cloud environment with proactive monitoring, threat detection, and expert security guidance designed for modern organizations.",
    "closingCta": "Schedule Security Consultation"
  },
  "data-protection": {
    "heroTitle": "Data Protection Services",
    "intro": "Protect your organization’s most valuable asset—its data. EsseTech Secure delivers comprehensive Data Protection solutions that help businesses secure sensitive information, prevent data loss, and maintain compliance across modern digital environments.",
    "ctaLabel": "Request Security Assessment",
    "overviewTitle": "Protect Sensitive Data from Evolving Cyber Threats",
    "overview": "As organizations generate and store increasing volumes of critical information, protecting data has become a business priority. Our Data Protection solutions help safeguard sensitive data across endpoints, networks, cloud environments, and storage systems while reducing the risk of breaches, leaks, and unauthorized access.",
    "benefits": [
      {
        "title": "Data Loss Prevention",
        "body": "Prevent sensitive information from being exposed, transferred, or accessed by unauthorized users."
      },
      {
        "title": "Data Classification",
        "body": "Identify and categorize critical business information to apply appropriate security controls."
      },
      {
        "title": "Data Visibility",
        "body": "Gain visibility into where sensitive data resides and how it is accessed throughout the organization."
      },
      {
        "title": "Data Security Controls",
        "body": "Protect data in use, in transit, and at rest through advanced security technologies and best practices."
      },
      {
        "title": "Compliance Support",
        "body": "Support regulatory and industry compliance requirements through effective data protection strategies."
      }
    ],
    "capabilitiesTitle": "Core Data Protection Capabilities",
    "capabilities": [
      {
        "title": "Data Loss Prevention (DLP)",
        "body": "Monitor, detect, and prevent unauthorized sharing or exposure of sensitive information."
      },
      {
        "title": "Data Classification & Governance",
        "body": "Organize and manage critical data to improve security, compliance, and operational efficiency."
      },
      {
        "title": "Data Monitoring & Visibility",
        "body": "Track data usage, movement, and access across your environment to reduce risk."
      },
      {
        "title": "Information Protection Strategy",
        "body": "Develop security frameworks and controls that protect critical business information from modern threats."
      }
    ],
    "faqTitle": "Frequently Asked Questions",
    "faq": [
      {
        "q": "Why is data protection important?",
        "a": "Data protection helps organizations prevent breaches, protect sensitive information, maintain customer trust, and meet regulatory requirements."
      },
      {
        "q": "What is Data Loss Prevention (DLP)?",
        "a": "DLP is a security approach that helps organizations identify, monitor, and protect sensitive information from unauthorized access, sharing, or disclosure."
      },
      {
        "q": "How does data protection support compliance?",
        "a": "Effective data protection controls help organizations meet industry regulations, privacy requirements, and security standards while reducing operational risk."
      }
    ],
    "closingTitle": "Protect Your Most Valuable Business Asset",
    "closing": "Strengthen your organization’s ability to secure sensitive information, reduce cyber risk, and maintain business continuity with advanced Data Protection solutions.",
    "closingCta": "Request Security Assessment"
  },
  "incident-response": {
    "heroTitle": "Incident Response Services",
    "intro": "When a cyber incident occurs, every second matters. EsseTech Secure provides rapid incident response services to help organizations contain threats, minimize disruption, investigate root causes, and restore operations with confidence.",
    "ctaLabel": "Request Immediate Assistance",
    "overviewTitle": "Expert Response When Cyber Threats Strike",
    "overview": "Cyberattacks can cause operational disruption, financial losses, and reputational damage. Our Incident Response team provides rapid containment, investigation, recovery, and post-incident support to help organizations respond effectively and strengthen future resilience.",
    "benefits": [
      {
        "title": "24/7 Incident Response",
        "body": "Access experienced cybersecurity professionals who are ready to respond to security incidents around the clock."
      },
      {
        "title": "Threat Containment",
        "body": "Quickly isolate affected systems and stop threats from spreading across your environment."
      },
      {
        "title": "Digital Forensics",
        "body": "Investigate incidents, identify attack methods, and determine the scope and impact of security breaches."
      },
      {
        "title": "Recovery Support",
        "body": "Restore critical systems and business operations while reducing downtime and disruption."
      },
      {
        "title": "Post-Incident Monitoring",
        "body": "Continuous monitoring to identify lingering threats and prevent recurring attacks."
      }
    ],
    "capabilitiesTitle": "Core Incident Response Capabilities",
    "capabilities": [
      {
        "title": "Incident Investigation",
        "body": "Comprehensive analysis of security incidents to determine root cause and business impact."
      },
      {
        "title": "Threat Containment",
        "body": "Rapid actions to isolate compromised systems and prevent further damage."
      },
      {
        "title": "Digital Forensics",
        "body": "Evidence collection and forensic analysis to support investigations and remediation efforts."
      },
      {
        "title": "Recovery & Remediation",
        "body": "Guidance and support to restore operations and strengthen security controls."
      }
    ],
    "faqTitle": "Common Questions About Incident Response",
    "faq": [
      {
        "q": "When should an organization engage an Incident Response team?",
        "a": "Organizations should engage an Incident Response team immediately after detecting suspicious activity, unauthorized access, ransomware, or a confirmed security breach."
      },
      {
        "q": "What happens during an incident response engagement?",
        "a": "The process typically includes investigation, threat containment, forensic analysis, recovery planning, and post-incident recommendations."
      },
      {
        "q": "Can Incident Response help reduce downtime?",
        "a": "Yes. Rapid containment and expert guidance help organizations restore operations faster and minimize business disruption."
      }
    ],
    "closingTitle": "Respond Faster. Recover Stronger.",
    "closing": "Protect your organization with expert-led incident response services designed to contain threats, reduce impact, and accelerate recovery.",
    "closingCta": "Request Immediate Assistance"
  },
  "managed-detection-response": {
    "heroTitle": "Managed Detection & Response Services",
    "intro": "EsseTech Secure delivers advanced Managed Detection & Response (MDR) services that help organizations detect, investigate, and respond to sophisticated cyber threats in real time. Our experts combine threat intelligence, behavioral analytics, and proactive threat hunting to strengthen your security posture.",
    "ctaLabel": "Request Security Assessment",
    "overviewTitle": "Proactive Threat Detection Built for Modern Organizations",
    "overview": "As cyber threats continue to evolve, organizations require continuous monitoring and rapid response capabilities. Our MDR services provide expert-led threat detection, investigation, and containment to reduce risk and minimize operational disruption.",
    "benefits": [
      {
        "title": "24/7 Threat Monitoring",
        "body": "Continuous monitoring of your environment to identify suspicious activities before they become major security incidents."
      },
      {
        "title": "Threat Hunting",
        "body": "Proactively searching for hidden threats, malicious activity, and indicators of compromise across your infrastructure."
      },
      {
        "title": "Rapid Incident Response",
        "body": "Quick containment and remediation actions to reduce the impact of security incidents."
      },
      {
        "title": "Behavioral Analytics",
        "body": "Advanced analytics and threat intelligence to detect sophisticated attacks that traditional tools may miss."
      },
      {
        "title": "Security Visibility",
        "body": "Enhanced visibility across endpoints, networks, cloud environments, and critical assets."
      }
    ],
    "capabilitiesTitle": "Core Managed Detection & Response Capabilities",
    "capabilities": [
      {
        "title": "Threat Monitoring",
        "body": "Real-time monitoring and analysis of security events across your organization."
      },
      {
        "title": "Threat Intelligence",
        "body": "Actionable intelligence that helps identify emerging threats and attacker behavior."
      },
      {
        "title": "Incident Investigation",
        "body": "Detailed analysis of security alerts and suspicious activities to determine impact and root cause."
      },
      {
        "title": "Threat Containment",
        "body": "Rapid isolation of compromised endpoints and accounts to stop threats from spreading."
      }
    ],
    "faqTitle": "Common Questions About Managed Detection & Response",
    "faq": [
      {
        "q": "What is Managed Detection & Response (MDR)?",
        "a": "MDR is a managed cybersecurity service that combines advanced threat detection, continuous monitoring, threat hunting, and incident response to protect organizations from cyber threats."
      },
      {
        "q": "How does MDR differ from traditional monitoring?",
        "a": "Traditional monitoring generates alerts, while MDR includes expert investigation, threat hunting, and active response capabilities."
      },
      {
        "q": "Can MDR help prevent ransomware attacks?",
        "a": "Yes. MDR helps identify suspicious behavior early, allowing security teams to contain threats before they escalate into ransomware incidents."
      }
    ],
    "closingTitle": "Strengthen Your Cyber Defenses with 24/7 MDR Protection",
    "closing": "Protect your organization with expert-led threat monitoring, proactive threat hunting, and rapid incident response services designed to reduce cyber risk.",
    "closingCta": "Schedule Security Consultation"
  },
  "soc-monitoring": {
    "heroTitle": "SOC Monitoring Services",
    "intro": "Stay ahead of cyber threats with continuous Security Operations Center (SOC) monitoring. EsseTech Secure provides 24/7 threat monitoring, detection, and response services designed to identify suspicious activities, reduce security risks, and strengthen your organization’s cyber resilience.",
    "ctaLabel": "Request Security Assessment",
    "overviewTitle": "24/7 Security Monitoring for Modern Threat Landscapes",
    "overview": "Cyber threats evolve every day, making continuous visibility and rapid response essential. Our SOC Monitoring services combine advanced threat detection, security analytics, threat intelligence, and expert oversight to help organizations detect and respond to threats before they impact business operations.",
    "benefits": [
      {
        "title": "Continuous Monitoring",
        "body": "Monitor networks, endpoints, cloud environments, and critical systems around the clock."
      },
      {
        "title": "Threat Detection",
        "body": "Identify suspicious activities, malicious behavior, and potential security incidents in real time."
      },
      {
        "title": "Security Analytics",
        "body": "Leverage advanced analytics and threat intelligence to improve detection accuracy."
      },
      {
        "title": "Incident Escalation",
        "body": "Rapidly investigate and escalate critical security events for immediate response."
      },
      {
        "title": "Operational Visibility",
        "body": "Gain clear visibility into your organization’s security posture and emerging threats."
      }
    ],
    "capabilitiesTitle": "Core SOC Monitoring Capabilities",
    "capabilities": [
      {
        "title": "24/7 Security Monitoring",
        "body": "Continuous monitoring of security events across your infrastructure."
      },
      {
        "title": "Threat Intelligence Integration",
        "body": "Utilize actionable intelligence to identify and prioritize emerging threats."
      },
      {
        "title": "Security Event Investigation",
        "body": "Analyze alerts and suspicious activities to determine severity and business impact."
      },
      {
        "title": "Threat Detection & Response",
        "body": "Detect, investigate, and respond to cyber threats before they escalate into major incidents."
      }
    ],
    "faqTitle": "Frequently Asked Questions",
    "faq": [
      {
        "q": "What is SOC Monitoring?",
        "a": "SOC Monitoring is a managed security service that continuously monitors an organization’s environment for suspicious activity, security events, and cyber threats."
      },
      {
        "q": "Why is 24/7 monitoring important?",
        "a": "Cyberattacks can occur at any time. Continuous monitoring helps organizations identify and respond to threats quickly, minimizing potential damage."
      },
      {
        "q": "How does SOC Monitoring improve security?",
        "a": "SOC Monitoring provides real-time visibility, threat detection, expert analysis, and faster incident response capabilities that strengthen overall cybersecurity resilience."
      }
    ],
    "closingTitle": "Gain Continuous Visibility into Your Security Environment",
    "closing": "Protect your organization with expert-led SOC monitoring services designed to detect threats early, improve response times, and reduce cyber risk.",
    "closingCta": "Request Security Assessment"
  },
  "vulnerability-assessments": {
    "heroTitle": "Vulnerability Assessment Services",
    "intro": "Identify security weaknesses before cybercriminals do. EsseTech Secure provides comprehensive vulnerability assessment services that help organizations uncover risks, strengthen defenses, and reduce exposure to cyber threats.",
    "ctaLabel": "Request Security Assessment",
    "overviewTitle": "Identify Weaknesses Before They Become Security Incidents",
    "overview": "Modern IT environments face constant threats from vulnerabilities, misconfigurations, and outdated systems. Our experts conduct detailed assessments to identify security gaps and provide actionable recommendations that improve your overall security posture.",
    "benefits": [
      {
        "title": "Network Security Assessment",
        "body": "Evaluate networks, servers, and connected devices to identify potential vulnerabilities."
      },
      {
        "title": "Application Security Review",
        "body": "Discover weaknesses within applications that could expose sensitive information or critical systems."
      },
      {
        "title": "Configuration Analysis",
        "body": "Identify security misconfigurations that increase organizational risk."
      },
      {
        "title": "Threat Exposure Assessment",
        "body": "Assess vulnerabilities that may be targeted by known and emerging cyber threats."
      },
      {
        "title": "Remediation Guidance",
        "body": "Receive prioritized recommendations to reduce risk and improve security controls."
      }
    ],
    "capabilitiesTitle": "Core Vulnerability Assessment Capabilities",
    "capabilities": [
      {
        "title": "Network Vulnerability Scanning",
        "body": "Identify weaknesses across servers, databases, network devices, and infrastructure."
      },
      {
        "title": "Security Gap Analysis",
        "body": "Evaluate existing security controls and uncover areas requiring improvement."
      },
      {
        "title": "Risk Prioritization",
        "body": "Classify vulnerabilities based on severity, business impact, and exploitability."
      },
      {
        "title": "Remediation Support",
        "body": "Guidance and recommendations to address identified vulnerabilities effectively."
      }
    ],
    "faqTitle": "Common Questions About Vulnerability Assessments",
    "faq": [
      {
        "q": "Why are vulnerability assessments important?",
        "a": "They help organizations proactively identify and address security weaknesses before attackers can exploit them."
      },
      {
        "q": "How often should vulnerability assessments be performed?",
        "a": "Regular assessments are recommended, especially after major infrastructure changes or the introduction of new systems."
      },
      {
        "q": "Will I receive remediation recommendations?",
        "a": "Yes. Every assessment includes actionable recommendations and prioritized guidance to strengthen your security posture."
      }
    ],
    "closingTitle": "Strengthen Your Security Posture Today",
    "closing": "Gain visibility into your security risks and take proactive steps to protect critical systems, applications, and business operations.",
    "closingCta": "Request Security Assessment"
  }
};
