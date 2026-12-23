import BlurFade from "@/components/magicui/blur-fade";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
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
        <a className="header-cta" href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer"><Icons.linkedin className="button-icon"/> LinkedIn</a>
      </header>
      <main className="shell">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true"><FlickeringGrid className="h-full w-full" squareSize={2} gridGap={7} color="rgb(133, 101, 183)" maxOpacity={0.13} flickerChance={0.018} /></div>
          <div className="hero-inner">
            <BlurFade className="hero-copy" delay={.04}>
              <p className="hero-label">Business &amp; data analytics</p>
              <h1>Hi, I&apos;m <span>Fatima Zahra.</span></h1>
              <p className="hero-headline">I turn raw data into clear, actionable insights.</p>
              <p className="hero-text">Business &amp; Economics at Drexel University, currently on my third PECO/Exelon co-op. I combine analytical thinking, SQL, Power BI and automation to solve real business problems.</p>
              <div className="hero-details"><span><MapPin size={15}/> Philadelphia, PA</span><span><GraduationCap size={17}/> Graduating June 2027</span></div>
              <div className="actions hero-actions">
                <a className="button primary-button" href="#projects">Explore my work</a>
                <a className="button secondary-button" href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer"><Icons.linkedin className="button-icon"/> LinkedIn</a>
                <a className="button icon-only" href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Icons.github className="button-icon"/></a>
              </div>
            </BlurFade>
            <BlurFade className="hero-card" delay={.14}>
              <div className="hero-card-content">
                <div className="identity-top"><div className="identity-monogram" aria-hidden="true">FZ<span>.</span></div><div><strong>Fatima Zahra</strong><span>Analyst · Problem solver</span></div></div>
                <div className="hero-card-line"/>
                <div className="identity-data">
                  <div><strong>3</strong><span>PECO co-op rotations</span></div>
                  <div><strong>3.66</strong><span>GPA · Pennoni Honors</span></div>
                  <div><strong>91K+</strong><span>Data records analyzed</span></div>
                </div>
                <div className="identity-footer"><span className="available-dot"/> Seeking full-time analyst roles for 2027</div>
              </div>
            </BlurFade>
          </div>
        </section>
        <section className="about-strip" id="about"><p className="section-kicker">About me</p><p>{DATA.summary}</p></section>
        <ProjectsSection />
        <section id="experience" className="content-section experience">
          <div className="section-heading"><div><p className="section-kicker">Career journey</p><h2>Experience &amp; impact.</h2></div><p>Expand any role to see the work, tools and measurable results.</p></div>
          <BlurFade delay={.05}><WorkSection/></BlurFade>
        </section>
        <section id="skills" className="content-section">
          <div className="section-heading"><div><p className="section-kicker">Technical toolkit</p><h2>How I work.</h2></div><p>From acquiring and transforming data to building dashboards and automating workflows.</p></div>
          <div className="skills-grid">{skills.map((s,i)=><BlurFade key={s.title} delay={.06*i}><article className="skills-card glow-card"><span className="skill-card-icon"><s.icon size={21}/></span><h3>{s.title}</h3><div className="skill-chips">{s.items.map(item=><span key={item}>{item}</span>)}</div></article></BlurFade>)}</div>
        </section>
        <section id="education" className="content-section">
          <div className="section-heading"><div><p className="section-kicker">Education & leadership</p><h2>Learning beyond the classroom.</h2></div><p>Academic excellence, leadership, and collaboration.</p></div>
          <div className="education-card glow-card"><span className="company-mark blue">D</span><div className="education-copy"><h3>Drexel University</h3><p>LeBow College of Business · Pennoni Honors College</p><p className="education-degree">B.S. Business &amp; Economics · Accounting minor</p><div className="skill-chips"><span>3.66 GPA</span><span>Dean&apos;s List</span><span>A.J. Drexel Scholarship</span><span>Solms Endowed Scholarship</span></div></div><span className="work-date">Expected Jun 2027</span></div>
          <div className="leadership-grid">
            <article className="leadership-card glow-card"><Trophy size={21}/><h3>Johnson &amp; Johnson Case Competition</h3><p>First-place team · April 2025</p><small>Led a team of five in a strategic acquisition recommendation, using NPV, IRR, and financial evaluation.</small></article>
            <article className="leadership-card glow-card"><UsersRound size={21}/><h3>Delta Sigma Pi</h3><p>President</p><small>Professional business fraternity leadership supporting student development and collaboration.</small></article>
            <article className="leadership-card glow-card"><HeartHandshake size={21}/><h3>Student Ambassador &amp; Peer Mentor</h3><p>Drexel University</p><small>Guide prospective students and families, lead campus tours, and mentor peers navigating co-op experiences.</small></article>
            <article className="leadership-card glow-card"><BookOpen size={21}/><h3>Camp Business Counselor</h3><p>Summer 2025 &amp; 2026</p><small>Mentored high-school business students; guided the 2025 team to victory in the final pitch competition.</small></article>
          </div>
        </section>
        <ContactSection/>
        <footer className="site-footer"><div><strong>Fatima Zahra</strong><span>Business &amp; Data Analytics · Philadelphia, PA</span></div><div className="footer-links"><a href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://github.com/magicuidesign/portfolio" target="_blank" rel="noopener noreferrer">Template credit</a></div></footer>
      </main>
    </>
  );
}
