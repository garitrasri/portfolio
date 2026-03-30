export const personal = {
  name: "Aritra Ghosh",
  title: "Stibo MDM Developer",
  email: "aritraghosh360@gmail.com",
  phone: "7044284613",
  location: "Kolkata, India",
  linkedin: "https://linkedin.com/in/aritraghosh360",
  summary:
    "Results-driven Stibo Developer with hands-on experience in data management, application support, and technical development. Strong background in handling complex incidents, developing business rules and workflows, and leading support teams to deliver high-quality solutions.",
};

export const skills = [
  { name: "Stibo MDM", level: 90 },
  { name: "Stibo PIM", level: 85 },
  { name: "Stibo CMDM", level: 82 },
  { name: "Stibo VMDM", level: 88 },
  { name: "Jenkins / CI-CD", level: 78 },
  { name: "JIRA", level: 85 },
  { name: "Postman / Swagger", level: 80 },
  { name: "Python", level: 72 },
  { name: "GitHub", level: 82 },
  { name: "LIt Framework", level: 70 },
];

export const experience = [
  {
    role: "Associate",
    company: "Mastech Infrotellis",
    period: "Sep 2024 – Present",
    location: "Chennai",
    highlights: [
      "Handled and resolved 500+ technical incidents ensuring minimal downtime",
      "Served as Support Team Lead, overseeing ticket prioritization and SLA compliance",
      "Designed business rules, event processors, matching rules, and workflows",
      "Contributed to CI/CD pipeline development using Jenkins",
      "Worked with IIEP/OIEP, web UI, attributes, attribute groups, and gateway integrations",
    ],
  },
  {
    role: "Software Developer",
    company: "ThoughtSpark",
    period: "Aug 2023 – Aug 2024",
    location: "Hyderabad",
    highlights: [
      "Worked on Syndigo (Riversand MDM) using 8x implementation",
      "Completed 3 apps with full UI and backend implementations",
      "Implemented data models, business rules, and workflows for clients",
      "Conducted unit, sanity, and regression testing",
    ],
  },
  {
    role: "Program Analyst",
    company: "Cognizant Technology Solutions",
    period: "Aug 2021 – Aug 2023",
    location: "Kolkata",
    highlights: [
      "Designed data models and business rules for PIM projects",
      "Implemented match & link and survivorship rules for CMDM",
      "Automated workflows using event processors for seamless data movement",
      "Managed end-to-end deployment across DEV, QA, and PROD environments",
    ],
  },
  {
    role: "Program Analyst Trainee",
    company: "Cognizant Technology Solutions",
    period: "Apr 2021 – Jul 2021",
    location: "Kolkata",
    highlights: [
      "Completed Stibo MDM training and certification",
      "Received internship completion recognition",
    ],
  },
];

export const projects = [
  {
    slug: "adusa-delhaize-vmdm",
    name: "Adusa Delhaize VMDM",
    period: "Sep 2024 – Present",
    description: "Led end-to-end support operations managing 500+ production incidents. Developed and customised Stibo modules including business rules, event processors, matching rules, and user actions. Coordinated between support and development teams to resolve technical issues and implement sustainable fixes. Contributed to CI/CD pipeline optimization using Jenkins.",
    tags: ["Stibo VMDM", "Jenkins", "IIEP/OIEP", "Gateway Integration", "JIRA"],
    highlight: true,
  },
  {
    slug: "tiaa-enterprise-data",
    name: "TIAA Enterprise Data – OCDO",
    period: "Jul 2021 – Jun 2022",
    description: "Managed and maintained client databases. Implemented the data model and match and merge strategies. Learned and applied Customer Master Data Management processes and deployed developments to the production environment. Completed the project without any escalation.",
    tags: ["Stibo CMDM", "Match & Merge", "Data Modelling"],
    highlight: false,
  },
  {
    slug: "oup-s4-hana",
    name: "OUP S4 Hana – Explore Phase 0",
    period: "Jun 2022 – Present",
    description: "Managed the entire Customer Master Data Management side of the project. Created the data model and business rules according to client requirements. Managed and described requirements to the QA team and delivered successfully on time.",
    tags: ["Stibo CMDM", "Business Rules", "QA Management"],
    highlight: false,
  },
  {
    slug: "sentiment-analysis",
    name: "Sentiment Analysis on Twitter Data",
    period: "2020 – 2021",
    description: "Final year academic project performing sentiment classification on Twitter data using natural language processing techniques in Python.",
    tags: ["Python", "NLP", "Machine Learning"],
    highlight: false,
  },
];
