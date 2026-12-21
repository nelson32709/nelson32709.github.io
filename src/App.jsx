import React, { useEffect, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X,
  Code2, Users, Layers3, Rocket, BrainCircuit, Database, Cloud, Workflow,
  ExternalLink, Download, ChevronRight, Sparkles, BriefcaseBusiness, Target
} from "lucide-react";

const profile = {
  name: "Nelson Murwariya",
  role: "Engineering Leader · Platform & Backend Engineering",
  location: "Noida, India",
  email: "nelson32709@gmail.com",
  phone: "+91-813 061 9949",
  linkedin: "https://www.linkedin.com/in/nelson-murwariya",
  github: "https://github.com/",
};

const nav = ["Home", "About", "Experience", "Projects", "Skills", "Contact"];

const experience = [
  {
    company: "Network18",
    role: "Technical Lead",
    period: "Current",
    description: "Leading engineering delivery for high-traffic digital publishing platforms, aligning architecture, people and product outcomes.",
    points: [
      "Lead and mentor a multi-disciplinary engineering team, with 10+ direct reports and broader cross-functional coordination.",
      "Drive platform modernization, reliability, performance and delivery across large-scale media properties.",
      "Partner with product, editorial, QA, DevOps and business stakeholders to translate priorities into executable roadmaps."
    ]
  },
  {
    company: "Zee Entertainment",
    role: "Previous Experience",
    period: "Earlier",
    description: "Contributed to enterprise media and digital platform engineering in a high-volume content environment.",
    points: [
      "Built and maintained web platforms and content workflows.",
      "Worked across backend development, integrations and production support."
    ]
  },
  {
    company: "Earlier Career",
    role: "Software Engineering",
    period: "Earlier",
    description: "Progressed through hands-on software engineering roles spanning web development and delivery.",
    points: [
      "Experience includes PHP, WordPress, Node.js, Go, APIs, databases and enterprise integrations.",
      "Built a foundation in practical engineering, troubleshooting and stakeholder collaboration."
    ]
  }
];

const projects = [
  {
    number: "01",
    tag: "PLATFORM MODERNIZATION",
    title: "Enterprise CMS Modernization",
    description: "Modernized large-scale publishing platforms supporting more than one million articles, with a focus on stability, performance and editorial productivity.",
    impact: ["1M+ articles", "Zero-downtime migration", "60% fewer legacy bug incidents"],
    stack: ["PHP", "WordPress", "Elasticsearch", "Solr", "MySQL"]
  },
  {
    number: "02",
    tag: "SEARCH & DISCOVERY",
    title: "Search Platform Evolution",
    description: "Led the evolution from Solr to Elasticsearch to improve content discovery, search relevance and the platform's ability to scale with publishing needs.",
    impact: ["Solr → Elasticsearch", "Improved discovery", "Scalable indexing"],
    stack: ["Elasticsearch", "APIs", "PHP", "Analytics"]
  },
  {
    number: "03",
    tag: "AI-ASSISTED WORKFLOWS",
    title: "AI-Powered Editorial Enablement",
    description: "Introduced Gemini-assisted content tagging and field generation to reduce repetitive editorial work and improve metadata consistency.",
    impact: ["Automated metadata assistance", "Editorial workflow support", "Human-in-the-loop"],
    stack: ["Gemini", "APIs", "WordPress", "JavaScript"]
  },
  {
    number: "04",
    tag: "HEADLESS ARCHITECTURE",
    title: "API-First Headless CMS",
    description: "Explored and developed a Node.js-based API-only CMS approach inspired by modern headless publishing architecture.",
    impact: ["API-first design", "Decoupled frontend", "Reusable content services"],
    stack: ["Node.js", "REST APIs", "MySQL", "JavaScript"]
  },
  {
    number: "05",
    tag: "OBSERVABILITY & ANALYTICS",
    title: "Digital Experience Measurement",
    description: "Worked across performance and analytics instrumentation to make digital experience quality more measurable and actionable.",
    impact: ["Core Web Vitals focus", "GA / GTM / GSC", "Power BI reporting"],
    stack: ["Power BI", "GA", "GTM", "WebTrends", "GSC"]
  },
  {
    number: "06",
    tag: "SECURITY & ACCESS",
    title: "Authentication & Access Controls",
    description: "Implemented stronger login profiling and account lock controls, including Google Authenticator-based verification workflows.",
    impact: ["Stronger access controls", "Login profiling", "2FA workflow"],
    stack: ["PHP", "Google Authenticator", "APIs"]
  }
];

const skillGroups = [
  { title: "Backend & APIs", icon: Code2, skills: ["PHP", "Node.js", "Go", "REST APIs", "Microservices", "WordPress"] },
  { title: "Data & Search", icon: Database, skills: ["MySQL", "Redis", "Elasticsearch", "Solr", "Data Modeling"] },
  { title: "Cloud & Delivery", icon: Cloud, skills: ["Cloud Technologies", "CI/CD", "DevOps Collaboration", "Production Delivery"] },
  { title: "Leadership", icon: Users, skills: ["People Management", "Hiring", "Mentoring", "Roadmaps", "Stakeholder Management"] },
  { title: "Architecture", icon: Layers3, skills: ["System Design", "Headless CMS", "Scalability", "Performance", "Security"] },
  { title: "Analytics & AI", icon: BrainCircuit, skills: ["Gemini Integration", "Power BI", "GA", "GTM", "Core Web Vitals"] }
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading reveal">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [year] = useState(new Date().getFullYear());

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActive(entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1));
          entry.target.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
        }
      });
    }, { threshold: 0.22 });
    document.querySelectorAll("section[id]").forEach(section => observer.observe(section));
    document.querySelectorAll(".reveal").forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * .9) el.classList.add("visible");
    });
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">N</span><span>NELSON<span className="brand-dot">.</span></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {nav.map(item => <a key={item} className={active === item ? "nav-link active" : "nav-link"} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-cta" href={`mailto:${profile.email}`}>Let's talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> ENGINEERING LEADERSHIP · PLATFORM ENGINEERING</div>
          <h1>Building technology.<br /><span className="gradient-text">Growing people.</span><br />Delivering impact.</h1>
          <p className="hero-intro">I'm <strong>Nelson Murwariya</strong> — an engineering leader with 11+ years in software development, building scalable digital platforms and leading teams from strategy through delivery.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href="#contact">Get in touch <ChevronRight size={17} /></a>
          </div>
          <div className="hero-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
            <span><MapPin size={16} /> {profile.location}</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Abstract technology illustration">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
          <div className="visual-core"><span className="core-glow" /><Code2 size={58} strokeWidth={1.2} /></div>
          <div className="float-card card-top"><span className="float-icon purple"><Users size={17} /></span><div><b>People first</b><small>Leadership & growth</small></div></div>
          <div className="float-card card-bottom"><span className="float-icon cyan"><Workflow size={17} /></span><div><b>Systems thinker</b><small>Scale · Reliability · Impact</small></div></div>
          <div className="tech-chip chip-one">PHP</div><div className="tech-chip chip-two">Go</div><div className="tech-chip chip-three">Node.js</div>
          <div className="visual-caption">ENGINEERING <span>×</span> LEADERSHIP</div>
        </div>
        <a className="scroll-cue" href="#about"><span className="scroll-line" /> SCROLL TO EXPLORE <ArrowDown size={13} /></a>
      </section>

      <section className="metrics section-wrap" aria-label="Career highlights">
        <div className="metric reveal"><strong>11<span>+</span></strong><small>Years in technology</small></div>
        <div className="metric reveal"><strong>4<span>+</span></strong><small>Years leading teams</small></div>
        <div className="metric reveal"><strong>40<span>+</span></strong><small>Team scale & collaboration</small></div>
        <div className="metric reveal"><strong>1M<span>+</span></strong><small>Articles on migrated platforms</small></div>
      </section>

      <section className="section-wrap section-block" id="about">
        <SectionHeading eyebrow="01 / ABOUT ME" title="Engineering with a wider lens." text="I connect technical depth with people leadership and business outcomes." />
        <div className="about-grid">
          <div className="about-main reveal">
            <p className="large-copy">Great engineering is more than shipping code. It's about <span className="gradient-text">building resilient systems, enabling teams</span> and making complex technology work reliably at scale.</p>
            <p>Across media and technology environments, I've worked on content platforms, backend systems, search, integrations and performance. My journey has evolved from hands-on PHP and WordPress engineering into broader technical leadership across PHP, Node.js and Go ecosystems.</p>
            <p>I enjoy turning ambiguous problems into clear plans — balancing architecture, delivery, operational quality and the growth of the people doing the work.</p>
          </div>
          <div className="leadership-card reveal">
            <div className="card-icon"><Target size={22} /></div>
            <h3>How I lead</h3>
            <div className="principle"><span>01</span><div><b>Clarity over complexity</b><small>Make goals, ownership and trade-offs visible.</small></div></div>
            <div className="principle"><span>02</span><div><b>People enable performance</b><small>Coach, empower and create room to grow.</small></div></div>
            <div className="principle"><span>03</span><div><b>Quality is a team habit</b><small>Build reliability and learning into delivery.</small></div></div>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block" id="experience">
        <SectionHeading eyebrow="02 / EXPERIENCE" title="The journey so far." text="A career built across engineering execution, platform ownership and team leadership." />
        <div className="timeline">
          {experience.map((item, i) => <article className="timeline-item reveal" key={item.company}>
            <div className="timeline-marker"><span>{String(i + 1).padStart(2, "0")}</span></div>
            <div className="timeline-content">
              <div className="timeline-top"><div><h3>{item.company}</h3><h4>{item.role}</h4></div><span className="period">{item.period}</span></div>
              <p>{item.description}</p>
              <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>)}
        </div>
        <p className="note reveal">Experience descriptions are intentionally concise. Add exact employment dates, titles and earlier company names before publishing if you want a fully verified career timeline.</p>
      </section>

      <section className="section-wrap section-block" id="projects">
        <SectionHeading eyebrow="03 / SELECTED WORK" title="Turning complex challenges into outcomes." text="A selection of platform, search, AI and digital experience initiatives." />
        <div className="project-grid">
          {projects.map(project => <article className="project-card reveal" key={project.number}>
            <div className="project-top"><span className="project-number">{project.number}</span><span className="project-tag">{project.tag}</span><ArrowUpRight size={18} /></div>
            <h3>{project.title}</h3><p>{project.description}</p>
            <div className="impact-list">{project.impact.map(item => <span key={item}><Sparkles size={12} />{item}</span>)}</div>
            <div className="stack-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
          </article>)}
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <SectionHeading eyebrow="04 / CAPABILITIES" title="A broad engineering toolkit." text="Technical foundations combined with the operating skills needed to lead delivery." />
        <div className="skills-grid">
          {skillGroups.map(group => <article className="skill-card reveal" key={group.title}>
            <div className="skill-title"><span><group.icon size={19} /></span><h3>{group.title}</h3></div>
            <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </article>)}
        </div>
      </section>

      <section className="section-wrap callout-section">
        <div className="callout reveal">
          <div className="callout-orb" /><span className="eyebrow">WHAT'S NEXT</span>
          <h2>Let's build what's<br /><span className="gradient-text">next, together.</span></h2>
          <p>I'm interested in meaningful engineering leadership challenges — scaling teams, modernizing platforms and delivering products that matter.</p>
          <a className="button button-primary" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="section-wrap section-block contact-section" id="contact">
        <SectionHeading eyebrow="05 / CONTACT" title="Have a challenge in mind?" text="I'd be glad to connect about engineering leadership, platform modernization or technology delivery." />
        <div className="contact-grid">
          <a className="contact-card reveal" href={`mailto:${profile.email}`}><span className="contact-icon"><Mail /></span><small>EMAIL</small><b>{profile.email}</b><ArrowUpRight className="contact-arrow" /></a>
          <a className="contact-card reveal" href={profile.linkedin} target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin /></span><small>LINKEDIN</small><b>Connect professionally</b><ArrowUpRight className="contact-arrow" /></a>
          <div className="contact-card reveal"><span className="contact-icon"><MapPin /></span><small>LOCATION</small><b>{profile.location}</b><span className="contact-arrow"><BriefcaseBusiness /></span></div>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap">
      <a className="brand" href="#home"><span className="brand-mark">N</span><span>NELSON<span className="brand-dot">.</span></span></a>
      <span>Designed to communicate engineering leadership.</span>
      <span>© {year} Nelson Murwariya</span>
    </footer>
  </div>;
}

export default App;