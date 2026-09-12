import "./globals.css";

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
    link: "https://luma-flax-six.vercel.app/",
  },
  {
    title: "Budget Planner",
    description:
      "A practical finance dashboard for planning monthly budgets and tracking transactions.",
    tags: ["React", "Finance", "Dashboard"],
    link: "https://finance-app-hazel-three.vercel.app/",
  },
  {
    title: "QuizVerse",
    description:
      "An interactive quiz game with science, history, geography, technology, sports, and movies.",
    tags: ["React", "Quiz Game", "Education"],
    link: "https://quiz-verse-omega.vercel.app/",
  },
    {
    title: "ATMO",
    description:
      "ATMO is an advanced weather monitoring application.",
    tags: ["React", "Weather App", "Monitoring"],
    link: "https://atmo-eight.vercel.app/",
  },
];

export default function Homepage() {
  return (
    <main className="w-full">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass-effect border-b">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="text-xl font-bold gradient-text">
              Oluwademilade
            </div>
            <div className="flex gap-6">
              <a
                href="#skills"
                className="text-sm font-medium transition hover:text-cyan-400"
              >
                Skills
              </a>
              <a
                href="#projects"
                className="text-sm font-medium transition hover:text-cyan-400"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="text-sm font-medium transition hover:text-cyan-400"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Left Content */}
            <div className="fade-in space-y-8">
              <div className="space-y-4">
                <span className="inline-flex items-center rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  ✨ Portfolio
                </span>

                <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl text-balance">
                  Oluwademilade
                  <span className="gradient-text block">David</span>
                </h1>

                <p className="max-w-xl text-lg leading-relaxed text-slate-300">
                  Young software developer passionate about web development,
                  problem-solving, and building innovative technology solutions.
                  I create responsive, modern web applications using cutting-edge
                  technologies.
                </p>

                <p className="max-w-lg text-base text-slate-400">
                  📍 Based in Nigeria, Currently 13 | 🎓 Always Learning | 💻 Web Developer
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="#contact"
                  className="btn-primary"
                >
                  Contact Me
                </a>
                <a href="#projects" className="btn-secondary">
                  View Projects
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-8">
                <div>
                  <div className="text-2xl font-bold text-cyan-400">5+</div>
                  <p className="text-sm text-slate-400">Projects</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-cyan-400">15+</div>
                  <p className="text-sm text-slate-400">Skills</p>
                </div>
                <div>
                  <div className="text-2xl font-bold text-cyan-400">100%</div>
                  <p className="text-sm text-slate-400">Passion</p>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="float-animation space-y-4">
              <div
                className="card flex items-center justify-center py-20"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(34, 211, 238, 0.2), rgba(96, 165, 250, 0.2))",
                }}
              >
                <div className="text-center">
                  <div className="mb-4 text-8xl">💻</div>
                  <p className="text-slate-400">Web Developer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 space-y-4 text-center">
            <span className="inline-flex items-center rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cyan-300">
              Expertise
            </span>
            <h2 className="text-4xl font-black text-white sm:text-5xl">
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="mx-auto max-w-2xl text-slate-400">
              A comprehensive set of technologies and tools I work with to build
              modern web applications
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((tool, idx) => (
              <div
                key={idx}
                className="card slide-in-up group"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="mb-4 text-5xl">{tool.icon}</div>
                <h3 className="mb-2 text-lg font-bold text-white group-hover:text-cyan-400">
                  {tool.title}
                </h3>
                <p className="text-sm text-slate-400">{tool.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 space-y-4 text-center">
            <span className="inline-flex items-center rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cyan-300">
              Portfolio
            </span>
            <h2 className="text-4xl font-black text-white sm:text-5xl">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="mx-auto max-w-2xl text-slate-400">
              Showcasing some of my recent work and what I have built
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="card slide-in-up group flex flex-col justify-between gap-6"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div>
                  <h3 className="mb-3 text-xl font-bold text-white transition group-hover:text-cyan-400">
                    {project.title}
                  </h3>
                  <p className="mb-4 text-slate-400 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-100"
                  >
                    Visit project <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="relative px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="card space-y-6 text-center">
            <h2 className="text-3xl font-black text-white sm:text-4xl">
              Let&apos;s work together
            </h2>
            <p className="text-slate-400">
              I&apos;m always interested in new projects and opportunities.
              Feel free to reach out if you want to collaborate!
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <a
                href="https://wa.me/2349038483660"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                WhatsApp Me
              </a>
              <a
                href="https://github.com/Demiade-David"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                GitHub Profile
              </a>
              <a
                href="https://wa.me/2349095509872"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Alternate Whatsapp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="space-y-4">
              <div className="text-lg font-bold gradient-text">
                Oluwademilade
              </div>
              <p className="text-sm text-slate-400">
                Building amazing web experiences with passion and creativity.
              </p>
            </div>

            {/* Navigation */}
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Navigation</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a href="#skills" className="hover:text-cyan-400">
                    Skills
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-cyan-400">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-cyan-400">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Social</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <a
                    href="https://github.com/Demiade-David"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyan-400"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/2349038483660"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyan-400"
                  >
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Get in Touch</h4>
              <p className="text-sm text-slate-400">
                Let&apos;s build something amazing together.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-800 pt-8 mt-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-slate-400">
                © 2024 Oluwademilade David. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-slate-400">
                <a href="#" className="hover:text-cyan-400">
                  Privacy
                </a>
                <a href="#" className="hover:text-cyan-400">
                  Terms
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
