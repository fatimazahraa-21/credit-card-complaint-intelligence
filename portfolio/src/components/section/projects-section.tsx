import BlurFade from "@/components/magicui/blur-fade";
import { PortfolioPhoto } from "@/components/portfolio-photo";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import { Workflow, Database } from "lucide-react";

export default function ProjectsSection() {
  const project = DATA.projects[0];
  return (
    <section id="projects" className="content-section">
      <div className="section-heading"><div><h2>Selected projects</h2></div></div>
      <BlurFade delay={.08}>
        <article className="featured-project glow-card">
          <div className="project-preview">
            {/* An original screenshot from Fatima's public project, not demo portfolio imagery. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.image} alt="Original Power BI complaint overview dashboard with category distribution, monthly volume and complaint KPIs" />
            <div className="preview-caption">Power BI report · actual project output</div>
          </div>
          <div className="project-info">
            <p className="section-kicker">Independent analytics case study</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-metrics"><div><strong>91,722</strong><span>Complaints analyzed</span></div><div><strong>33.67%</strong><span>Largest issue share</span></div></div><p className="project-evidence">11 SQL outputs · 3 Power BI pages · 25 sensitivity scenarios · 36.10% modeled three-year ROI</p>
            <div className="skill-chips">{project.technologies.map(t=><span key={t}>{t}</span>)}</div>
            <div className="actions">
              <a className="button primary-button" href={project.href}>Explore case study</a>
              <a className="button secondary-button" href={project.links[1].href} target="_blank" rel="noopener noreferrer"><Icons.github className="button-icon"/> GitHub</a>
            </div>
          </div>
        </article>
      </BlurFade>
      <div className="supporting-grid">
        <BlurFade delay={.1}><article className="supporting-card glow-card"><PortfolioPhoto className="project-photo" photo={{src:"/photos/electric-operations-poster.jpg",alt:"Fatima presenting Performance Analysis and Automation in Business Operations at PECO Co-op Day",caption:"PECO Co-op Day · Electric Operations",width:600,height:800,position:"center 44%"}}/><div className="project-type">PECO · Electric Operations</div><h3>KPI &amp; variance reporting</h3><p>Automated Excel-based KPI processes and used Power BI to analyze forecast data from WPT across 10+ projects.</p><div className="mini-impact"><span><strong>80%</strong> less KPI processing time</span><span><strong>35%</strong> forecast accuracy improvement</span></div><div className="skill-chips"><span>Power BI</span><span>Excel</span><span>Power Automate</span></div></article></BlurFade>
        <BlurFade delay={.16}><article className="supporting-card glow-card"><PortfolioPhoto className="project-photo" photo={{src:"/photos/pmo-poster.jpg",alt:"Fatima presenting her PMO meeting automation and analytics project at Co-op Day",caption:"PECO Co-op Day · PMO meeting analytics",width:600,height:800,position:"center 41%"}}/><div className="project-type">PECO · Project Management Office</div><h3>Meeting &amp; survey intelligence</h3><p>Consolidated 100+ meeting records across 5+ initiatives and designed an interactive Power BI dashboard with DAX, dynamic filters, KPIs and PDU tracking.</p><div className="mini-impact"><span><strong>40%</strong> increase in participation</span><span><strong>70%</strong> reporting efficiency improvement</span></div><div className="skill-chips"><span>Power BI</span><span>SharePoint</span><span>Power Automate</span></div></article></BlurFade>
        <BlurFade delay={.22}><article className="supporting-card glow-card"><div className="project-icon sky"><Workflow size={24}/></div><div className="project-type">PECO · Project Management Office</div><h3>Contractor of Choice workflow</h3><p>Consolidated daily contractor reports into a repeatable Excel and Power Apps workflow, replacing manual file processing.</p><div className="mini-impact"><span><strong>15+</strong> reports optimized</span><span><strong>30–40 min</strong> saved per day</span></div><div className="skill-chips"><span>VBA / Macros</span><span>Excel</span><span>Power Apps</span></div></article></BlurFade>
        <BlurFade delay={.28}><article className="supporting-card glow-card"><div className="project-icon sky"><Database size={24}/></div><div className="project-type">Drexel · Accounting research</div><h3>Predictive budget modeling</h3><p>Used Excel regression and scenario forecasting, alongside Python automation, to improve the accuracy of variance analysis.</p><div className="mini-impact"><span><strong>25%</strong> accuracy improvement</span><span><strong>50+</strong> students and staff trained</span></div><div className="skill-chips"><span>Excel</span><span>Python</span><span>Regression</span></div></article></BlurFade>
      </div>
      <p className="project-note">The PECO examples describe completed work and résumé metrics; internal files and confidential data are not published.</p>
    </section>
  )
}
