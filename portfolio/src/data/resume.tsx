import { Icons } from "@/components/icons";
import { HomeIcon, BriefcaseBusiness, ChartNoAxesCombined, GraduationCap } from "lucide-react";
import { Python } from "@/components/ui/svgs/python";

export const DATA = {
  name: "Fatima Zahra",
  initials: "FZ",
  url: "https://fatima-zahra-portfolio-xi.vercel.app",
  location: "Philadelphia, PA",
  description: "Business & data analytics | SQL, Power BI, Excel and Microsoft Power Platform",
  summary: "I'm a Business & Economics student at Drexel University, with an Accounting minor and three PECO/Exelon co-op rotations. I build practical analytics and automation solutions that make complex information clear and repetitive work simpler. I'm drawn to business and data analyst roles where I can combine quantitative thinking, technology, and stakeholder collaboration.",
  avatarUrl: "/fatima-zahra.webp",
  skills: [
    { name: "SQL" }, { name: "Python", icon: Python }, { name: "Power BI" }, { name: "DAX" },
    { name: "Power Query" }, { name: "Advanced Excel" }, { name: "Power Automate" },
    { name: "Power Apps" }, { name: "SharePoint" }, { name: "Tableau" }, { name: "Stata" }
  ],
  navbar: [
    { href: "#home", icon: HomeIcon, label: "Home" },
    { href: "#projects", icon: ChartNoAxesCombined, label: "Projects" },
    { href: "#experience", icon: BriefcaseBusiness, label: "Experience" },
    { href: "#education", icon: GraduationCap, label: "Education" }
  ],
  contact: {
    email: "fatima.zahra@drexel.edu",
    social: {
      GitHub: { name: "GitHub", url: "https://github.com/fatimazahraa-21", icon: Icons.github, navbar: true },
      LinkedIn: { name: "LinkedIn", url: "https://www.linkedin.com/in/fatima--zahra/", icon: Icons.linkedin, navbar: true },
      Email: { name: "Email", url: "mailto:fatima.zahra@drexel.edu", icon: Icons.email, navbar: false }
    },
  },
  work: [
    {
      id: "lcs", company: "PECO · Exelon", title: "Associate Accounts Manager Co-op", division: "Large Customer Services", start: "Sep 2026", end: "Present", logo: "P", tone: "sky", description: "Support large commercial and industrial customer relationships, contract management, cross-functional coordination, and operational improvement initiatives.", bullets: ["Coordinate with internal departments on large commercial and industrial customer requests, service needs, and contract administration.", "Developed Excel and Power Automate gas relocation contract tracking, including deadline monitoring, payment reminders and follow-ups.", "Automated rate change contract processing, notifications and status reporting.", "Leading a digital gas application intake solution using Power Pages and Dataverse.", "Designed a centralized streetlighting repair request tracker supporting four counties."]
    },
    {
      id: "pmo", company: "PECO · Exelon", title: "Business Analyst Co-op", division: "Project Management Office", start: "Sep 2025", end: "Mar 2026", logo: "P", tone: "sky", description: "Designed analytics and automated workflows for project management, engagement, and knowledge sharing.", bullets: ["Queried and joined database tables with SQL, cleaning and reshaping data for PMO reporting and Power BI.", "Developed Power BI reports using 100+ meeting records across 5+ initiatives, contributing to a 40% increase in meeting participation.", "Optimized 15+ Contractor of Choice report imports using Excel macros and Power Apps, saving 30–40 minutes daily.", "Centralized 50+ meeting and survey records using SharePoint and Power Automate, improving reporting efficiency by 70%.", "Launched a SharePoint CAPM/PMP resource hub with 20+ resources for 50+ users."]
    },
    {
      id: "electric", company: "PECO · Exelon", title: "Business Analyst Co-op", division: "Electric Operations · Work Management", start: "Sep 2024", end: "Mar 2025", logo: "P", tone: "sky", description: "Translated project, financial, and operational data into more reliable reporting and forecasting.", bullets: ["Automated Excel KPI reporting with Power Automate file delivery, reducing processing time by 80%.", "Supported contract payment authorizations and requisitions for 10+ vendors.", "Generated 50+ work order reports and streamlined project closeouts using Hyperion Financials and Asset Suite 8.", "Built Power BI variance and forecast analysis dashboards supporting 10+ initiatives, improving forecast accuracy by 35%."]
    },
    {
      id: "ra", company: "Drexel University", title: "Accounting Research Assistant", division: "LeBow College of Business", start: "Jan 2024", end: "Jul 2024", logo: "D", tone: "blue", description: "Improved quantitative reporting and enabled self-service analytics.", bullets: ["Built predictive Excel budget models using regression and scenario forecasting, improving variance reporting accuracy by 25%.", "Automated analytical procedures with Python, reducing processing time by more than 50%.", "Trained 50+ students and staff on Excel automation and data visualization."]
    },
    {
      id: "ta", company: "Drexel University", title: "Accounting Teaching Assistant", division: "Department of Accounting", start: "Apr 2024", end: "Jun 2024", logo: "D", tone: "blue", description: "Supported learning through curriculum development, tutoring, grading and individual feedback.", bullets: ["Created 10+ learning materials for 30+ students.", "Tutored 20+ students and evaluated 80+ assignments and quizzes weekly."]
    }
  ],
  education: [
    { school: "Drexel University", href: "https://www.drexel.edu/", degree: "B.S. Business & Economics · Accounting minor", logoUrl: "", start: "2023", end: "Expected Jun 2027" }
  ],
  projects: [
    {
      title: "Credit Card Complaint Intelligence", href: "/case-study/index.html",
      dates: "Independent analytics case study · 2026", active: true,
      description: "Transformed 97,317 raw CFPB complaint records into 91,722 analysis-ready records with SQL; created three Power BI report pages, performed statistical tests, and evaluated a proposed digital experience improvement through Excel financial modeling and sensitivity analysis.",
      technologies: ["SQLite / SQL", "Excel", "Power Query", "Power BI", "DAX"],
      links: [
        { type: "Case study", href: "/case-study/index.html", icon: <Icons.globe className="size-3" /> },
        { type: "Source", href: "https://github.com/fatimazahraa-21/credit-card-complaint-intelligence", icon: <Icons.github className="size-3" /> },
      ],
      image: "/case-study/assets/overview.png", video: ""
    }
  ],
  hackathons: [
    { title: "Johnson & Johnson University Case Competition", dates: "Apr 2025", location: "First place · Five-member team", description: "Evaluated three oncology startups in a five-member team, using financial modeling, scenario analysis and risk assessments to recommend an acquisition.", image: "", links: [] },
    { title: "Drexel Camp Business", dates: "Summer 2025 and 2026", location: "Camp Counselor", description: "Mentored high-school participants through business fundamentals and pitch development; the team won the 2025 final pitch competition.", image: "", links: [] },
    { title: "Delta Sigma Pi", dates: "Member", location: "Professional business fraternity", description: "Participate in professional development, collaboration and networking.", image: "", links: [] }
  ],
} as const;
