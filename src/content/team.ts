// Team members, from the client's live Team page (essetech-secure.tech/team/).
// The "Lorem ipsum / CEO" placeholder card on the live page is left out.

export type Member = { name: string; role: string; bio: string[] };

// Photos come from the live Team page, resized into public/team/<slug>.webp.
const slug = (name: string) => name.replace(/,.*$/, "").replace(/\.$/, "").trim().toLowerCase().replace(/\s+/g, "-");
export const photoOf = (m: Member) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/team/${slug(m.name)}.webp`;

export const team: Member[] = [
  {
    "name": "James Olowo",
    "role": "Founder · Business & Technology Executive",
    "bio": [
      "James Olowo is a dynamic business and technology executive, entrepreneur, and founder of EsseTech Secure, a company dedicated to helping organizations strengthen their cybersecurity posture, improve operational resilience, and navigate the evolving digital risk landscape. With a unique combination of financial expertise, technology leadership, and cybersecurity knowledge, James has built a career focused on driving innovation, governance, and business transformation.",
      "James holds a Master’s Degree in Cybersecurity from the University of Massachusetts and a Bachelor’s Degree in Accounting and Business Management from La Roche University. His multidisciplinary educational background enables him to bridge the gap between business strategy, financial management, and information security.",
      "Throughout his career, James has held progressively responsible leadership roles across finance and technology. He served as a Corporate Accountant with SNF Management Company, Financial Analyst at Trinity Capital Investment, and Senior Accounts Receivable professional at Dell Technologies. He later advanced into technology leadership as a Senior Principal Information Systems Project Manager, leading complex enterprise initiatives and cross-functional teams to deliver strategic business outcomes.",
      "James maintains a strong commitment to professional excellence through numerous industry certifications, including Security Operations Center (SOC), AWS Cloud, IT Auditing and Governance, Risk and Compliance (GRC), Certified SAFe® 6 Agilist, Registered Scrum Master, Registered Product Owner, and ICAgile Certified Professional credentials.",
      "As a visionary leader, James combines strategic insight, technical expertise, and operational excellence to help organizations embrace innovation, manage risk, and achieve sustainable growth in an increasingly digital world."
    ]
  },
  {
    "name": "Hyunryeong Jung",
    "role": "Head of Marketing",
    "bio": [
      "Experienced international business and trade professional with a strong background in global logistics, import operations, business center management, and international trade promotion. Skilled in coordinating cross-border trade activities, managing import processes, fostering client relationships, and supporting business growth in a dynamic international environments.",
      "Hyunryeong holds a Bachelor’s degree in International Business, Trade and Commerce and a minor in English from Busan University of Foreign Studies South Korea. Throughout her career, she has developed expertise in international trade regulations, supply chain coordination, customer service, and operational management."
    ]
  },
  {
    "name": "Dan Rukandagira",
    "role": "Partner & Head of Customer Relations",
    "bio": [
      "Dan Rukandagira is a dedicated business leader serving as Partner and Head of Customer Relations, where he plays a pivotal role in building strong client partnerships and fostering long-term business growth. With a customer-centric approach and a passion for service excellence, Dan is responsible for overseeing client engagement strategies, strengthening stakeholder relationships, and ensuring the delivery of exceptional customer experiences.",
      "As a key member of the leadership team, Dan works closely with clients, partners, and internal stakeholders to understand business needs, address challenges, and develop solutions that create measurable value. His ability to build trust, communicate effectively, and maintain lasting relationships has contributed significantly to customer satisfaction, client retention, and organizational success.",
      "Dan’s leadership philosophy is centered on responsiveness, integrity, and collaboration. He believes that strong customer relationships are the foundation of sustainable business growth and is committed to creating an environment where clients feel valued, supported, and confident in the services provided.",
      "In his role as Partner, Dan also contributes to strategic planning, business development initiatives, and organizational growth efforts. His combination of relationship management expertise, business insight, and commitment to excellence positions him as a trusted advisor and advocate for both clients and the organization.",
      "Through his leadership, Dan continues to strengthen customer partnerships and drive a culture of service, accountability, and continuous improvement."
    ]
  },
  {
    "name": "Dilshod Abdullaev",
    "role": "Entrepreneur · Sales & Business Development",
    "bio": [
      "Dilshod Abdullaev is an accomplished business professional and entrepreneur with a strong background in sales, business development, and customer relationship management. With experience spanning automotive sales and business ownership, he has demonstrated a consistent ability to drive revenue growth, build lasting client relationships, and identify strategic opportunities that create long-term value.",
      "Dilshod earned a Bachelor of Arts in Commercial Law from Westminster International University and an Associate Degree in Accounting from LaGuardia Community College. His academic foundation combines legal, financial, and business disciplines, providing him with a comprehensive understanding of commercial operations, regulatory environments, and financial management.",
      "As a Senior Sales Executive at Galpin Motors, Dilshod has developed expertise in sales strategy, customer engagement, negotiation, and market development. He has earned recognition for delivering exceptional customer experiences while consistently achieving sales performance objectives in a highly competitive industry.",
      "In addition to his corporate experience, Dilshod is the Founder of Golden Bears, where he applies his leadership, business development, and strategic planning skills to drive organizational growth and innovation.",
      "Known for his entrepreneurial mindset, strong work ethic, and results-oriented approach, Dilshod is committed to creating business success through integrity, customer focus, and operational excellence."
    ]
  },
  {
    "name": "Quinton Harris",
    "role": "Engineering and Configuration Management Professional",
    "bio": [
      "Quinton Harris is an accomplished engineering and configuration management professional with extensive experience supporting complex defense and naval combat system programs. He holds a Bachelor of Science in Mechanical Engineering from North Carolina A&T State University and has built a distinguished career delivering technical leadership, product lifecycle management, and engineering change management solutions for mission-critical defense systems.",
      "Currently serving as a Configuration Manager at Lockheed Martin, Quinton leads enterprise product data management and engineering change processes for advanced naval and defense programs. His expertise includes product lifecycle management (PLM), configuration control, engineering documentation, change review boards, bill of materials management, and cross-functional program coordination. He has played a key role in optimizing workflows, integrating engineering systems, supporting manufacturing and delivery schedules, and ensuring compliance with customer and contractual requirements.",
      "Previously, as a Project Engineer Associate with Lockheed Martin, Quinton led multidisciplinary engineering teams responsible for developing technical data packages and integrating naval combat systems aboard U.S. Navy platforms. His work included system design reviews, engineering product development, technical documentation, customer engagement, and engineering change implementation.",
      "Known for his strong analytical skills, leadership capabilities, and commitment to operational excellence, Quinton consistently delivers innovative solutions that improve efficiency, reduce risk, and support successful program execution within highly regulated and technically demanding environments."
    ]
  },
  {
    "name": "Gilbert Ndayambaje",
    "role": "Partner & Head of Engineering",
    "bio": [
      "Gilbert Ndayambaje is an accomplished software engineering professional with extensive experience designing, developing, and delivering scalable technology solutions. He holds a Master’s Degree from the University of Tesla and a Bachelor’s Degree from Hendrix College, where he built a strong foundation in computer science, software engineering, and emerging technologies.",
      "With more than 10 years of experience as a Senior Software Development Engineer at Amazon, Gilbert has played a key role in the development of large-scale distributed systems, cloud-based applications, and high-performance software solutions. Throughout his tenure, he has demonstrated expertise in software architecture, system optimization, technical leadership, and cross-functional collaboration, contributing to innovative products that serve millions of customers worldwide.",
      "Prior to his role at Amazon, Gilbert worked as a Software Developer at Metadata Technology, where he gained valuable experience in software design."
    ]
  },
  {
    "name": "William Kayitare, Ph.D.",
    "role": "Partner",
    "bio": [
      "William Kayitare is a chemist and researcher with expertise in nanoscience, toxicology, and interdisciplinary scientific research. He earned a Doctor of Philosophy (Ph.D.) in Chemistry from the University of California, Berkeley, where he developed advanced research skills in chemical sciences and contributed to innovative scientific investigations. He previously obtained a Bachelor of Science in Chemistry from Jackson State University, building a strong foundation in analytical, organic, and physical chemistry.",
      "William’s research experience includes serving as a Researcher at the Interdisciplinary Center for Nanotoxicity, where he conducted studies examining the interactions between nanomaterials and biological systems, contributing to the understanding of nanomaterial safety and environmental health impacts.",
      "He also participated in the prestigious SURF (Summer Undergraduate Research Fellowship) Program at the California Institute of Technology (Caltech) as a SURF Scholar."
    ]
  },
  {
    "name": "Sylvia Mwalye, MBA, PMP",
    "role": "Partner & Head of Government Contracts",
    "bio": [
      "Sylvia Mwalye is a PMP-certified financial management professional with over a decade of experience delivering strategic financial leadership and budgetary oversight for federal government agencies. Holding a Master of Business Administration (MBA) in Finance from Wilmington University and a Bachelor of Science in Management from Delaware State University, Sylvia combines strong academic credentials with extensive practical expertise in federal financial management.",
      "Throughout her career, Sylvia has successfully supported budget formulation, execution, financial reporting, and performance management initiatives across multiple federal agencies. She has managed and overseen budgets exceeding $100 million, providing financial forecasting, variance analysis, reconciliations, audit readiness support, and compliance monitoring to enhance fiscal accountability and operational effectiveness.",
      "Sylvia possesses deep expertise in financial analysis, reporting automation, data analytics, and process improvement. She leverages advanced tools including Microsoft Excel, SQL, Power BI, and other analytical platforms to transform complex financial data into meaningful insights that support executive decision-making, improve reporting efficiency, and strengthen organizational performance.",
      "Her professional experience includes supporting mission-critical programs within the Department of Defense (U.S. Army), Transportation Security Administration (TSA), Department of Homeland Security (DHS), U.S. Census Bureau, Defense Logistics Agency (DLA), Department of Labor (DOL), and Immigration and Customs Enforcement (ICE). In these roles, she has consistently helped organizations strengthen internal controls, improve financial operations, maintain regulatory compliance, and achieve strategic objectives.",
      "Driven by a passion for data-informed financial management, Sylvia is committed to advancing organizational excellence through sound fiscal stewardship, innovative problem-solving, and continuous process improvement. Her ability to align financial strategy with operational goals makes her a trusted advisor and valuable partner in supporting mission-driven government programs."
    ]
  },
  {
    "name": "Paul Mashami",
    "role": "Technology and Data Leader",
    "bio": [
      "Paul Mashami is a technology and data leader with extensive experience driving data engineering, analytics, business intelligence, and software development initiatives within the healthcare and pharmaceutical industries. Throughout his career, he has built a reputation for transforming complex data into strategic business assets that improve operational performance, support informed decision-making, and accelerate organizational growth.",
      "Paul holds a Bachelor of Science in Computer Science with a minor in Mathematics from La Roche University and advanced graduate studies in Information Technology, Software Engineering, and Management from Carnegie Mellon University. His educational background provides a strong foundation in technology innovation, analytical problem-solving, and leadership.",
      "Over the course of his career, Paul has held key positions at leading organizations, including Data Warehouse Application Developer at Highmark Inc., Manager of Data Engineering and Business Intelligence at Pfizer."
    ]
  }
];
