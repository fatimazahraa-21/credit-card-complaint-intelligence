import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
export default function ContactSection() {
  return (
    <section id="contact" className="contact-panel">
      <div className="contact-copy">
        <h2>Get in touch</h2>
        <p>I'm looking forward to business analyst, data analyst and digital transformation opportunities after graduation in June 2027.</p>
        <div className="actions">
          <a className="button primary-button" href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer"><Icons.linkedin className="button-icon"/> Connect on LinkedIn</a>
          <a className="button secondary-button" href={"mailto:" + DATA.contact.email}><Icons.email className="button-icon"/> Send an email</a>
        </div>
      </div>
    </section>
  )
}
