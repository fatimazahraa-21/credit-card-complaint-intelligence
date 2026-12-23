"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown } from "lucide-react";

export default function WorkSection() {
  return (
    <Accordion type="multiple" defaultValue={["pmo"]} className="work-list">
      {DATA.work.map((work) => (
        <AccordionItem key={work.id} value={work.id} className="work-item glow-card">
          <AccordionTrigger className="work-trigger [&>svg]:hidden" aria-label={work.title + " at " + work.company + ", " + work.division}>
            <span className={"company-mark " + work.tone} aria-hidden="true">{work.logo}</span>
            <span className="work-identity">
              <strong>{work.title}</strong>
              <span>{work.company} <span className="inline-separator">·</span> {work.division}</span>
              <small>{work.description}</small>
            </span>
            <span className="work-date">{work.start} – {work.end}</span>
            <ChevronDown className="work-chevron" size={19} aria-hidden />
          </AccordionTrigger>
          <AccordionContent className="work-content">
            <ul>{work.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
