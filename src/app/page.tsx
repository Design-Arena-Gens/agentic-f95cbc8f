import type { ComponentProps, PropsWithChildren, ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Dribbble,
  Github,
  Linkedin,
  Mail,
  MoveRight,
  Sparkles,
  Star,
} from "lucide-react";
import {
  contact,
  experiences,
  hero,
  projects,
  skillCategories,
  testimonials,
} from "@/data/portfolio";

export default function Home() {
  return (
    <div className="relative min-h-screen text-foreground">
      <header className="sticky top-0 z-30 backdrop-blur-lg">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <Link
            href="#top"
            className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-zinc-300 transition hover:text-white"
            id="top"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs font-semibold">
              AC
            </span>
            Alex Carter
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#experience">Experience</NavLink>
            <NavLink href="#skills">Skills</NavLink>
            <NavLink href="#testimonials">Praise</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </nav>
          <Link
            href={`mailto:${contact.email}`}
            className="group flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/10"
          >
            <Mail className="h-4 w-4 transition group-hover:-translate-y-[1px]" />
            Let&apos;s collaborate
          </Link>
        </div>
      </header>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-24 pt-16 md:pt-24">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-10 md:p-14">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white/[0.04] to-transparent" />
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-2xl space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
                <Sparkles className="h-3.5 w-3.5" />
                Portfolio
              </span>
              <div className="space-y-5">
                <h1 className="text-3xl font-semibold leading-tight text-white md:text-5xl md:leading-[1.1]">
                  {hero.title}
                </h1>
                <p className="text-lg text-zinc-300 md:text-xl">{hero.blurb}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={hero.primaryCta.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/80"
                >
                  {hero.primaryCta.label}
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href={hero.secondaryCta.href}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/0 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  {hero.secondaryCta.label}
                  <MoveRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
            <aside className="flex flex-col items-start gap-6 rounded-2xl border border-white/10 bg-black/30 p-6 md:w-72">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Currently
              </p>
              <div className="space-y-3 text-sm text-zinc-300">
                <p>
                  {hero.name} · {hero.location}
                </p>
                <p className="text-white">{hero.availability}</p>
              </div>
              <div className="flex gap-3">
                <IconLink href={contact.github} label="GitHub">
                  <Github className="h-4 w-4" />
                </IconLink>
                <IconLink href={contact.linkedin} label="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </IconLink>
                <IconLink href={contact.dribbble} label="Dribbble">
                  <Dribbble className="h-4 w-4" />
                </IconLink>
              </div>
            </aside>
          </div>
        </section>

        <section id="projects" className="space-y-10">
          <SectionHeading
            eyebrow="Case Studies"
            title="Selected projects that ship business value with craft."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 transition hover:border-white/20 hover:bg-white/[0.03]"
              >
                <div
                  aria-hidden
                  className={`absolute -left-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br opacity-60 blur-3xl transition duration-500 group-hover:scale-125 ${project.accent}`}
                />
                <div className="relative flex h-full flex-col gap-6">
                  <div className="flex items-start justify-between gap-5">
                    <h3 className="text-2xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <Link
                      href={project.href}
                      target="_blank"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/0 text-white/70 transition hover:bg-white/10 hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <p className="text-sm text-zinc-300">{project.description}</p>
                  <ul className="flex flex-wrap gap-2 text-xs font-medium text-white/70">
                    {project.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-white/10 px-3 py-1 uppercase tracking-[0.12em]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="experience"
          className="grid gap-10 rounded-3xl border border-white/10 bg-white/[0.02] p-10 md:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Experience"
              title="A decade shaping reliable web platforms."
            />
            <p className="text-sm text-zinc-300">
              I thrive in cross-functional teams where design, engineering, and
              product ship together. My focus: inclusive interfaces, purposeful
              animation, and dependable systems that scale.
            </p>
            <Link
              href={contact.calendly}
              target="_blank"
              className="group inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-white/80"
            >
              <Calendar className="h-4 w-4" />
              Book a 30-minute discovery call
              <MoveRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="space-y-6">
            {experiences.map((experience) => (
              <article
                key={experience.company}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-white">
                  <span className="font-semibold">{experience.company}</span>
                  <span className="text-white/60">
                    {experience.start} — {experience.end}
                  </span>
                </div>
                <p className="mt-2 text-base font-medium text-white">
                  {experience.role}
                </p>
                <p className="mt-3 text-sm text-zinc-300">
                  {experience.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-white/80">
                  {experience.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-white/60" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          id="skills"
          className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.02] p-10 md:grid-cols-2"
        >
          <SectionHeading
            eyebrow="Expertise"
            title="Technical range that keeps teams shipping."
          />
          <div className="grid gap-4">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="rounded-2xl border border-white/10 bg-black/40 p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60">
                  {category.title}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2 text-sm text-white/70">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/15 bg-white/0 px-4 py-2"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          id="testimonials"
          className="rounded-3xl border border-white/10 bg-white/[0.02] p-10"
        >
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted partner to design, product, and leadership."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-black/40 p-6"
              >
                <Star className="h-8 w-8 text-yellow-300" />
                <blockquote className="mt-4 text-lg text-zinc-200">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm text-white/70">
                  <p className="font-medium text-white">{testimonial.name}</p>
                  <p>{testimonial.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-white/[0.01] p-10 text-black md:flex-row md:items-center md:justify-between"
        >
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/60">
              Contact
            </p>
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
              Building a product that deserves to be loved?
            </h2>
            <p className="text-sm text-black/70">
              I collaborate with founders and product teams to craft experiences
              that users return to daily. Let’s scope your next milestone.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <Link
              href={`mailto:${contact.email}`}
              className="inline-flex items-center justify-between rounded-full border border-black/10 bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-black/80"
            >
              {contact.email}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href={contact.calendly}
              target="_blank"
              className="inline-flex items-center justify-between rounded-full border border-black/20 bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/80"
            >
              Book a call
              <Calendar className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="px-6 pb-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Alex Carter. Crafted in Next.js.</p>
          <div className="flex gap-4">
            <NavLink href="#top">Back to top</NavLink>
            <NavLink href={contact.github} target="_blank">
              GitHub
            </NavLink>
            <NavLink href={contact.linkedin} target="_blank">
              LinkedIn
            </NavLink>
          </div>
        </div>
      </footer>
    </div>
  );
}

type NavLinkProps = PropsWithChildren<ComponentProps<typeof Link>>;

function NavLink({
  children,
  className = "",
  target,
  rel,
  ...props
}: NavLinkProps) {
  const isExternal = target === "_blank";

  return (
    <Link
      {...props}
      target={target}
      rel={isExternal ? "noopener noreferrer" : rel}
      className={`relative inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.35em] text-white/60 transition hover:text-white ${className}`}
    >
      {children}
    </Link>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
};

function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <header className="max-w-2xl space-y-3">
      <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.45em] text-white/70">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-semibold text-white md:text-3xl">{title}</h2>
    </header>
  );
}

type IconLinkProps = {
  href: string;
  children: ReactNode;
  label: string;
};

function IconLink({ href, children, label }: IconLinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      aria-label={label}
      rel="noopener noreferrer"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition hover:bg-white/10 hover:text-white"
    >
      {children}
    </Link>
  );
}
