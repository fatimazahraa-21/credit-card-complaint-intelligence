import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
export default function ContactSection() {
  return (
    <section id="contact" className="contact-panel">
      <div className="contact-grid" aria-hidden="true"><FlickeringGrid className="h-full w-full" squareSize={2} gridGap={6} color="rgb(128, 72, 154)" maxOpacity={0.11} flickerChance={0.02} /></div>
      <div className="contact-copy">
        <p className="section-kicker">Get in touch</p>
        <h2>Let's turn data<br/>into better decisions.</h2>
        <p>I'm looking forward to business analyst, data analyst and digital transformation opportunities after graduation in June 2027.</p>
        <div className="actions">
          <a className="button primary-button" href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer"><Icons.linkedin className="button-icon"/> Connect on LinkedIn</a>
          <a className="button secondary-button" href={"mailto:" + DATA.contact.email}><Icons.email className="button-icon"/> Send an email</a>
        </div>
      </div>
    </section>
  )
}
