import { ArrowUpRight, Mail } from 'lucide-react'
import { Reveal } from './Reveal'

export function ContactCTA() {
  return (
    <section className="contact-wrap container" id="contact">
      <Reveal>
        <div className="contact-panel">
          <div className="contact-glow" />
          <span className="eyebrow">HAVE A GOOD PROBLEM TO SOLVE?</span>
          <h2>Let's make something<br /><em>meaningful.</em></h2>
          <p>I'm always interested in thoughtful conversations, interesting engineering challenges and opportunities to learn.</p>
          <a className="button button-primary" href="mailto:pansaritawar@gmail.com"><Mail size={16} /> Get in touch <ArrowUpRight size={16} /></a>
        </div>
      </Reveal>
    </section>
  )
}
