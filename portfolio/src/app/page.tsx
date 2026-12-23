import BlurFade from "@/components/magicui/blur-fade";
import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { PortfolioPhoto } from "@/components/portfolio-photo";
import { MapPin, GraduationCap, ChartNoAxesCombined, Database, Workflow, Calculator, Trophy, UsersRound, HeartHandshake, BookOpen } from "lucide-react";

const skills = [
  { title:"Data analysis", icon: Database, items: ["SQL", "Python", "Stata", "Statistical testing", "Regression", "Data transformation"] },
  { title:"Business intelligence", icon: ChartNoAxesCombined, items: ["Power BI", "DAX", "Power Query", "Tableau", "Data modeling", "KPI dashboards"] },
  { title:"Automation", icon: Workflow, items: ["Power Automate", "Power Apps", "SharePoint", "Excel VBA", "Workflow design", "Data integration"] },
  { title:"Finance & advanced Excel", icon: Calculator, items: ["XLOOKUP", "INDEX/MATCH", "SUMIFS", "PivotTables", "Hyperion Financials", "Asset Suite 8", "Scenario analysis"] }
];

export default function Page() {
  return (
    <>
      <header id="home" className="site-header shell">
        <a className="brand" href="#home" aria-label="Fatima Zahra, home"><span className="brand-mark">FZ</span><span>Fatima Zahra</span></a>
        <nav className="desktop-nav" aria-label="Site sections">
          <a href="#projects">Work</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#education">Education</a>
        </nav>
        <div className="header-actions"><a className="header-cta" href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer"><Icons.linkedin className="button-icon"/> LinkedIn</a><ModeToggle className="header-theme"/></div>
      </header>
      <main className="shell">
        <section className="hero">
          <div className="hero-inner">
            <BlurFade className="hero-copy" delay={.04}>
              <p className="hero-label">Drexel University · PECO / Exelon</p>
              <h1>Hi, I&apos;m Fatima Zahra.</h1>
              <p className="hero-headline">Business &amp; Data Analytics</p>
              <p className="hero-text">I study Business &amp; Economics at Drexel University and am currently completing my third co-op at PECO. My interests lie in data analysis, business intelligence, and making everyday processes more efficient.</p>
              <div className="hero-details"><span><MapPin size={15}/> Philadelphia, PA</span><span><GraduationCap size={17}/> Graduating June 2027</span></div>
              <div className="actions hero-actions">
                <a className="button primary-button" href="#projects">Explore my work</a>
                <a className="button secondary-button" href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer"><Icons.linkedin className="button-icon"/> LinkedIn</a>
                <a className="button icon-only" href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Icons.github className="button-icon"/></a>
              </div>
            </BlurFade>
            <BlurFade className="hero-portrait" delay={.06}>
              <div className="portrait-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={DATA.avatarUrl} alt="Fatima Zahra outdoors at sunset" width={960} height={1280} fetchPriority="high" />
              </div>
            </BlurFade>
          </div>
          <div className="hero-metrics">
            <div><strong>3</strong><span>PECO co-op rotations</span></div>
            <div><strong>3.74</strong><span>GPA · Pennoni Honors</span></div>
            <div><strong>91K+</strong><span>Complaint records analyzed</span></div>
          </div>
        </section>
        <section className="about-strip" id="about"><h2 className="about-label">About me</h2><p>{DATA.summary}</p></section>
        <ProjectsSection />
        <section id="experience" className="content-section experience">
          <div className="section-heading"><div><h2>Experience</h2></div></div>
          <BlurFade delay={.05}><WorkSection/></BlurFade>
        </section>
        <section id="skills" className="content-section">
          <div className="section-heading"><div><h2>Technical skills</h2></div></div>
          <div className="skills-grid">{skills.map((s,i)=><BlurFade key={s.title} delay={.06*i}><article className="skills-card glow-card"><span className="skill-card-icon"><s.icon size={21}/></span><h3>{s.title}</h3><div className="skill-chips">{s.items.map(item=><span key={item}>{item}</span>)}</div></article></BlurFade>)}</div>
        </section>
        <section id="education" className="content-section">
          <div className="section-heading"><div><h2>Education &amp; activities</h2></div></div>
          <div className="education-card glow-card"><span className="company-mark blue">D</span><div className="education-copy"><h3>Drexel University</h3><p>LeBow College of Business · Pennoni Honors College</p><p className="education-degree">B.S. Business &amp; Economics · Accounting minor</p><div className="skill-chips"><span>3.74 GPA</span><span>Dean&apos;s List</span><span>A.J. Drexel Scholarship</span><span>Solms Endowed Scholarship</span></div></div><span className="work-date">Expected Jun 2027</span></div>
          <div className="leadership-grid">
            <article className="leadership-card glow-card activity-feature">
              <div className="activity-gallery">
                <PortfolioPhoto photo={{src:"/photos/johnson-johnson-team.jpg",alt:"Fatima with her Johnson & Johnson case competition team and event participants",caption:"Johnson & Johnson case competition · 2025",width:1280,height:960,position:"center 60%"}}/>
                <PortfolioPhoto photo={{src:"/photos/johnson-johnson-finalists.jpg",alt:"The five-member winning competition team",caption:"Winning team",width:600,height:800,position:"center 75%"}}/>
              </div>
              <div className="activity-heading"><Trophy size={20}/><h3>Johnson &amp; Johnson Case Competition</h3></div>
              <p>First place · April 2025</p>
              <small>Collaborated in a five-person team to evaluate three breast cancer-focused startups from J&amp;J’s ZLABS incubator. Used financial modeling, scenario analysis and risk assessment to recommend an acquisition for solid tumor oncology, then presented findings to J&amp;J executives.</small>
              <a className="activity-link" href="https://www.linkedin.com/feed/update/urn:li:activity:7327796217084588034/" target="_blank" rel="noopener noreferrer">View announcement <span aria-hidden="true">↗</span></a>
            </article>
            <article className="leadership-card glow-card activity-feature">
              <div className="activity-gallery">
                <PortfolioPhoto photo={{src:"/photos/camp-business-2026.jpg",alt:"Fatima and the Camp Business counselors with the 2026 participants on a Drexel rooftop",caption:"Camp Business · Summer 2026",width:1280,height:960,position:"center 65%"}}/>
                <PortfolioPhoto photo={{src:"/photos/camp-business-2025.jpg",alt:"Fatima with the first-place Camp Business pitch team at the awards ceremony",caption:"2025 pitch winners",width:600,height:800,position:"center 60%"}}/>
              </div>
              <div className="activity-heading"><BookOpen size={20}/><h3>Camp Business Counselor</h3></div>
              <p>Summer 2025 &amp; 2026 · LeBow College of Business</p>
              <small>Reselected for a second consecutive summer. Mentored 120+ high school students in finance, entrepreneurship and business strategy, facilitating workshops and team-building activities. Coached a student team to first place in the 2025 final business pitch competition.</small>
            </article>
            <article className="leadership-card glow-card activity-feature">
              <PortfolioPhoto className="ambassador-photo" photo={{src:"/photos/student-ambassadors.jpg",alt:"Drexel student ambassador team gathered at a university event",caption:"Drexel Student Ambassadors",width:815,height:623,position:"center 60%"}}/>
              <div className="activity-heading"><HeartHandshake size={20}/><h3>Student Ambassador &amp; Peer Mentor</h3></div>
              <p>Drexel University · 2023 – Present</p>
              <small>Represent Drexel through campus tours, student events and workshops. As a Steinbright Peer Mentor since September 2025, guide students in career exploration, recruitment preparation, goal-setting and navigating co-op experiences.</small>
            </article>
            <div className="activity-memberships">
              <article className="leadership-card glow-card"><div className="activity-heading"><UsersRound size={20}/><h3>Delta Sigma Pi</h3></div><p>Member · May 2024 – Present</p><small>Initiated into the Omega Chi Chapter’s Iota class in Spring 2024. Participate in professional development, collaboration and networking.</small></article>
              <article className="leadership-card glow-card"><div className="activity-heading"><ChartNoAxesCombined size={20}/><h3>Drexel Economics Society</h3></div><p>General Board · Events Committee · Oct 2024 – Present</p><small>Contribute to planning events that engage the Drexel economics community.</small></article>
            </div>
          </div>
        </section>
        <ContactSection/>
        <footer className="site-footer"><div><strong>Fatima Zahra</strong><span>Business &amp; Data Analytics · Philadelphia, PA</span></div><div className="footer-links"><a href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://github.com/magicuidesign/portfolio" target="_blank" rel="noopener noreferrer">Template credit</a></div></footer>
      </main>
    </>
  );
}
