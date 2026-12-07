import { ArrowDown, ArrowUpRight, Download, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { achievements, experiences, projects, skillGroups } from '../data/portfolio'
import { ContactCTA } from '../components/ContactCTA'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Home() {
  const featuredProjects = projects.filter((project) => project.featured)
  return (
    <>
      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <Reveal>
              <div className="availability"><span className="availability-dot" /> AI Engineer <span className="availability-divider">/</span> Curious by design</div>
              <p className="hero-kicker">HELLO, I'M SARITA <span>✳</span></p>
              <h1>Building intelligent<br /><span className="gradient-text">systems & ideas.</span></h1>
              <p className="hero-description">I work at the intersection of <strong>Agentic AI, Generative AI and software engineering</strong> — turning complex problems into thoughtful, practical solutions.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#selected-work">Explore my work <ArrowUpRight size={16} /></a>
                <a className="button button-ghost" href="/resume/resume.pdf" target="_blank" rel="noreferrer"><Download size={15} /> View resume</a>
              </div>
              <div className="hero-note"><Sparkles size={14} /> Currently exploring agentic workflows and reliable AI applications</div>
            </Reveal>
          </div>
          <Reveal delay={0.12} className="hero-visual-wrap">
            <div className="hero-visual">
              <div className="visual-grid" />
              <div className="visual-orb orb-a" /><div className="visual-orb orb-b" />
              <div className="portrait-frame"><img src="/images/photo.jpg" alt="Portrait of Sarita" onError={(event) => { event.currentTarget.style.display = 'none' }} /><div className="portrait-fallback">S<span>.</span></div></div>
              <div className="floating-label label-top"><span className="label-dot" /> THINK · BUILD · ITERATE</div>
              <div className="floating-label label-bottom"><span>AI / ML</span><span>ENGINEERING</span></div>
              <div className="visual-caption">A little curiosity<br />goes a long way.</div>
            </div>
            <a href="#intro" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          </Reveal>
        </section>

        <section className="intro-section container" id="intro">
          <Reveal className="intro-label"><span className="eyebrow">01 / A LITTLE ABOUT ME</span><span className="vertical-rule" /></Reveal>
          <Reveal className="intro-copy" delay={0.08}>
            <p className="intro-statement">I enjoy understanding <span>why a problem exists</span> before deciding how technology can solve it.</p>
            <p className="intro-support">From machine learning experiments to LLM-powered workflows, I like connecting the dots between ideas, systems and people. I'm an AI Engineer at Infosys, continuously learning how to build software that is useful, reliable and well thought out.</p>
            <Link className="text-link" to="/about">More about me <ArrowUpRight size={15} /></Link>
          </Reveal>
        </section>

        <section className="work-section section-space container" id="selected-work">
          <Reveal><SectionHeading eyebrow="02 / SELECTED WORK" title="Ideas turned into" description="A selection of projects across agentic AI, machine learning and full-stack development." /><h2 className="section-title-continuation">working solutions<span>.</span></h2></Reveal>
          <div className="project-grid">{featuredProjects.map((project, index) => <Reveal key={project.slug} delay={index * 0.07}><ProjectCard project={project} index={index} /></Reveal>)}</div>
          <div className="section-bottom-link"><Link className="button button-ghost" to="/projects">View all projects <ArrowUpRight size={16} /></Link></div>
        </section>

        <section className="skills-section section-space">
          <div className="container skills-layout">
            <Reveal><SectionHeading eyebrow="03 / MY TOOLKIT" title="Tools are useful." /><h2 className="section-title-continuation">Thinking matters more<span>.</span></h2><p className="section-lead">I bring together programming fundamentals, AI concepts and practical development tools to approach problems from multiple angles.</p><Link to="/about" className="text-link">Explore my approach <ArrowUpRight size={15} /></Link></Reveal>
            <div className="skills-list">{skillGroups.map((group, index) => <Reveal key={group.title} delay={index * 0.05}><div className="skill-row"><span className="skill-number">0{index + 1}</span><div><h3>{group.title}</h3><div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div></div></Reveal>)}</div>
          </div>
        </section>

        <section className="experience-section section-space container">
          <Reveal><SectionHeading eyebrow="04 / WHERE I'VE BEEN" title="Learning by building." description="Experiences that have shaped the way I approach engineering, collaboration and problem-solving." /></Reveal>
          <div className="timeline">{experiences.slice(0, 2).map((experience, index) => <Reveal key={experience.company} delay={index * 0.08}><article className="timeline-item"><div className="timeline-marker"><span /></div><div className="timeline-main"><div className="timeline-meta"><span>{experience.period}</span>{experience.current && <span className="current-pill">CURRENT</span>}</div><h3>{experience.role}</h3><h4>{experience.company}</h4><p>{experience.description}</p><div className="tag-list">{experience.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div></article></Reveal>)}</div>
          <Link to="/experience" className="text-link">View experience <ArrowUpRight size={15} /></Link>
        </section>

        <section className="achievement-section section-space">
          <div className="container">
            <Reveal><SectionHeading eyebrow="05 / MILESTONES" title="Small wins. Big lessons." description="A few milestones from competitions, open source and continuous practice." /></Reveal>
            <div className="achievement-grid">{achievements.map((item, index) => { const Icon = item.icon; return <Reveal key={item.label} delay={index * 0.04}><div className="achievement-card"><Icon size={19} /><strong>{item.value}</strong><span>{item.label}</span><small>{item.detail}</small></div></Reveal> })}</div>
          </div>
        </section>
        <ContactCTA />
      </main>
    </>
  )
}
