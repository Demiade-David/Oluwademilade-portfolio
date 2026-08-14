import "./globals.css";

const tools = [
  {
    title: "Frontend Development",
    description: "HTML, CSS, JavaScript, React, Next.js",
  },
  {
    title: "Backend Development",
    description: "Node.js, Express.js, MongoDB",
  },
  {
    title: "Other Tools",
    description: "Git, GitHub, Docker, AWS",
  },
];

export default function Homepage() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40 ring-1 ring-white/10 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Portfolio
              </span>

              <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                Oluwademilade David
              </h1>

              <p className="mt-4 max-w-xl text-lg text-slate-300">
                I am a 13 year old software engineer and web developer who
                specializes in building modern, responsive web applications.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/2349038483660"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Contact Me
                </a>
                <a
                  href="https://tzaddyconsulting.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-600 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  Visit My Project
                </a>
              </div>
            </div>

            <div className="grid w-full max-w-md gap-4">
              <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Focus
                </p>
                <p className="mt-3 text-2xl font-bold text-white">
                  Frontend & Full-Stack
                </p>
              </div>

              <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Experience
                </p>
                <p className="mt-3 text-2xl font-bold text-white">
                  Modern Web Apps
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-slate-800 bg-white p-6 text-slate-800 shadow-lg sm:p-8">
          <p className="text-lg font-medium">Welcome to my website!</p>
          <p className="mt-2 text-slate-600">
            Here you will find information about my work, projects, and more.
          </p>
        </section>

        <section className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg sm:p-8">
          <h2 className="text-2xl font-bold text-white">My Developer Toolkit</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {tools.map((tool) => (
              <article
                key={tool.title}
                className="rounded-2xl border border-slate-700 bg-slate-950 p-5"
              >
                <h3 className="text-xl font-semibold text-white">
                  {tool.title}
                </h3>
                <p className="mt-2 text-slate-300">{tool.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-slate-800 bg-white p-6 text-slate-800 shadow-lg sm:p-8">
          <h3 className="text-2xl font-bold">Projects I Have Made</h3>
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-slate-700">
              A project I have worked on is a very informative and interactive
              website that I made for a consulting company called Tzaddy
              Consulting. The features of the website include a multipage layout
              and a responsive design that works well on both desktop and mobile
              devices.
            </p>
            <a
              href="https://tzaddyconsulting.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Visit Website
            </a>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg sm:p-8">
          <h3 className="text-2xl font-bold text-white">Contact Me</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                WhatsApp
              </p>
              <p className="mt-2 text-white">+234 903 848 3660</p>
              <a
                href="https://wa.me/2349038483660"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex text-cyan-300 hover:text-cyan-200"
              >
                Start Chat
              </a>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                Alternative WhatsApp
              </p>
              <p className="mt-2 text-white">+234 909 550 9872</p>
              <a
                href="https://wa.me/2349095509872"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex text-cyan-300 hover:text-cyan-200"
              >
                Start Chat
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
