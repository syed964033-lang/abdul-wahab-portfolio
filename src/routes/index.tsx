import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Code2, Gauge, Mail, Smartphone, Sparkles } from "lucide-react";
import { BrandName } from "@/components/brand-name";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { LinkedinIcon, WhatsappIcon } from "@/components/social-icons";
import { profile } from "@/lib/profile";
import introVideo from "@/assets/profile_video_v3.mp4.asset.json";

const title = "Abdul Wahab — Portfolio";
const description =
  "Portfolio of Abdul Wahab, a student and web developer building fast, clean and modern websites that look great on every screen.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const skills = [
  "HTML & CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Node.js",
  "Responsive design",
  "UI animation",
];

const services = [
  {
    Icon: Code2,
    title: "Website development",
    text: "Clean, modern websites built from scratch and tailored to your brand.",
  },
  {
    Icon: Smartphone,
    title: "Mobile-first layouts",
    text: "Every page looks and feels just as polished on a phone as on a desktop.",
  },
  {
    Icon: Sparkles,
    title: "Smooth animation",
    text: "Subtle motion that makes a site feel alive without slowing it down.",
  },
  {
    Icon: Gauge,
    title: "Speed & quality",
    text: "Fast loading pages with tidy code that is easy to grow later.",
  },
];

const projects = [
  {
    name: "Lumen Studio",
    kind: "Agency website",
    text: "A bright, animated site for a creative studio with a simple enquiry flow.",
  },
  {
    name: "Kart",
    kind: "Online store",
    text: "A quick, easy-to-browse shop with a clean product page and cart.",
  },
  {
    name: "Pulse",
    kind: "Dashboard",
    text: "A clear dashboard that turns busy numbers into simple charts.",
  },
];

function Index() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = 1.5;
    if (v.currentTime < 3) v.currentTime = 3.5;
  }, []);

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-background text-foreground">
      <div aria-hidden="true" className="bg-page-wash pointer-events-none fixed inset-0 -z-10" />
      <SiteHeader />

      <main>
        {/* Intro */}
        <section className="relative flex min-h-svh items-center justify-center px-5 pb-20 pt-32">
          <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
            <div
              className="animate-rise relative mb-8 size-52 sm:size-64 lg:size-80 2xl:size-96"
              style={{ animationDelay: "0.1s" }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-[-16%] rounded-full bg-primary-glow/45 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-[8%] rounded-full bg-primary/15 blur-2xl"
              />
              <video
                className="mask-fade-circle relative size-full rounded-full object-cover"
                src={introVideo.url}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Syed Abdul Wahab"
                ref={videoRef}
              />
            </div>

            <h1 className="animate-rise" style={{ animationDelay: "0.25s" }}>
              <BrandName className="text-[clamp(2.5rem,12vw,9rem)]" />
            </h1>

            <p
              className="animate-rise mt-10 max-w-xl text-base text-muted-foreground sm:text-lg"
              style={{ animationDelay: "0.45s" }}
            >
              I design and build fast, clean and modern websites that feel as good on a phone as
              they do on a big screen.
            </p>

            <div
              className="animate-rise mt-9 flex flex-wrap items-center justify-center gap-3"
              style={{ animationDelay: "0.6s" }}
            >
              <a
                href="#contact"
                className="shine bg-sky-gradient shadow-sky inline-flex h-12 items-center gap-2 rounded-full px-7 font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-1"
              >
                Contact me <ArrowUpRight className="size-4" />
              </a>
              <a
                href="#work"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background px-7 font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary-deep"
              >
                See my work <ArrowDown className="size-4" />
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-28 px-5 py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-deep">
                About me
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Simple ideas, built with care.
              </h2>
              <p className="mt-5 text-muted-foreground sm:text-lg">
                I'm Abdul Wahab, a student and web developer who enjoys turning ideas into websites people love
                to use. I focus on clear design, smooth motion and details that make a site feel
                professional.
              </p>
            </Reveal>
            <Reveal delay={150}>
              <ul className="flex flex-wrap gap-3">
                {skills.map((skill, i) => (
                  <li
                    key={skill}
                    className="animate-float shadow-soft rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold"
                    style={{ animationDelay: `${i * -0.7}s` }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-28 px-5 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-deep">
                What I do
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                Everything a great website needs.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map(({ Icon, title: name, text }, i) => (
                <Reveal key={name} delay={i * 100} className="h-full">
                  <article className="group shadow-soft h-full rounded-3xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-2 hover:shadow-sky">
                    <span className="bg-sky-gradient grid size-12 place-items-center rounded-2xl text-primary-foreground transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="mt-6 font-display text-lg font-bold">{name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-28 px-5 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-deep">
                Selected work
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
                A few recent projects.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {projects.map((project, i) => (
                <Reveal key={project.name} delay={i * 120} className="h-full">
                  <article className="group shadow-soft h-full overflow-hidden rounded-3xl border border-border bg-card transition duration-300 hover:-translate-y-2 hover:shadow-sky">
                    <div
                      aria-hidden="true"
                      className="relative h-48 overflow-hidden border-b border-border bg-muted"
                    >
                      <div className="absolute -right-8 -top-8 size-36 rounded-full bg-primary-glow/50 transition-transform duration-700 group-hover:scale-150" />
                      <div className="absolute inset-x-6 bottom-0 h-32 translate-y-4 shadow-soft rounded-t-2xl border border-border bg-background p-4 transition-transform duration-500 group-hover:translate-y-0">
                        <div className="h-2.5 w-1/3 rounded-full bg-primary-glow" />
                        <div className="mt-3 h-2 w-4/5 rounded-full bg-secondary" />
                        <div className="mt-2 h-2 w-3/5 rounded-full bg-secondary" />
                        <div className="mt-4 flex gap-2">
                          <div className="h-8 flex-1 rounded-lg bg-secondary" />
                          <div className="h-8 flex-1 rounded-lg bg-primary-glow/70" />
                        </div>
                      </div>
                    </div>
                    <div className="p-7">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-deep">
                        {project.kind}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold">{project.name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{project.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-28 px-5 pb-20 sm:pb-28">
          <Reveal className="mx-auto max-w-6xl">
            <div className="shadow-soft relative overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-16 text-center sm:px-12 sm:py-20">
              <div className="relative">
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
                  Let's build something together.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground sm:text-lg">
                  Have a project in mind? Send me a message and I'll get back to you soon.
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shine bg-sky-gradient shadow-sky inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-1"
                  >
                    <WhatsappIcon className="size-5" /> WhatsApp
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background px-6 font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary-deep"
                  >
                    <LinkedinIcon className="size-5" /> LinkedIn
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background px-6 font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary-deep"
                  >
                    <Mail className="size-5" /> Email
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-border px-5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <BrandName className="text-xl" />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Abdul Wahab. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
