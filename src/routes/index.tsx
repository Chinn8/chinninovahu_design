import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Instagram, Linkedin, Download, Play, Sparkles } from "lucide-react";
import portrait from "@/assets/portrait.jpeg";
import pTedx from "@/assets/project-tedx.jpg";
import pWedding from "@/assets/project-wedding.jpg";
import pReel from "@/assets/project-reel.jpg";
import pHack from "@/assets/project-hackathon.jpg";
import pBrand from "@/assets/project-brand.jpg";
import pSocial from "@/assets/project-social.jpg";

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Chinni Novahu — Creative Designer & Video Editor" },
      { name: "description", content: "Freelance Creative Designer crafting cinematic visuals, brand identities, event creatives and short-form video for modern audiences." },
      { property: "og:title", content: "Chinni Novahu — Creative Designer" },
      { property: "og:description", content: "Cinematic creativity meets modern design." },
    ],
  }),
});

const projects = [
  { title: "TEDx Event Branding", tag: "Event Identity", year: "2024", desc: "Complete visual campaign for TEDx with posters, social creatives and promotional assets.", tools: ["Photoshop", "Illustrator"], img: pTedx, span: "md:col-span-2 md:row-span-2" },
  { title: "Hackathon Series", tag: "Coding Club", year: "2024", desc: "30+ event assets across hackathons and bootcamps reaching 500+ engagement per post.", tools: ["Photoshop", "Figma"], img: pHack, span: "" },
  { title: "Wedding Suite", tag: "Custom Occasion", year: "2024", desc: "Premium personalized invites translating emotional briefs into elegant artwork.", tools: ["Photoshop", "Illustrator"], img: pWedding, span: "" },
  { title: "Cinematic Reel", tag: "Motion", year: "2024", desc: "Beat-synced cuts, color grading and motion-effect storytelling for short-form.", tools: ["Premiere Pro", "CapCut"], img: pReel, span: "md:col-span-2" },
  { title: "Brand Identity", tag: "Branding", year: "2024", desc: "Logo system, stationery and visual guidelines for a freelance client.", tools: ["Illustrator", "Photoshop"], img: pBrand, span: "" },
  { title: "Social Campaign", tag: "Social Media", year: "2024", desc: "Carousel-first creative direction optimized for Instagram engagement.", tools: ["Photoshop", "Canva"], img: pSocial, span: "" },
];

const skills = {
  "Visual Design": ["Poster Design", "Social Creatives", "Branding", "Typography", "Layout", "Color Theory"],
  "Video Production": ["Cinematic Editing", "Beat Sync", "Motion Transitions", "Color Grading", "Reel Editing", "Short-form"],
  "Tools": ["Photoshop", "Premiere Pro", "CapCut", "Canva", "Figma", "Illustrator"],
};

const testimonials = [
  { quote: "Fast delivery and extremely creative output. Every revision was sharper than the last.", author: "Event Organizer", role: "TEDx Campaign" },
  { quote: "One of the best poster designers we've worked with. Bold, modern, on-brief every time.", author: "Coding Club Lead", role: "SRKR" },
  { quote: "Turned a vague idea into a stunning cinematic reel. Pure craft.", author: "Freelance Client", role: "Brand Reel" },
];

function Portfolio() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Projects />
      <Reels />
      <Skills />
      <Experience />
      <Testimonials />
      <Philosophy />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-full glass px-6 py-3 sm:mx-auto sm:mt-6" style={{ marginLeft: "1rem", marginRight: "1rem" }}>
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span className="inline-block h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
          Chinni Novahu
        </a>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <a href="#work" className="transition hover:text-foreground">Work</a>
          <a href="#about" className="transition hover:text-foreground">About</a>
          <a href="#reels" className="transition hover:text-foreground">Reels</a>
          <a href="#contact" className="transition hover:text-foreground">Contact</a>
        </nav>
        <a href="#contact" className="group flex items-center gap-1.5 rounded-full bg-foreground px-4 py-1.5 text-xs font-medium text-background transition hover:bg-primary hover:text-primary-foreground">
          Hire Me <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:rotate-45" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative grain flex min-h-screen items-center px-6 pt-32 pb-20 sm:px-10">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-glow)" }} />
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Creative Designer · Video Editor · Visual Storyteller
        </div>
        <h1 className="mt-8 text-[clamp(2.5rem,9vw,9rem)] font-medium leading-[0.95] tracking-tighter">
          I design visual
          <br />
          experiences that
          <br />
          <span className="font-serif-italic font-normal text-gradient">people remember.</span>
        </h1>
        <div className="mt-12 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
            Freelance creative designer specializing in graphic design, cinematic video editing,
            social media creatives, and brand-focused visual storytelling.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#work" className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:shadow-[var(--shadow-glow)]">
              View Projects <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition hover:bg-secondary">
              Hire Me
            </a>
            <a href="#" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-muted-foreground transition hover:text-foreground">
              <Download className="h-4 w-4" /> Resume
            </a>
          </div>
        </div>
        <div className="mt-20 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
          {[
            ["30+", "Event assets"],
            ["500+", "Avg engagement"],
            ["3+", "Years freelance"],
            ["∞", "Caffeine units"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="text-3xl font-medium tracking-tight sm:text-4xl">{n}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["Poster Design", "Cinematic Reels", "Branding", "Social Creatives", "Color Grading", "Typography", "Motion", "Event Identity"];
  const doubled = [...items, ...items];
  return (
    <section className="relative overflow-hidden border-y border-border py-8">
      <div className="marquee flex whitespace-nowrap">
        {doubled.map((it, i) => (
          <span key={i} className="mx-8 inline-flex items-center gap-8 text-3xl font-medium tracking-tight text-muted-foreground sm:text-5xl">
            {it}
            <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="relative px-6 py-32 sm:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20">
        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl border border-border">
            <img src={portrait} alt="Chinni Novahu portrait" className="aspect-[3/4] w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-4 -right-4 rounded-xl glass px-4 py-3 text-xs">
            <div className="text-muted-foreground">Based in</div>
            <div className="font-medium">Bhimavaram, India</div>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">About</div>
          <h2 className="mt-4 text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
            I'm Chinni — crafting visuals that <span className="font-serif-italic text-gradient">connect emotionally</span> and leave an impact.
          </h2>
          <div className="mt-8 space-y-5 text-muted-foreground">
            <p>
              From cinematic reels and event branding to social media campaigns and custom poster design,
              I combine creativity with modern design trends to create visuals that feel alive.
            </p>
            <p>
              My work focuses on storytelling, typography, color harmony, motion and audience engagement —
              building creative output that earns attention in the first two seconds and rewards a longer look.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
            {[["Head of Design", "SRKR Coding Club"], ["Freelance", "Self-Employed"], ["B.Tech EEE", "2023 — 2027"]].map(([t, s]) => (
              <div key={t} className="border-t border-border pt-4">
                <div className="text-sm font-medium">{t}</div>
                <div className="text-xs text-muted-foreground">{s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="work" className="relative px-6 py-32 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Selected Work</div>
            <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-6xl">Featured Projects</h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            A curated set of case studies across event branding, motion and editorial design.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 md:auto-rows-[22rem]">
          {projects.map((p) => (
            <article key={p.title} className={`group relative overflow-hidden rounded-2xl border border-border bg-card ${p.span}`}>
              <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-6">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span>{p.tag}</span><span>·</span><span>{p.year}</span>
                </div>
                <h3 className="mt-2 text-2xl font-medium tracking-tight">{p.title}</h3>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tools.map((t) => (
                    <span key={t} className="rounded-full border border-border bg-secondary/40 px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted-foreground">{t}</span>
                  ))}
                </div>
                <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 -translate-y-1 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reels() {
  return (
    <section id="reels" className="relative px-6 py-32 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Motion</div>
          <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-6xl">
            Cinematic editing,<br /><span className="font-serif-italic text-gradient">tuned to rhythm.</span>
          </h2>
          <p className="mt-6 text-muted-foreground">
            Short-form edits crafted with cinematic pacing, transitions and color storytelling — built
            for the vertical scroll.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {[pReel, pTedx, pSocial, pHack].map((img, i) => (
            <div key={i} className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-border">
              <img src={img} alt={`Reel ${i + 1}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <button className="absolute inset-0 flex items-center justify-center" aria-label="Play reel">
                <span className="flex h-14 w-14 items-center justify-center rounded-full glass transition group-hover:scale-110 group-hover:bg-primary/30">
                  <Play className="h-5 w-5 translate-x-0.5 fill-foreground" />
                </span>
              </button>
              <div className="absolute bottom-4 left-4 text-xs text-muted-foreground">REEL · 00:{15 + i * 7}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="relative px-6 py-32 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Capabilities</div>
        <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-6xl">A multi-disciplinary toolkit.</h2>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {Object.entries(skills).map(([cat, items]) => (
            <div key={cat} className="rounded-2xl border border-border bg-card/50 p-8 transition hover:border-primary/40">
              <div className="text-xs uppercase tracking-[0.25em] text-primary">{cat}</div>
              <ul className="mt-6 space-y-3">
                {items.map((s) => (
                  <li key={s} className="flex items-center justify-between border-b border-border/60 pb-3 text-sm">
                    <span>{s}</span>
                    <span className="text-muted-foreground">→</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const items = [
    ["2024 — Now", "Head of Design", "SRKR Coding Club — leading visual communication for the college coding community."],
    ["2023 — Now", "Freelance Creative Designer", "Posters, branding, reels and social creatives for individuals, events and small brands."],
    ["2024", "TEDx Visual Lead", "Conceptualised and produced the visual campaign for TEDx college events."],
  ];
  return (
    <section className="relative px-6 py-32 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Experience</div>
        <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-6xl">Worked with.</h2>
        <div className="mt-14 divide-y divide-border border-y border-border">
          {items.map(([y, role, desc]) => (
            <div key={role} className="group grid gap-2 py-8 transition md:grid-cols-[10rem_1fr_2fr] md:items-baseline md:gap-10">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{y}</div>
              <div className="text-xl font-medium tracking-tight transition group-hover:text-primary">{role}</div>
              <div className="text-sm text-muted-foreground">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="relative px-6 py-32 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Testimonials</div>
        <h2 className="mt-3 text-4xl font-medium tracking-tight sm:text-6xl">Kind words.</h2>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.author} className="rounded-2xl border border-border bg-card/50 p-8">
              <div className="font-serif-italic text-2xl leading-snug text-foreground">“{t.quote}”</div>
              <figcaption className="mt-6 border-t border-border pt-4 text-sm">
                <div className="font-medium">{t.author}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="relative px-6 py-32 sm:px-10">
      <div className="mx-auto max-w-5xl text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Philosophy</div>
        <p className="mt-8 text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
          Good design isn't just visuals. It's <span className="font-serif-italic text-gradient">emotion, storytelling, clarity</span> and impact —
          built to capture attention in seconds, then hold it.
        </p>
      </div>
    </section>
  );
}

function Contact() {
  const links = [
    { label: "Email", value: "chinninovahu@gmail.com", href: "mailto:chinninovahu@gmail.com", icon: Mail },
    { label: "Instagram", value: "@chinninovahu", href: "#", icon: Instagram },
    { label: "LinkedIn", value: "Chinni Novahu", href: "#", icon: Linkedin },
  ];
  return (
    <section id="contact" className="relative px-6 py-32 sm:px-10">
      <div className="mx-auto max-w-7xl rounded-3xl border border-border bg-card/50 p-10 sm:p-16">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Contact</div>
        <h2 className="mt-4 text-5xl font-medium leading-[0.95] tracking-tighter sm:text-8xl">
          Let's build<br /><span className="font-serif-italic text-gradient">something cinematic.</span>
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="group flex items-center justify-between rounded-2xl border border-border bg-background/40 p-5 transition hover:border-primary/50 hover:bg-secondary">
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{l.label}</div>
                <div className="mt-1 text-sm font-medium">{l.value}</div>
              </div>
              <l.icon className="h-5 w-5 text-muted-foreground transition group-hover:text-primary" />
            </a>
          ))}
        </div>
        <a href="mailto:chinninovahu@gmail.com" className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition hover:shadow-[var(--shadow-glow)]">
          Start a project <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} Chinni Novahu — Crafted with intent.</div>
        <div>+91 8125 811 884 · chinninovahu@gmail.com</div>
      </div>
    </footer>
  );
}
