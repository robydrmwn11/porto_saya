import { PROJECTS } from "../data/projects";

const STACK_PILLS = [
  "TIA Portal",
  "S7-1200/1500",
  "WinCC HMI",
  "MATLAB/Simulink",
  "ANFIS",
  "Embedded C",
  "AutoCAD",
  "Figma",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8faff] text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* Subtle grid background */}
      <div
        className="pointer-events-none fixed inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(37,99,235,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <a href="#" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm text-white">
              MR
            </span>
            <span>Roby.eng</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#projects" className="hover:text-blue-600 transition">
              Proyek
            </a>
            <a href="#capabilities" className="hover:text-blue-600 transition">
              Keahlian
            </a>
            <a href="#experience" className="hover:text-blue-600 transition">
              Aktivitas
            </a>
            <a href="#contact" className="hover:text-blue-600 transition">
              Kontak
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-700 transition"
          >
            Resume / Kontak ↗
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl space-y-24 px-6 py-14 md:py-20">
        {/* Hero Section */}
        <section className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
              <span>Industrial Electrical Engineering · PENS Surabaya</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Muhammad Roby Darmawan,{" "}
              <span className="text-blue-600">Automation & Power Systems</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600">
              Mahasiswa Teknik Elektro Industri yang merancang sistem dari kendali PLC/HMI dan
              konverter elektronika daya hingga perangkat embedded serta pemantauan berbasis IoT.
            </p>

            <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-700">
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                ● PLC & HMI
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                ● Power Electronics
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                ● Embedded & IoT
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#contact"
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 transition"
              >
                Mulai Diskusi →
              </a>
              <a
                href="#projects"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-400 hover:text-blue-600 transition"
              >
                Lihat Karya
              </a>
            </div>

            <p className="text-xs text-slate-500">
              Terbuka untuk magang/Kerja Praktik, kolaborasi riset, dan proyek otomasi industri.
            </p>
          </div>

          {/* Right Profile Card + Floating Pills */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-sm rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
                <img
                  src="/Foto_Jahim.png"
                  alt="Muhammad Roby Darmawan"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              {/* Floating stack chips */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {STACK_PILLS.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-8">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Selected Works
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Proyek & Sistem Unggulan
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Arsitektur kendali, simulasi daya, dan prototipe perangkat.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">
                      {project.code}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {project.year}
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                      {project.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-blue-600 transition">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600">
                    {project.summary}
                  </p>

                  <ul className="space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Keahlian & Perangkat Kerja
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-bold text-slate-900">Otomasi & Kontrol Industri</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Siemens TIA Portal, S7-1200/S7-1500, WinCC HMI, Omron CX-Programmer, Factory I/O,
                serta diagram kelistrikan di AutoCAD.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-bold text-slate-900">Elektronika Daya & Pemodelan</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Konverter DC-DC (Buck, Boost, SEPIC), pengendali Fuzzy Logic & ANFIS, simulasi
                MATLAB/Simulink serta PSIM.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-bold text-slate-900">Embedded, IoT & Komunikasi</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Embedded C, komunikasi LoRa, pelatihan robotika dasar, serta penyusunan desain UI/aset
                di Figma dan Canva.
              </p>
            </div>
          </div>
        </section>

        {/* Experience & Community */}
        <section id="experience" className="rounded-3xl border border-slate-200 bg-white p-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Pengalaman & Organisasi
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 text-sm">
            <div className="space-y-1">
              <p className="font-semibold text-slate-900">
                Robotics Trainer & Tutor · PT Robot Education
              </p>
              <p className="text-slate-600">
                Mengajar robotika dan bimbingan privat siswa SD di Surabaya, Gresik, dan Sidoarjo.
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-slate-900">
                RISTEK HIMA ELIN · IEEE SB PENS · Asrama SDM IPTEK
              </p>
              <p className="text-slate-600">
                Pelatihan PCB & PLC, benchmarking Study Banding, serta administrasi asrama.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Footer */}
        <footer
          id="contact"
          className="flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-8 text-sm text-slate-600 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-semibold text-slate-900">Muhammad Roby Darmawan</p>
            <p>Surabaya, Jawa Timur · Industrial Electrical Engineering</p>
          </div>
          <div className="flex gap-4 font-medium">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-blue-600">
              GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-blue-600">
              LinkedIn
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}