import "../globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "../components/site-nav";

export const metadata: Metadata = {
  title: "About | Oluwademilade David",
  description: "Learn more about Oluwademilade David and how he approaches web development.",
};

const principles = [
  {
    number: "01",
    title: "Clarity first",
    description: "I make interfaces that feel simple, understandable, and easy to use.",
  },
  {
    number: "02",
    title: "Built with care",
    description: "I pay attention to responsive layouts, accessibility, and the details across every screen.",
  },
  {
    number: "03",
    title: "Always learning",
    description: "I keep exploring new tools and techniques to become a stronger developer with every project.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="site-shell about-page">
      <SiteNav
        links={[
          { label: "About", href: "/about" },
          { label: "Work", href: "/#projects" },
          { label: "Contact", href: "/about#contact" },
        ]}
      />

      <section className="about-hero section-pad">
        <div className="eyebrow"><span className="status-dot" /> About me</div>
        <h1>Curious by nature.<br /><span>Developer by practice.</span></h1>
        <div className="about-intro">
          <p>
            I&apos;m Oluwademilade David, a young software developer from Nigeria
            who enjoys turning ideas into fast, thoughtful, and useful web experiences.
          </p>
          <Link href="/#projects" className="button button-primary">
            View my projects <span>↓</span>
          </Link>
        </div>
      </section>

      <section className="about-story section-pad">
        <div className="section-heading">
          <p>01 / My approach</p>
          <h2>How I work.</h2>
        </div>
        <div className="principles-grid">
          {principles.map((principle) => (
            <article className="principle-card" key={principle.number}>
              <span>{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-toolkit section-pad">
        <div className="section-heading">
          <p>02 / Toolkit</p>
          <h2>Tools I use to build.</h2>
        </div>
        <div className="toolkit-list" aria-label="Technology skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Next.js</span>
          <span>Node.js</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>VS Code</span>
        </div>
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
          <Link href="/" className="brand"><span className="brand-mark">OD</span><span>Oluwademilade</span></Link>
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
