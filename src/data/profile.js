// Everything about me that is not a project. Keep it in step with cv/cv.tex.
export const profile = {
  name: "Víctor Asenjo",
  fullName: "Víctor Asenjo Carvajal",
  title: "Víctor Asenjo | Lead Software Engineer in Barcelona",
  description:
    "Víctor Asenjo is a Lead Software Engineer in Barcelona. He builds AI tools for drug discovery at Insira, teaches at UPC and publishes his own apps.",
  roles: ["Lead Software Engineer at Insira.", "Professor at UPC. Independent app developer."],
  jobTitles: ["Lead Software Engineer", "Associate University Professor"],
  email: "victorasenj@gmail.com",
  cv: "/VictorAsenjoCarvajalCV.pdf",
};

export const links = {
  github: "https://github.com/victor-asenjo",
  linkedin: "https://www.linkedin.com/in/victorasenjo/",
  play: "https://play.google.com/store/apps/dev?id=7628959347884936338",
  hub: "https://elpages.web.app",
  insira: "https://insiraglobal.com/",
  upc: "https://www.upc.edu/",
  course: "https://www.fib.upc.edu/en/studies/bachelors-degrees/bachelor-degree-informatics-engineering/curriculum/syllabus/PES",
};

export const experience = [
  {
    role: "Lead Software Engineer",
    company: "Insira",
    url: links.insira,
    team: "AI Innovation, Life Sciences & Healthcare",
    period: "Mar 2026 to now",
    points: [
      "I lead engineering for AI tools that support drug discovery.",
      "I develop Model Context Protocol (MCP) servers that give LLM agents access to data and tools, with Python and Java services and React interfaces.",
      "I build the AWS and Azure infrastructure as code with Terraform, including secure access between services.",
    ],
    note: "I joined at Clarivate. The team became Insira in October 2026, when Altaris acquired its Life Sciences & Healthcare business.",
  },
  {
    role: "Associate University Professor",
    company: "UPC, Faculty of Informatics",
    url: links.course,
    team: "Project of Software Engineering",
    period: "Sep 2023 to now",
    points: [
      "I have taught more than 60 students to run a real software project, with Agile, Scrum and Kanban.",
      "I have supervised 12 teams through semester-long projects, and all of them delivered on time.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Oracle Health",
    period: "Dec 2023 to Feb 2026",
    points: [
      "I cut report query times from 30 minutes to under two seconds, over more than 10 TB of healthcare data.",
      "I built an AI chatbot that helps write queries in CCL, Cerner's own query language.",
      "I delivered clinical reports for more than 50 hospitals, with teams in Dubai, Spain and the US.",
    ],
  },
  {
    role: "Research Support Staff",
    company: "UPC, DTIM Research Group",
    period: "Jan 2023 to Nov 2023",
    points: ["I built data pipelines for biomedical datasets, which cut integration time by 40 percent, and supported more than 10 PhD researchers."],
  },
  {
    role: "Data Analyst",
    company: "SDG Group",
    period: "Oct 2022 to Jan 2023",
    points: ["I designed data validation for a major banking client, which reduced reporting inconsistencies by 30 percent."],
  },
];

export const background = [
  {
    title: "Education",
    items: [
      { name: "Bachelor's degree in Informatics Engineering", detail: "Major in Software Engineering. UPC, FIB, 2019 to 2023" },
    ],
  },
  {
    title: "Certifications",
    items: [
      { name: "Oracle Certified Professional, Java SE 21 Developer", detail: "Oracle, February 2026" },
      { name: "OCI 2025 Generative AI Professional", detail: "Oracle, January 2026" },
    ],
  },
  {
    title: "Publications",
    items: [
      { name: "Reengineering the architecture of ODIN", detail: "On-demand data integration. UPCommons, 2023", url: "https://upcommons.upc.edu/handle/2117/394198" },
      { name: "Musical geography of Hospitalet de Llobregat", detail: "Winner of the city's 2019 award" },
    ],
  },
  {
    title: "Off the keyboard",
    items: [
      { name: "Basketball referee", detail: "FCBQ, until 2025" },
      { name: "National wheelchair basketball referee", detail: "FEDDF, 2022 to 2025" },
    ],
  },
];
