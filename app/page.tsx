import "./globals.css";
import Link from "next/link";
import ProjectGallery from "./components/project-gallery";
import SiteNav from "./components/site-nav";

interface Tool {
  title: string;
  description: string;
  icon: string;
}

interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  number: string;
  accent: string;
  category: string;
}

const tools: Tool[] = [
  {
    title: "Frontend Development",
    description: "HTML, CSS, JavaScript, React, Next.js, Tailwind CSS",
    icon: "🎨",
  },
  {
    title: "Backend Development",
    description: "Node.js, Express.js, MongoDB, RESTful APIs",
    icon: "⚙️",
  },
  {
    title: "Web Tools",
    description: "Git, GitHub, VS Code, Vercel",
    icon: "🛠️",
  },
  {
    title: "Other Skills",
    description: "Problem-solving, Web Design, Responsive Design",
    icon: "🚀",
  },
];

const projects: Project[] = [
  {
    title: "Luma",
    description:
      "A gentle everyday planner for organizing tasks, reminders, and shopping lists.",
    tags: ["Next.js", "React", "Productivity"],
    link: "https://luma-pi-two.vercel.app/",
    number: "01",
    accent: "luma",
    category: "Productivity",
  },
  {
    title: "Budget Planner",
    description:
      "A practical finance dashboard for planning monthly budgets and tracking transactions.",
    tags: ["React", "Finance", "Dashboard"],
    link: "https://finance-app-hazel-three.vercel.app/",
    number: "02",
    accent: "budget",
    category: "Finance",
  },
  {
    title: "QuizVerse",
    description:
      "An interactive quiz game with science, history, geography, technology, sports, and movies.",
    tags: ["React", "Quiz Game", "Education"],
    link: "https://quiz-verse-omega.vercel.app/",
    number: "03",
    accent: "quiz",
    category: "Education",
  },
  {
    title: "ATMO",
    description:
      "An advanced weather monitoring application for clear, useful forecasts.",
    tags: ["React", "Weather App", "Monitoring"],
    link: "https://atmo-eight.vercel.app/",
    number: "04",
    accent: "atmo",
    category: "Weather",
  },
];

export default function Homepage() {
  return (
    <main id="main-content" className="site-shell">
      <SiteNav
        links={[
          { label: "About", href: "/about" },
          { label: "Work", href: "/#projects" },
          { label: "Contact", href: "/about#contact" },
        ]}
      />

      <section className="hero section-pad">
        <div className="hero-copy fade-in">
          <div className="eyebrow"><span className="status-dot" /> Available for new ideas</div>
          <h1>
            I build digital
            <span> experiences.</span>
          </h1>
          <p className="hero-lede">
            I&apos;m Oluwademilade David, a young developer from Nigeria creating
            thoughtful, responsive products for the web.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">Explore my work <span>↓</span></a>
            <Link href="/about" className="text-link">Get in touch <span>↗</span></Link>
          </div>
        </div>

        <div className="hero-visual" aria-label="Developer profile illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="code-card">
            <div className="code-card-head">
              <div className="window-dots"><span /><span /><span /></div>
              <span>portfolio.tsx</span>
            </div>
            <div className="code-lines" aria-hidden="true">
              <div><b>01</b><span><i>const</i> developer = {"{"}</span></div>
              <div><b>02</b><span>&nbsp;&nbsp;name: <em>&quot;Oluwademilade&quot;</em>,</span></div>
              <div><b>03</b><span>&nbsp;&nbsp;focus: <em>&quot;Web experiences&quot;</em>,</span></div>
              <div><b>04</b><span>&nbsp;&nbsp;curious: <strong>true</strong></span></div>
              <div><b>05</b><span>{"}"};</span></div>
            </div>
            <div className="profile-chip">
              <div className="profile-avatar">OD</div>
              <div>
                <strong>Oluwademilade D.</strong>
                <span>Frontend Developer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about section-pad">
        <div className="section-heading">
          <p>01 / About</p>
          <h2>What I bring to the table.</h2>
        </div>
        <div className="about-grid">
          <p className="about-lede">
            I turn ideas into polished, accessible interfaces with clean code
            and an eye for the details people notice.
          </p>
          <div className="skills-grid">
            {tools.map((tool) => (
              <article className="skill-item" key={tool.title}>
                <span className="skill-icon">{tool.icon}</span>
                <div>
                  <h3>{tool.title}</h3>
                  <p>{tool.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="projects section-pad">
        <div className="section-heading projects-heading">
          <div>
            <p>02 / Selected work</p>
            <h2>Projects with purpose.</h2>
          </div>
          <a href="https://github.com/Demiade-David" target="_blank" rel="noopener noreferrer" className="text-link">
            GitHub profile <span>↗</span>
          </a>
        </div>
        <ProjectGallery projects={projects} />
      </section>

      <section id="contact" className="contact section-pad">
        <div className="contact-card">
          <div>
            <p>03 / Contact</p>
            <h2>Have an idea?<br /><span>Let&apos;s make it real.</span></h2>
          </div>
          <div className="contact-actions">
            <p>I&apos;m open to collaborations, projects, and conversations about the web.</p>
            <a href="https://wa.me/2349095509872" target="_blank" rel="noopener noreferrer" className="button button-light">
              Start a conversation <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-inner">
          <a href="#" className="brand"><span className="brand-mark">OD</span><span>Oluwademilade</span></a>
          <p>© 2026 Oluwademilade David</p>
          <div className="footer-links">
            <a href="https://github.com/Demiade-David" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://wa.me/2349095509872" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
