import React, { useEffect, useRef, useState } from "react";
import photo from "./nelson.jpg";

const email = "nelson32709@gmail.com";
const linkedin = "https://www.linkedin.com/in/nelson-murwariya";
const phone = "+91-813 061 9949";
const medium = "https://medium.com/@nelson32709";
const nav = ["About", "Work", "AI", "Experience", "Skills", "Awards", "Education", "Contact"];

const stats = [["11+", "years in software"], ["10+", "direct reports"], ["40+", "cross-functional team"], ["1M+", "articles migrated"]];

const work = [
  ["CMS migration at scale", "Led the move of 1M+ articles across 20+ digital portals, and wrote migration scripts into an API-driven architecture.", "Zero downtime, 60% fewer legacy production incidents"],
  ["Faster editorial workflows", "Optimised CMS code and workflows used to file and publish articles.", "40% better filing efficiency, 20% higher publishing rate"],
  ["Core Web Vitals", "Tuned LCP, CLS and FID on publishing pages.", "35% improvement in page-experience scores"],
  ["AI-assisted tagging", "Built automated article tag generation with Google Gemini.", "Better content discoverability and SEO workflow"],
  ["Account security", "Added Google Authenticator MFA, login profiling and account locking.", "Stronger protection for CMS accounts"],
  ["Search platform evolution", "Led the move from Solr to Elasticsearch for publishing content.", "Better content discovery, search relevance and scalable indexing"],
  ["API-first headless CMS", "Explored and developed a Node.js, API-only CMS modelled on headless publishing.", "Decoupled frontend and reusable content services"],
  ["Reporting with Power BI", "Directed Power BI integration into reporting modules.", "Clearer insight for business teams"],
];

const jobs = [
  ["2022 – Present", "Tech Lead", "Network18 Media & Investments", "Manage 10+ direct reports and coordinate 40+ people across engineering, QA, infrastructure, product and design. Deliver 3–4 concurrent programs a year, interview candidates, mentor engineers and align roadmaps."],
  ["2021 – 2022", "Senior Software Developer", "Engro Technologies", "Backend and web platform development in PHP: enhancements, integrations and production issues."],
  ["2019 – 2021", "Software Developer", "Zee Entertainment Enterprises", "Enhancements and backend integrations for digital properties and CMS platforms."],
  ["2016 – 2019", "Software Developer", "Fourth Pointer Services", "PHP web applications, backend integrations and platform maintenance."],
  ["2015 – 2016", "PHP Web Developer", "Suffescom Solutions", "Database-driven PHP applications and integrations."],
];

const skills = [
  ["Leadership", "People management, hiring, mentoring, performance reviews, roadmaps, Agile/Scrum, stakeholder and vendor management"],
  ["Languages", "PHP, Node.js, Go, Python, JavaScript"],
  ["Architecture", "REST and SOAP APIs, microservices concepts, headless CMS, system design, security, performance"],
  ["Data and search", "MySQL, MariaDB, Redis, Elasticsearch, Solr"],
  ["Platforms", "WordPress, CodeIgniter, Drupal, Magento, WooCommerce"],
  ["Reliability and analytics", "Observability, SLIs/SLOs, error budgets, tracing, Power BI, Google Analytics, Tag Manager"],
];

const ai = [
  ["Gemini tagging in the CMS", "Automated article tag generation to improve content discoverability and SEO workflows."],
  ["Tools I work with", "Google Gemini, Claude, content automation and workflow integration."],
  ["Recent AI training", "Develop Generative AI Applications: Get Started (IBM, 2026) and Advanced Data Analysis with Generative AI (Microsoft, 2025)."],
];

const education = [
  ["Master of Business Administration", "Dr. A.P.J. Abdul Kalam Technical University, Uttar Pradesh", "2020, First Division"],
  ["B.Tech", "Sharda University, Greater Noida", "2010 – 2014, 8.07/10"],
];

const awards = [["Spotlight Award", "Network18, 2026"], ["Trailblazer Award", "Network18, 2025"], ["Digi Champ", "Zee Entertainment, 2021"]];

const roles = ["Engineering Manager", "Platform Engineer", "Backend Developer", "Team Mentor"];
const orbit = ["PHP", "Node", "Go", "Redis", "MySQL", "AI", "API", "WP"];

function Typing() {
  const [[i, n, back], set] = useState([0, 0, false]);
  useEffect(() => {
    const word = roles[i];
    const full = !back && n === word.length, empty = back && n === 0;
    const t = setTimeout(() => set(
      full ? [i, n, true] : empty ? [(i + 1) % roles.length, 0, false] : [i, n + (back ? -1 : 1), back]
    ), full ? 1400 : back ? 40 : 90);
    return () => clearTimeout(t);
  }, [i, n, back]);
  return <p className="typing" aria-label={roles.join(", ")}><span aria-hidden="true">{roles[i].slice(0, n)}</span></p>;
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const grid = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } });
    io.observe(grid.current);
    const rise = new IntersectionObserver(es => es.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add("in"); rise.unobserve(x.target); }
    }));
    document.querySelectorAll(".stats div, .cards article, .job, .tile").forEach(el => rise.observe(el));
    return () => { io.disconnect(); rise.disconnect(); };
  }, []);
  return <>
    <header>
      <div className="wrap bar">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>Nelson Murwariya</a>
        <button className="toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav id="menu" className={open ? "open" : ""}>
          {nav.map(n => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>{n}</a>)}
          <a href={medium} target="_blank" rel="noreferrer">Blog</a>
        </nav>
      </div>
    </header>

    <main id="top">
      <div className="wrap hero">
        <div>
          <h1>Hi, I’m <span className="name">Nelson Murwariya</span></h1>
          <Typing />
          <p className="lead">I’m an engineering leader for platforms that have to stay up. I lead teams at Network18 building and modernising high-traffic publishing platforms, with 11+ years in software and 4+ years leading engineers.</p>
          <div className="actions">
            <a className="btn solid" href={`mailto:${email}`}>Email me</a>
            <a className="btn" href={linkedin} target="_blank" rel="noreferrer">View LinkedIn</a>
            <a className="btn" href={medium} target="_blank" rel="noreferrer">Read my blog</a>
          </div>
        </div>
        <div className="stage">
          <img src={photo} alt="Nelson Murwariya at his desk" width="800" height="800" />
          <ul aria-hidden="true">{orbit.map((t, i) => <li key={t} style={{ "--a": `${i * 45}deg` }}><span>{t}</span></li>)}</ul>
        </div>
      </div>
      <dl className="wrap stats">{stats.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}</dl>

      <section id="about"><div className="wrap split">
        <h2>About</h2>
        <div>
          <p>I’m an engineering manager and backend engineer based in Noida. I started as a PHP developer and now look after architecture, delivery and people together.</p>
          <p>My teams have supported work for News18, Moneycontrol, Firstpost, Forbes India, Zee News, WION and 91mobiles.</p>
        </div>
      </div></section>

      <section id="work" className="tint"><div className="wrap">
        <h2>Selected work</h2>
        <div className="cards">{work.map(([t, d, r]) => <article key={t}><h3>{t}</h3><p>{d}</p><strong>{r}</strong></article>)}</div>
      </div></section>

      <section id="ai"><div className="wrap split">
        <h2>AI</h2>
        <div>{ai.map(([t, d]) => <article className="job" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div></section>

      <section id="experience"><div className="wrap split">
        <h2>Experience</h2>
        <div>{jobs.map(([when, role, co, text]) => <article className="job" key={co}>
          <h3>{role}, {co}</h3><span>{when}</span><p>{text}</p>
        </article>)}</div>
      </div></section>

      <section id="skills" className="tint"><div className="wrap split">
        <h2>Skills</h2>
        <div>
          <div ref={grid} className={seen ? "skills seen" : "skills"}>{skills.map(([k, v]) => <div key={k}>
            <h3>{k}</h3>
            <ul>{v.split(", ").map((x, i) => <li key={x} style={{ animationDelay: `${i * 70}ms` }}>{x}</li>)}</ul>
          </div>)}</div>
        </div>
      </div></section>

      <section id="awards"><div className="wrap split">
        <h2>Awards</h2>
        <div className="tiles">{awards.map(([a, w]) => <article className="tile" key={a}><h3>{a}</h3><p>{w}</p></article>)}</div>
      </div></section>

      <section id="education" className="tint"><div className="wrap split">
        <h2>Education</h2>
        <div className="tiles">{education.map(([d, u, y]) => <article className="tile" key={d}><h3>{d}</h3><p>{u}</p><strong>{y}</strong></article>)}</div>
      </div></section>

      <section id="contact" className="contact"><div className="wrap">
        <h2>Get in touch</h2>
        <p>Happy to talk about engineering leadership and platform modernisation.</p>
        <p><a href={`mailto:${email}`}>{email}</a></p>
        <p><a href="tel:+918130619949">{phone}</a></p>
        <p><a href={medium} target="_blank" rel="noreferrer">medium.com/@nelson32709</a></p>
        <p><a href={linkedin} target="_blank" rel="noreferrer">linkedin.com/in/nelson-murwariya</a></p>
      </div></section>
    </main>
    <footer className="wrap">© {new Date().getFullYear()} Nelson Murwariya, Noida, India</footer>
  </>;
}
