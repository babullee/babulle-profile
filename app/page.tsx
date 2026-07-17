"use client";

import { useEffect, useRef, useState } from "react";

const navItems = [
  ["About", "about"],
  ["Robotics", "robotics"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Achievements", "achievements"],
  ["Interests", "interests"],
  ["Résumé", "resume"],
  ["Contact", "contact"],
] as const;

const projects = [
  {
    index: "01",
    type: "Featured case study",
    title: "Competition Robotics",
    summary:
      "Programming, documentation, strategy, and leadership for VEX Team 10004X—from the Taiwan Open to the World Championship.",
    tags: ["C++", "VEXcode", "Strategy", "Documentation"],
    panel: {
      label: "2025–2026 / PUSH BACK",
      title: "World-qualified",
      detail: "Award and season records are documented below.",
    },
    actions: [{ label: "View competition evidence", href: "#achievements", external: false, secondary: false }],
  },
  {
    index: "02",
    type: "Developer tooling",
    title: "Simplified Robotics Coding Template",
    summary:
      "Reworked an existing VEX C++ template to make its structure easier for teammates and less-experienced programmers to understand and use.",
    tags: ["Code organisation", "Team tools", "Clarity"],
    panel: {
      label: "TEAM TOOL / C++",
      title: "Clearer structure",
      detail: "A teammate-focused refactor for easier navigation and use.",
    },
    actions: [],
  },
  {
    index: "03",
    type: "Research case study",
    title: "Mathzlet Research & Development",
    summary:
      "A team case study exploring how a visual, game-based mathematics experience could support children aged 5–6. Babullee led technical development and organisation, built the case-study site and main prototype, and contributed to the research.",
    tags: ["Team research", "Ages 5–6", "Bilingual case study"],
    panel: {
      label: "RESEARCH → PROTOTYPE",
      title: "Observe. Test. Build.",
      detail: "The case study documents early feedback, design responses, and next steps without claiming proven learning gains.",
    },
    actions: [
      {
        label: "View market research",
        href: "https://babullee.github.io/Team-02-Project/",
        external: true,
        secondary: false,
      },
    ],
  },
  {
    index: "04",
    type: "Playable prototype",
    title: "Mathzlet",
    summary:
      "A responsive, bilingual mathematical adventure informed by the team’s research. As main developer, Babullee built an untimed experience that encourages young children and caregivers to notice patterns, combine quantities, and find more than one solution together.",
    tags: ["Main developer", "Mathematics", "Bilingual prototype"],
    panel: {
      label: "PLAY / LEARN TOGETHER",
      title: "Multiple paths forward",
      detail: "Tutorials, missions, hints, parent prompts, and local progress support a calm cooperative experience.",
    },
    actions: [
      {
        label: "Play Mathzlet",
        href: "https://babullee.github.io/Mathzlet-game/",
        external: true,
        secondary: false,
      },
      {
        label: "Read the research",
        href: "https://babullee.github.io/Team-02-Project/",
        external: true,
        secondary: true,
      },
    ],
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    evidence: "Uses C++ in VEXcode as the main programmer for Team 10004X and has reworked a robotics coding template.",
    items: ["C++", "VEXcode", "Debugging", "Code organisation"],
  },
  {
    number: "02",
    title: "Robotics & Engineering",
    evidence: "Applies programming in a competitive VEX environment; detailed robot systems and routines will be documented later.",
    items: ["Competition robotics", "System thinking", "Testing", "Iteration"],
  },
  {
    number: "03",
    title: "Strategy & Leadership",
    evidence: "Contributes match analysis, tactical planning, club leadership, and coaching-style support.",
    items: ["Match strategy", "Tactical analysis", "Leadership", "Team communication"],
  },
  {
    number: "04",
    title: "Documentation",
    evidence: "Records engineering decisions, testing, progress, and competition preparation in the team notebook.",
    items: ["Engineering notebook", "Design rationale", "Testing records", "Technical explanation"],
  },
];

const interests = [
  ["Basketball & football", "Teamwork, competition, and fast decisions."],
  ["Running", "Consistency, endurance, and steady improvement."],
  ["Gaming", "Systems, strategy, and interactive problem-solving."],
  ["Gadgets", "Hands-on curiosity and experimentation."],
  ["Chemistry & mathematics", "Logical thinking applied to real questions."],
];

function Arrow({ down = false }: { down?: boolean }) {
  return <span aria-hidden="true">{down ? "↓" : "↗"}</span>;
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) {
      window.requestAnimationFrame(() => {
        mobileNavRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
      });
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const copyEmail = async () => {
    const email = "babullee6@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const input = document.createElement("textarea");
      input.value = email;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main>
      <a className="skip-link" href="#content">Skip to content</a>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Babullee home">
          <span className="brand-mark" aria-hidden="true">B</span>
          <span>Babullee <b>李仁柏</b></span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span aria-hidden="true">{menuOpen ? "×" : "+"}</span>
        </button>
        <nav
          ref={mobileNavRef}
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
          hidden={!menuOpen}
        >
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<span aria-hidden="true">↘</span></a>
          ))}
        </nav>
      </header>

      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="mechanism" aria-hidden="true">
          <div className="gear gear-one"><i /><i /><i /></div>
          <div className="linkage"><span /><span /><span /></div>
          <div className="gear gear-two"><i /><i /></div>
          <svg viewBox="0 0 600 720" preserveAspectRatio="none">
            <path className="route" d="M40 620 L180 510 L295 555 L390 402 L550 330" />
            <path className="guide" d="M80 130 C220 40 360 100 520 40 M70 680 L560 180" />
            <circle cx="180" cy="510" r="7" /><circle cx="390" cy="402" r="7" /><circle cx="550" cy="330" r="7" />
          </svg>
          <span className="axis-label">10004X</span>
        </div>
        <div className="hero-content" id="content">
          <p className="role-line">Student Roboticist <b>•</b> Programmer <b>•</b> Strategist</p>
          <h1 id="hero-title"><span>Babullee</span><span lang="zh-Hant">李仁柏</span></h1>
          <p className="hero-intro">I’m a student roboticist, programmer, and strategist who enjoys turning ambitious ideas into systems that work under real competitive pressure.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore My Work <Arrow /></a>
            <a className="button secondary" href="#robotics">View Robotics Journey <Arrow down /></a>
          </div>
        </div>
        <a className="achievement-rail" href="#achievements">
          <span className="target-icon" aria-hidden="true"><i /></span>
          <span><b>2025–2026 Taiwan National Champion</b><small>Team 10004X <em>•</em> <strong>Qualified for the World Championship</strong></small></span>
          <Arrow />
        </a>
      </section>

      <section id="about" className="section about-section">
        <SectionHeading eyebrow="01 / About" title="Curiosity with competitive energy." />
        <div className="about-grid reveal">
          <p className="lead">Babullee 李仁柏 is a 15-year-old Grade 10 student who likes understanding how systems work—and then finding a way to make them work better.</p>
          <div className="about-copy">
            <p>Based at Putai International School in Puli, Taiwan, he applies logical thinking to practical challenges across robotics, programming, mathematics, chemistry, and engineering.</p>
            <p>His approach is intuitive, persistent, and intensely involved: learn the system, test it under pressure, document what changed, and keep improving.</p>
          </div>
          <dl className="facts">
            <div><dt>Age / Grade</dt><dd>15 / Grade 10</dd></div>
            <div><dt>School</dt><dd>Putai International School</dd></div>
            <div><dt>Location</dt><dd>Puli, Taiwan</dd></div>
            <div><dt>Focus</dt><dd>Robotics · Mathematics · Chemistry</dd></div>
          </dl>
        </div>
      </section>

      <section id="robotics" className="section robotics-section">
        <SectionHeading eyebrow="02 / Robotics" title="One robot. Four disciplines." />
        <div className="robotics-lead reveal">
          <p>For Team 10004X, Babullee contributes across the complete competition cycle—not only code.</p>
          <span className="technical-label">VEX / TEAM 10004X</span>
        </div>
        <div className="role-grid reveal">
          {[
            ["Programming", "C++ and VEXcode in a competitive robotics environment, with code details to be added after review."],
            ["Documentation", "Engineering process, design decisions, testing records, improvements, and competition preparation."],
            ["Strategy", "Match analysis, tactical decisions, competition planning, and robot-use strategy."],
            ["Leadership", "VEX Robotics Club leadership, team preparation, coordination, and coaching-style support."],
          ].map(([title, text], index) => (
            <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
        <div className="journey reveal">
          <div className="journey-line" aria-hidden="true"><i /><i /><i /></div>
          <article><span>TAIWAN</span><h3>Middle School National Championship</h3><p>2025–2026 VEX Taiwan Open</p><strong>Tournament Champion · World-qualified</strong></article>
          <article><span>WORLD STAGE</span><h3>2026 VEX World Championship</h3><p>VEX V5 Middle School Event</p><strong>Rank 17 · 7 wins / 3 losses</strong></article>
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <SectionHeading eyebrow="03 / Projects" title="Systems built to be used." />
        <div className="project-list">
          {projects.map((project, index) => (
            <article className={`project reveal ${index === 0 ? "featured" : ""}`} key={project.title}>
              <div className="project-meta"><span>{project.index}</span><small>{project.type}</small></div>
              <div className="project-copy">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                {project.actions.length > 0 && (
                  <div className="project-actions">
                    {project.actions.map((action) => (
                      <a
                        className={action.secondary ? "project-action secondary" : "project-action"}
                        href={action.href}
                        key={action.label}
                        {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {action.label} <Arrow />
                        {action.external && <span className="sr-only"> (external site, opens in a new tab)</span>}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <div className="project-panel">
                <small>{project.panel.label}</small>
                <strong>{project.panel.title}</strong>
                <p>{project.panel.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <SectionHeading eyebrow="04 / Skills" title="Evidence, not percentages." />
        <div className="skills-list">
          {skillGroups.map((group) => (
            <article className="skill-group reveal" key={group.title}>
              <span>{group.number}</span><h3>{group.title}</h3><p>{group.evidence}</p>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section id="achievements" className="section achievements-section">
        <SectionHeading eyebrow="05 / Achievements" title="Results with a record." />
        <div className="evidence-grid reveal">
          <article className="evidence-card featured-evidence">
            <div className="evidence-copy">
              <span>01 / AWARDS</span>
              <p className="result-label">Tournament Champion · World-qualified</p>
              <h3>Build quality and competition results</h3>
              <p>Team 10004X’s 2025–2026 record shows Tournament Champions and Robot Skills 3rd Place at the VEX Taiwan Open Middle School National Championship, plus the Build Award at the TAI‑VEX Middle School Tournament.</p>
            </div>
            <figure>
              <a href="robotics-awards-2025-2026.png" target="_blank" rel="noopener noreferrer">
                {/* Shared Vite/Vinext page: intrinsic dimensions and lazy loading keep the static Pages asset predictable. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="robotics-awards-2025-2026.png"
                  width="1416"
                  height="622"
                  loading="lazy"
                  decoding="async"
                  alt="Robot Events awards table for the 2025–2026 Push Back season, showing a Build Award at the TAI-VEX Middle School Tournament and Tournament Champions plus Robot Skills 3rd Place at the VEX Taiwan Open Middle School National Championship; the championship award qualifies for the World Championship."
                />
              </a>
              <figcaption>
                Official awards record for the Push Back season.
                <a href="robotics-awards-2025-2026.png" target="_blank" rel="noopener noreferrer">Open full-resolution awards record</a>
              </figcaption>
            </figure>
          </article>
          <article className="evidence-card">
            <div className="evidence-copy">
              <span>02 / RESULTS</span>
              <p className="result-label">6–0 at TAI‑VEX · 7–3 at Worlds</p>
              <h3>A season measured across five events</h3>
              <p>The visible results include rank 2 with a 6–0 record at TAI‑VEX, rank 3 with a 6–2 record at the Taiwan Middle School National Championship, and rank 17 with a 7–3 record at the 2026 World Championship.</p>
            </div>
            <figure>
              <a href="robotics-results-2025-2026.png" target="_blank" rel="noopener noreferrer">
                {/* Shared Vite/Vinext page: intrinsic dimensions and lazy loading keep the static Pages asset predictable. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="robotics-results-2025-2026.png"
                  width="1417"
                  height="576"
                  loading="lazy"
                  decoding="async"
                  alt="Robot Events rankings table for the 2025–2026 Push Back season, showing five events: World Championship rank 17 with a 7–3 record, Taiwan Middle School National Championship rank 3 with a 6–2 record, a scrimmage rank 15 at 3–3, a Taiwan warm-up event rank 7 at 3–1, and the TAI-VEX Middle School Tournament rank 2 at 6–0."
                />
              </a>
              <figcaption>
                Official event results across the 2025–2026 season.
                <a href="robotics-results-2025-2026.png" target="_blank" rel="noopener noreferrer">Open full-resolution results record</a>
              </figcaption>
            </figure>
          </article>
        </div>
      </section>

      <section id="interests" className="section interests-section">
        <SectionHeading eyebrow="06 / Interests" title="Energy beyond the workshop." />
        <div className="interest-list reveal">
          {interests.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section id="resume" className="section resume-section">
        <div className="resume-card reveal">
          <span className="eyebrow">07 / Résumé</span>
          <h2>A working record of the work.</h2>
          <p>The online portfolio currently contains Babullee’s education, robotics experience, projects, achievements, skills, and interests. A downloadable PDF will be added when the final résumé is supplied.</p>
          <button className="button disabled" type="button" disabled>PDF Coming Soon</button>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <span className="eyebrow reveal">08 / Contact</span>
        <div className="contact-grid reveal">
          <h2>Let’s build something that works.</h2>
          <div><p>I’m interested in robotics, programming, engineering, mathematics, and ambitious technical projects.</p>
            <a className="email-link" href="mailto:babullee6@gmail.com">babullee6@gmail.com <Arrow /></a>
            <button className="copy-button" type="button" onClick={copyEmail} aria-live="polite">{copied ? "Copied" : "Copy email"}</button>
          </div>
        </div>
      </section>

      <footer><a className="brand" href="#home"><span className="brand-mark">B</span><span>Babullee <b>李仁柏</b></span></a><p>Student Roboticist · Programmer · Strategist</p><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
