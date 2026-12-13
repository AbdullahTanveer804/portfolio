export interface ImpactMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  title: string;
  context: string;
  status: string;
  accentVariant: "teal" | "orange";
  impact: string;
  description: string;
  challenge: string;
  architecture: string;
  outcome: string;
  stack: string[];
  github?: string;
}

export interface ExperienceItem {
  title: string;
  organization: string;
  organizationUrl?: string;
  period: string;
  location: string;
  status: "Current" | "Leadership" | "Star Performer" | "Completed";
  summary: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  verifyUrl?: string;
}

export interface SkillCategory {
  title: string;
  iconName: "database" | "cpu" | "barChart" | "code" | "wrench";
  skills: string[];
}

export const PROFILE = {
  name: "Muhammad Abdullah Tanveer",
  shortName: "Abdullah Tanveer",
  role: "Data & Automation Engineer",
  tagline:
    "Designing industrial data pipelines, optimization engines, and enterprise ERP infrastructure that replace manual spreadsheets with reliable software.",
  availability: "Open to Data Engineering roles & European M.Sc. research",
  location: "Faisalabad, Punjab, Pakistan (Open to Relocation)",
  email: "abdullahdev804@gmail.com",
  phone: "+92 322 6039903",
  github: "https://github.com/AbdullahTanveer804",
  githubHandle: "AbdullahTanveer804",
  linkedin: "https://linkedin.com/in/abdullahdev804",
  linkedinHandle: "linkedin.com/in/abdullahdev804",
  resumeUrl: "/abdullah-resume.pdf",
} as const;

export const NAV_ITEMS = [
  { href: "#work", label: "Work" },
  { href: "#domains", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#credentials", label: "Credentials" },
] as const;

export const IMPACT_METRICS: ImpactMetric[] = [
  { value: "35-40% -> 55-60%", label: "Assembly Line Efficiency" },
  { value: "2-3 hrs -> Mins", label: "Daily IE Planning Time" },
  { value: "40,000+", label: "Records in Cloud ETL" },
  { value: "240 ECTS", label: "BS Computer Science (GCUF)" },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Assembly Line Balancing Optimization System",
    context: "Huqas Apparel Pvt Ltd",
    status: "Production · Private",
    accentVariant: "teal",
    impact: "Efficiency 35-40% -> 55-60% | Planning 2-3 hrs -> minutes",
    description:
      "Built with Industrial Engineering and a senior BI consultant using Python, FastAPI, Flask, Plotly, and Matplotlib. Implements Ranked Positional Weight (RPW) and greedy workstation-matching heuristics constrained by Standard Allowed Minutes (SAM), task precedence, and cycle time.",
    challenge:
      "Industrial engineers spent 2-3 hours every morning manually balancing garment sewing lines in spreadsheets, causing workstation bottlenecks and 35-40% baseline line efficiency.",
    architecture:
      "Python backend (FastAPI & Flask) implementing Ranked Positional Weight (RPW) and greedy workstation-matching heuristics under Standard Allowed Minutes (SAM), task precedence graphs, and cycle-time constraints, paired with Plotly/Matplotlib KPI views and Excel export.",
    outcome:
      "Raised physical assembly line efficiency from 35-40% to 55-60%, reduced daily planning from 2-3 hours to minutes, and cut avoidable worker overtime.",
    stack: [
      "Python",
      "FastAPI",
      "Flask",
      "RPW Heuristics",
      "Plotly",
      "Matplotlib",
    ],
  },
  {
    title: "Automated Tech Pack BOM & Demand Pipeline",
    context: "Huqas Apparel Pvt Ltd",
    status: "Production · Private",
    accentVariant: "teal",
    impact: "30-50 page customer PDFs -> 8-table normalized schema",
    description:
      "Automated parser and procurement validation tool using Python, Pandas, openpyxl, Streamlit, and PostgreSQL schema modeling. Extracts Bills of Materials, sizing matrices, and fabric consumption from semi-structured PDFs while auditing legacy workbooks.",
    challenge:
      "Customer Tech Pack PDFs (30-50 pages each) and legacy factory workbooks contained duplicate BOM entries, placeholder values, and unmapped style/size orders that slowed procurement.",
    architecture:
      "Python ingestion and validation pipeline using Pandas, openpyxl, and Streamlit, backed by an 8-table normalized PostgreSQL schema design for automated BOM demand calculation and anomaly auditing.",
    outcome:
      "Established the factory's first formal data governance layer, converting semi-structured customer PDFs into clean relational Excel and SQL procurement tables.",
    stack: [
      "Python",
      "Pandas",
      "Streamlit",
      "openpyxl",
      "PostgreSQL",
      "Data Validation",
    ],
  },
  {
    title: "Enterprise ERPNext & MariaDB ETL Migration",
    context: "Huqas Apparel Pvt Ltd",
    status: "Production · Private",
    accentVariant: "teal",
    impact: "Legacy spreadsheets -> clean 3NF MariaDB production store",
    description:
      "Co-leading ERPNext rollout alongside a senior BI consultant by engineering custom Python ETL, deduplication, validation, and relational seeding scripts that standardize years of fragmented factory spreadsheets into normalized MariaDB tables.",
    challenge:
      "Years of operational factory data lived across disconnected Excel sheets and manual logbooks with inconsistent identifiers and duplicate records.",
    architecture:
      "Custom Python ETL, schema validation, deduplication, and 3NF database seeding scripts co-developed alongside a senior BI consultant for MariaDB-backed ERPNext deployment.",
    outcome:
      "Standardized historical operational records into a clean, relational MariaDB production store supporting plant-wide ERP adoption.",
    stack: [
      "Python ETL",
      "MariaDB",
      "ERPNext",
      "SQL",
      "3NF Schema",
      "Deduplication",
    ],
  },
  {
    title: "Wed-Connect AI Vendor Marketplace",
    context: "GCUF Final Year Capstone · NICF",
    status: "Open Source",
    accentVariant: "orange",
    impact: "Multi-tenant RBAC platform with Gemini-powered matching",
    description:
      "Full-stack wedding vendor marketplace built at the National Incubation Center Faisalabad (NICF) featuring Customer, Vendor, and Admin RBAC dashboards and Gemini API recommendations.",
    challenge:
      "Couples lacked a unified platform to discover and match local wedding vendors by budget, location, and style, while uncleaned vendor seeding broke early recommendation consistency.",
    architecture:
      "Full-stack Next.js, TypeScript, and MongoDB application built at NICF with multi-tenant RBAC dashboards (Customer, Vendor, Admin) and Gemini API SDK matchmaking.",
    outcome:
      "Awarded A- capstone evaluation and proved that reliable AI products depend on fault-tolerant data schemas and ETL pipelines, catalyzing my full focus on Data Engineering.",
    stack: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Gemini API SDK",
      "Tailwind CSS",
      "RBAC",
    ],
    github: "https://github.com/AbdullahTanveer804/FYP-Wed-Connect",
  },
];

export const MARQUEE_DOMAINS: string[] = [
  "Textile Manufacturing",
  "Industrial Engineering",
  "Enterprise ERPNext",
  "ETL & Data Pipelines",
  "Operations Research (RPW)",
  "Relational Modeling (3NF)",
  "PDF & BOM Automation",
  "Nonprofit IT Governance",
  "Banking & Sales BI",
  "Global Remote Analytics",
  "AI Marketplace Systems",
];

export const MARQUEE_TOOLS: string[] = [
  "Python",
  "SQL",
  "MariaDB",
  "PostgreSQL",
  "Supabase",
  "FastAPI",
  "Flask",
  "Pandas",
  "NumPy",
  "Streamlit",
  "openpyxl",
  "Power BI (DAX)",
  "Google Looker Studio",
  "Next.js",
  "TypeScript",
  "Git & GitHub",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    title: "Data & Automation Engineer",
    organization: "Huqas Apparel Pvt Ltd",
    period: "Jul 2026 - Present",
    location: "Faisalabad, Pakistan · On-Site",
    status: "Current",
    summary:
      "Joined 15 Jul 2026 as Trainee; promoted to Full-Time Data & Automation Engineer on 01 Sep 2026 as the company's first and sole technology function.",
    highlights: [
      "Engineered the Assembly Line Balancing Optimization System (FastAPI, Flask, RPW heuristics), raising line efficiency from 35-40% to 55-60% and cutting daily IE planning from 2-3 hours to minutes.",
      "Built an automated Tech Pack BOM extraction and validation pipeline (Python, Pandas, Streamlit, openpyxl) converting 30-50 page customer PDFs into normalized relational tables.",
      "Co-leading enterprise ERPNext deployment on MariaDB with custom Python ETL, data quality auditing, and deduplication scripts.",
    ],
  },
  {
    title: "Technology Adviser (Information Technology)",
    organization: "Afkare Khalq Foundation (AKF)",
    period: "Oct 2026 - Present",
    location: "Faisalabad, Pakistan · Advisory",
    status: "Leadership",
    summary:
      "Formally appointed by executive leadership to guide digital transformation and IT governance.",
    highlights: [
      "Advise leadership on organizational information systems, workflow automation opportunities, and scalable digital tools.",
      "Establish practical data security and privacy practices supporting community development operations.",
    ],
  },
  {
    title: "Data Analysis Intern",
    organization: "Cybex School of IT Professionals (Pvt) Ltd",
    organizationUrl: "https://www.cybex.com.pk/",
    period: "Sep 2025 - Dec 2025",
    location: "Faisalabad, Pakistan · On-Site",
    status: "Completed",
    summary:
      "Official tenure 22 Sep 2025 - 22 Dec 2025 focused on Python EDA and Power BI modeling.",
    highlights: [
      "Built Python (Pandas, NumPy) and Power BI (Star Schema, DAX) reporting pipelines across Bank Customer Churn, Sales Performance, and Traffic Congestion datasets, improving reporting efficiency by 25%.",
      "Conducted EDA and segmentation across 10,000+ customer records, cutting manual stakeholder review time by 40%.",
    ],
  },
  {
    title: "Data Visualization Associate & Team Lead",
    organization: "Saint Louis University / Excelerate",
    organizationUrl: "https://4excelerate.org/",
    period: "Oct 2025 - Nov 2025",
    location: "Remote · Global Team",
    status: "Star Performer",
    summary:
      "Early Remote Internship completed 05 Nov 2025; awarded Star Performer certificate.",
    highlights: [
      "Led a 5-member international cohort to clean, validate, and ingest 40,000+ multi-region records across 10+ countries into Supabase PostgreSQL.",
      "Built automated Google Looker Studio executive dashboards that improved KPI reporting clarity by 67% and reduced manual analysis cycle time by 30%.",
    ],
  },
  {
    title: "Data Visualization Trainee & Team Lead",
    organization: "Saint Louis University / Excelerate",
    organizationUrl: "https://4excelerate.org/",
    period: "Aug 2025 - Sep 2025",
    location: "Remote · Global Team",
    status: "Star Performer",
    summary:
      "Virtual Internship completed 09 Sep 2025; awarded Star Performer certificate.",
    highlights: [
      "Led an 11-member international team performing EDA on 34 ad campaigns, building interactive dashboards, and delivering budget reallocation recommendations.",
    ],
  },
];

export const EDUCATION = {
  degree: "BS in Computer Science",
  institution: "Government College University Faisalabad (GCUF)",
  institutionUrl: "https://gcuf.edu.pk/",
  period: "2021 - 2025",
  details:
    "136 Credit Hours (240 ECTS equivalent) · Core focus in Databases, Data Mining, Algorithms, OS, and Software Engineering · Capstone: Wed-Connect (NICF)",
} as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Associate Data Engineer in SQL",
    issuer: "DataCamp (28 Hours)",
    date: "Feb 2026",
  },
  {
    title: "Certified Agentic & Robotic AI Engineering",
    issuer: "PIAIC / Panaversity (2 Quarters Completed)",
    date: "2024 - 2026",
    verifyUrl: "https://www.piaic.org/",
  },
  {
    title: "Google AI Essentials Specialization",
    issuer: "Google · Coursera (5 Courses)",
    date: "Jan 2026",
    verifyUrl: "https://coursera.org/verify/specialization/MVJ09ZRQYWXF",
  },
  {
    title: "Data Science & Analytics",
    issuer: "HP LIFE · HP Foundation",
    date: "Jan 2026",
  },
  {
    title: "Data Analytics & Technology Job Simulations",
    issuer: "Deloitte · Forage",
    date: "Jul - Aug 2025",
  },
  {
    title: "Foundations: Data, Data, Everywhere",
    issuer: "Google · Coursera",
    date: "Aug 2025",
    verifyUrl: "https://coursera.org/verify/HM4JLYHH1PCM",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Data Engineering & Databases",
    iconName: "database",
    skills: [
      "Python",
      "SQL",
      "ETL / ELT Pipelines",
      "PostgreSQL",
      "MariaDB",
      "Supabase",
      "3NF Schema Design",
      "Data Validation & Deduplication",
    ],
  },
  {
    title: "Automation & Optimization",
    iconName: "cpu",
    skills: [
      "FastAPI",
      "Flask",
      "Streamlit",
      "Pandas",
      "NumPy",
      "openpyxl",
      "RPW & Greedy Heuristics",
      "ERPNext",
    ],
  },
  {
    title: "Analytics & Business Intelligence",
    iconName: "barChart",
    skills: [
      "Power BI",
      "DAX",
      "Star Schema Modeling",
      "Google Looker Studio",
      "Plotly",
      "Matplotlib",
      "Advanced Excel",
      "EDA",
    ],
  },
  {
    title: "Full-Stack & AI Systems",
    iconName: "code",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Gemini API SDK",
      "RESTful APIs",
      "RBAC",
    ],
  },
  {
    title: "Workflow & Engineering Tools",
    iconName: "wrench",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Linux / CLI",
      "Technical Documentation",
      "Stakeholder Reporting",
    ],
  },
];
