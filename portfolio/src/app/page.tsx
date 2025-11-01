"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";

import HeroCanvas from "@/components/HeroCanvas";

const projects = [
  {
    title: "Nebula UI System",
    description:
      "A multi-brand design system for responsive 3D interfaces with realtime design tokens and atomic components.",
    tags: ["Design Systems", "React", "Storybook"],
    link: "#",
  },
  {
    title: "Aurora Commerce",
    description:
      "Immersive e-commerce experience with WebGL product configurators, AR previews, and headless CMS orchestration.",
    tags: ["Next.js", "Three.js", "Contentful"],
    link: "#",
  },
  {
    title: "Pulse Analytics",
    description:
      "Motion-driven data storytelling platform rendering live telemetry in spatial interfaces for enterprise teams.",
    tags: ["D3", "Framer Motion", "Realtime"],
    link: "#",
  },
];

const experiences = [
  {
    company: "Aurora Labs",
    role: "Lead Creative Technologist",
    period: "2021 — Present",
    impact: [
      "Architected 3D design pipeline powering 14 product launches and a 36% uplift in engagement.",
      "Mentored a cross-functional team of designers and engineers championing rapid prototyping culture.",
    ],
  },
  {
    company: "Nebula Interactive",
    role: "Senior Frontend Engineer",
    period: "2018 — 2021",
    impact: [
      "Rebuilt flagship platform with a composable Next.js stack, reducing time-to-ship by 45%.",
      "Co-created a motion language system aligning brand storytelling across surfaces.",
    ],
  },
];

const services = [
  "Immersive product design",
  "3D interaction prototyping",
  "Design systems engineering",
  "Realtime data visualization",
  "Creative direction",
  "Narrative prototyping",
];

const skills = [
  "Three.js",
  "React & Next.js",
  "WebGL shaders",
  "Framer Motion",
  "Figma to production",
  "Creative coding",
];

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 pb-24 pt-12 sm:px-10 lg:py-20">
      <header className="flex w-full items-center justify-between rounded-full border border-white/5 bg-white/[0.03] px-5 py-4 backdrop-blur">
        <div className="flex items-center gap-3 text-sm uppercase tracking-[0.45em] text-slate-300">
          <Sparkles className="h-4 w-4 text-violet-300" />
          Nova Carter
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-300">
          <span className="hidden text-slate-400 sm:block">
            Crafting immersive futures
          </span>
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Available for select collaborations
        </div>
      </header>

      <section className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="flex flex-col gap-9">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-200 backdrop-blur">
            <div className="h-1.5 w-1.5 animate-ping rounded-full bg-violet-300" />
            Creative Technologist
          </div>
          <h1 className="text-4xl font-medium leading-tight text-slate-100 sm:text-5xl lg:text-6xl">
            Designing poetic product stories with <span className="text-transparent bg-gradient-to-r from-violet-300 via-sky-300 to-emerald-200 bg-clip-text">immersive 3D</span> interfaces.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            I help ambitious teams translate speculative concepts into launch-ready experiences. From shader-driven visuals to robust design systems, I bring strategy, motion, and engineering together to ship work that feels alive.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-violet-500/90 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-violet-500/30 transition hover:bg-violet-400"
            >
              View recent work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link
              href="mailto:hello@novacarter.com"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/40 hover:text-white"
            >
              Let’s build together
              <Mail className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.4em] text-slate-400">
            {services.map((service) => (
              <span
                key={service}
                className="rounded-full border border-white/10 px-5 py-2 text-[0.65rem] text-slate-300/90 backdrop-blur"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
        <div className="relative">
          <HeroCanvas />
          <div className="pointer-events-none absolute left-6 top-6 hidden max-w-xs rounded-2xl border border-white/10 bg-white/10 p-4 text-xs text-slate-200 backdrop-blur lg:block">
            <p className="font-semibold uppercase tracking-[0.4em] text-slate-300/70">
              Current Exploration
            </p>
            <p className="mt-2 leading-relaxed text-slate-300">
              Procedural light sculpture exploring tangible interfaces for
              spatial creativity tools.
            </p>
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="relative rounded-[2.25rem] border border-white/10 bg-white/[0.04] p-8 pb-12 backdrop-blur-md sm:p-10 lg:p-14"
      >
        <div className="absolute left-20 top-[-40px] hidden h-24 w-24 rounded-full bg-violet-500/30 blur-[50px] sm:block" />
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-violet-200/80">
              Signature Projects
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-100 sm:text-4xl">
              Selected Work
            </h2>
          </div>
          <Link
            href="https://dribbble.com"
            className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
          >
            Explore archives
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.link}
              className="group relative flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-br from-white/8 via-white/5 to-transparent p-6 transition hover:border-white/25 hover:shadow-[0_40px_120px_-70px_rgba(129,140,248,0.6)]"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[0.65rem] uppercase tracking-[0.35em] text-violet-100/80">
                  Case Study
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1 text-[0.65rem] text-slate-200/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <ArrowUpRight className="h-4 w-4 text-violet-200 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-10 rounded-[2rem] border border-white/10 bg-white/[0.02] p-8 backdrop-blur sm:grid-cols-[1.1fr_1fr] sm:p-12">
        <div className="flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.4em] text-violet-200/80">
            Collaborations
          </p>
          <h2 className="text-3xl font-semibold text-white">
            Experience that bridges art, technology, and strategy.
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            I thrive in teams tackling ambiguous challenges with brave ideas.
            From speculative R&D to shipping production-ready platforms, my work
            blends craft, experimentation, and reliable execution.
          </p>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-200/90"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          {experiences.map((experience) => (
            <div
              key={experience.company}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-violet-200/80">
                    {experience.company}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-white">
                    {experience.role}
                  </h3>
                </div>
                <span className="text-xs text-slate-400">
                  {experience.period}
                </span>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {experience.impact.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet-400" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-violet-600/20 via-indigo-600/25 to-sky-500/20 px-8 py-12 backdrop-blur sm:px-12 lg:px-16">
        <div className="absolute inset-y-0 right-0 w-1/3 bg-[radial-gradient(circle_at_center,_rgba(14,165,233,0.35),_transparent_65%)] blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.4em] text-sky-100/80">
              Let’s build the future
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Have a bold idea? I’d love to explore it with you.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-100/80">
              Whether you’re shaping a new product or reimagining a legacy
              experience, I can help craft a narrative, prototype rapidly, and
              launch work that resonates deeply.
            </p>
          </div>
          <div className="flex flex-col gap-4 text-sm text-slate-200">
            <Link
              href="mailto:hello@novacarter.com"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/90 px-7 py-3 font-medium text-slate-900 transition hover:bg-white"
            >
              Start a conversation
              <Mail className="h-4 w-4" />
            </Link>
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-slate-100/70">
              <Link
                href="https://github.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 transition hover:border-white/80 hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </Link>
              <Link
                href="https://linkedin.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 transition hover:border-white/80 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="flex flex-col gap-4 py-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Nova Carter. Crafted with curiosity.</span>
        <div className="flex items-center gap-6">
          <Link
            href="mailto:hello@novacarter.com"
            className="hover:text-white"
          >
            hello@novacarter.com
          </Link>
          <Link href="#projects" className="hover:text-white">
            Projects
          </Link>
          <Link href="https://vercel.com" className="hover:text-white">
            Powered by Vercel
          </Link>
        </div>
      </footer>
    </main>
  );
}
