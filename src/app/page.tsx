"use client";
import Image from "next/image";

export default function NewMerlinLanding() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'New Merlin OOD',
    url: 'https://newmerlin.example',
    logo: 'https://newmerlin.example/logo.png',
    telephone: '+359885166777',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sofia',
      addressCountry: 'BG',
    },
    sameAs: [],
  } as const;

  const services = [
    { title: 'Custom Web Apps', desc: 'Full‑stack apps built for speed, security, and scale. React, Next.js, Node, Python.', icon: (<svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 6h16M4 12h16M4 18h16" /></svg>) },
    { title: 'Mobile Development', desc: 'iOS and Android with React Native and native integrations: auth, payments, analytics.', icon: (<svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="7" y="2" width="10" height="20" rx="2" /><circle cx="12" cy="18" r="1" /></svg>) },
    { title: 'Websites & Landing Pages', desc: 'Conversion‑focused marketing sites with modern SEO, blazing performance, and clean UX.', icon: (<svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 4h18v16H3z" /><path d="M3 8h18" /></svg>) },
    { title: 'Automation & AI', desc: 'n8n, Playwright, Twilio, OpenAI—operational automations that shave hours, add revenue.', icon: (<svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a7.5 7.5 0 0 0 0-6M4.6 9a7.5 7.5 0 0 0 0 6M9 4.6a7.5 7.5 0 0 0 6 0M9 19.4a7.5 7.5 0 0 0 6 0" /></svg>) },
  ];

  type CaseStudy = {
    name: string;
    metric: string;
    blurb: string;
    url: string;
    image: string;
    slug: string;
  };

  const caseStudies: CaseStudy[] = [
    {
      name: 'Bunker Tracker (Bulgaria)',
      metric: 'bombshelter-bul.vercel.app',
      blurb: 'Searchable directory of public bomb shelters across Bulgaria with a fast, mobile-first UI.',
      url: 'https://bombshelter-bul.vercel.app/',
      image: 'https://s.wordpress.com/mshots/v1/https://bombshelter-bul.vercel.app/?w=800',
      slug: 'bunker-tracker',
    },
    {
      name: 'Svarka Online',
      metric: 'svarka-modern.vercel.app',
      blurb: 'Modern web version of the Bulgarian card game—play with friends, join tournaments, and climb the leaderboard.',
      url: 'https://svarka-modern.vercel.app/',
      image: 'https://s.wordpress.com/mshots/v1/https://svarka-modern.vercel.app/?w=800',
      slug: 'svarka-online',
    },
    {
      name: 'ThumbMagic AI',
      metric: 'thumbmagic-ai.vercel.app',
      blurb: 'AI-generated, viral-ready YouTube thumbnails from a single prompt, with quick generate and history.',
      url: 'https://thumbmagic-ai.vercel.app/',
      image: 'https://s.wordpress.com/mshots/v1/https://thumbmagic-ai.vercel.app/?w=800',
      slug: 'thumbmagic-ai',
    },
    {
      name: 'Musician',
      metric: 'AI music composer',
      blurb: 'Generate ready-to-use music for videos and ads—Whop entitlements and simple licensing built-in.',
      url: 'https://musician-whopapp.vercel.app/',
      image: 'https://s.wordpress.com/mshots/v1/https://musician-whopapp.vercel.app/?w=800',
      slug: 'musician',
    },
    {
      name: 'Before/After Embed',
      metric: 'Interactive comparison',
      blurb: 'Lightweight before→after embed for interactive visual comparisons in blogs and product pages.',
      url: 'https://before-after-embed.vercel.app/',
      image: 'https://s.wordpress.com/mshots/v1/https://before-after-embed.vercel.app/?w=800',
      slug: 'before-after-embed',
    },
    {
      name: 'AI Content Engine',
      metric: 'Mass content repurposing',
      blurb: 'Turn one input into many outputs with AI-optimized metadata, presets, and batch processing.',
      url: 'https://ai-content-engine.vercel.app/',
      image: 'https://s.wordpress.com/mshots/v1/https://ai-content-engine.vercel.app/?w=800',
      slug: 'ai-content-engine',
    },
  ];

  type MobileApp = {
    name: string;
    blurb: string;
    image: string;
    clip?: string;
  };

  const mobileApps: MobileApp[] = [
    {
      name: 'Britanica English School',
      blurb: 'Parent/student portal with schedules, attendance, and messaging. Designed for clarity and fast daily use.',
      image: '/mobile/britanica.png',
      clip: 'inset(18% 58% 20% 58% round 24px)',
    },
    {
      name: 'Barber Shop',
      blurb: 'Appointments, queue, and payments in a clean mobile flow. Optimized for quick booking and repeat customers.',
      image: '/mobile/barber.png',
      clip: 'inset(10% 58% 12% 58% round 24px)',
    },
    {
      name: 'Functional Gym',
      blurb: 'Workouts, class bookings, and progress tracking with simple UX and reliable push reminders.',
      image: '/mobile/functional-gym.png',
      clip: 'inset(14% 58% 16% 58% round 24px)',
    },
  ];

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur border-b border-white/10 bg-neutral-950/70">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-sky-400" />
            <span className="font-semibold tracking-tight">New Merlin OOD</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:text-white/80">Services</a>
            <a href="#web-apps" className="hover:text-white/80">Web apps</a>
            <a href="#mobile-apps" className="hover:text-white/80">Mobile apps</a>
            <a href="#process" className="hover:text-white/80">Process</a>
            <a href="#contact" className="hover:text-white/80">Contact</a>
            <a href="tel:+359885166777" className="px-4 py-2 rounded-xl bg-white text-neutral-900 font-medium hover:opacity-90">Call +359 885 166 777</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 -left-32 w-[36rem] h-[36rem] rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-[36rem] h-[36rem] rounded-full bg-sky-500/20 blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto px-4 py-24 md:py-32">
          <div className="max-w-2xl">
            <p className="uppercase tracking-widest text-xs text-white/60">Sofia, Bulgaria</p>
            <h1 className="text-4xl md:text-6xl font-semibold leading-tight mt-4">
              Software that ships
              <span className="block text-white/70">Websites, apps, and automation that move the needle</span>
            </h1>
            <p className="text-white/70 mt-6 max-w-xl">We design, build, and ship software products—fast. From landing pages to full platforms, we focus on speed, reliability, and clean UX.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#contact" className="px-5 py-3 rounded-xl bg-white text-neutral-900 font-medium hover:opacity-90 text-center">Request a quote</a>
              <a href="tel:+359885166777" className="px-5 py-3 rounded-xl border border-white/20 hover:border-white/40 text-center">Call us</a>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile apps */}
      <section id="mobile-apps" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-2xl md:text-3xl font-semibold">Mobile apps</h2>
        <p className="text-white/70 mt-2 max-w-2xl">iOS-first experiences. Screenshots below are iPhone mockups with transparent backgrounds.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {mobileApps.map((app, i) => (
            <div key={i} className="rounded-2xl border border-white/10 p-5 hover:border-white/20 transition will-change-transform hover:-translate-y-1">
              <div className="relative w-full h-80 flex items-center justify-center overflow-hidden">
                <Image
                  src={app.image}
                  alt={app.name}
                  fill
                  className="object-contain drop-shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
                  style={{
                    clipPath: app.clip ?? "inset(12% 58% 12% 58% round 24px)",
                  }}
                />
              </div>
              <div className="font-medium mt-4">{app.name}</div>
              <p className="text-white/70 text-sm mt-2">{app.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-2xl md:text-3xl font-semibold">What we build</h2>
        <p className="text-white/70 mt-2 max-w-2xl">End‑to‑end execution or modular help where you need it most.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {services.map((s, i) => (
            <div key={i} className="rounded-2xl border border-white/10 p-5 hover:border-white/20 transition">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4">{s.icon}</div>
              <h3 className="font-medium text-lg">{s.title}</h3>
              <p className="text-white/70 text-sm mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Web apps */}
      <section id="web-apps" className="bg-white/5 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-20">
          <h2 className="text-2xl md:text-3xl font-semibold">Web apps</h2>
          <p className="text-white/70 mt-2 max-w-2xl">A snapshot of recent deliveries. Detailed case studies available on request.</p>
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            {caseStudies.map((c, i) => (
              <a
                key={i}
                href={`/r/${c.slug}`}
                className="rounded-2xl border border-white/10 p-5 hover:border-white/20 transition block"
              >
                <div className="rounded-xl mb-4 overflow-hidden">
                  <Image
                    src={c.image}
                    alt={c.name}
                    width={800}
                    height={400}
                    className="w-full h-40 object-cover"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{c.name}</h3>
                </div>
                <p className="text-white/70 text-sm mt-2">{c.blurb}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-2xl md:text-3xl font-semibold">How we work</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {[{t:'Scope & plan',d:'We define goals, success metrics, and the smallest shippable version.'},{t:'Design & build',d:'Tight feedback loops. You see progress every week, not at the end.'},{t:'Ship & iterate',d:'Launch clean, measure impact, iterate where it matters.'}].map((p,i)=> (
            <div key={i} className="rounded-2xl border border-white/10 p-5">
              <div className="text-sm text-white/60">Step {i+1}</div>
              <div className="font-medium mt-1">{p.t}</div>
              <p className="text-white/70 text-sm mt-2">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white/5 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">Start a project</h2>
            <p className="text-white/70 mt-2">Tell us what you want to build and the outcome you need. We’ll suggest the fastest path to result.</p>
            <form className="mt-6 grid grid-cols-1 gap-3" onSubmit={(e)=>e.preventDefault()}>
              <input className="px-4 py-3 rounded-xl bg-neutral-900 border border-white/10" placeholder="Your name" />
              <input className="px-4 py-3 rounded-xl bg-neutral-900 border border-white/10" placeholder="Email or phone" />
              <textarea className="px-4 py-3 rounded-xl bg-neutral-900 border border-white/10 min-h-[120px]" placeholder="What do you want to build?" />
              <div className="flex gap-3">
                <a href="mailto:hello@newmerlin.example" className="px-5 py-3 rounded-xl bg-white text-neutral-900 font-medium hover:opacity-90">Send inquiry</a>
                <a href="tel:+359885166777" className="px-5 py-3 rounded-xl border border-white/20 hover:border-white/40">Call us</a>
              </div>
            </form>
            <div className="mt-8 text-white/70 text-sm">
              <div className="font-medium text-white">New Merlin OOD</div>
              <div>Sofia, Bulgaria</div>
              <div>Phone: <a className="underline" href="tel:+359885166777">+359 885 166 777</a></div>
              <div>Company type: Software development</div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/10 min-h-[320px]">
            <iframe title="Sofia, Bulgaria" className="w-full h-full min-h-[320px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d93984.26096421876!2d23.2521548!3d42.6954325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40aa857cead73a05%3A0xc6f0d6400a7788c2!2sSofia%2C%20Bulgaria!5e0!3m2!1sen!2sbg!4v1690000000000"></iframe>
          </div>
        </div>
      </section>

      {/* Call to action before footer */}
      <section className="bg-gradient-to-r from-indigo-500 to-sky-500 py-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-white">
          <h3 className="text-2xl font-semibold mb-4 md:mb-0">Have an idea? Let’s build it.</h3>
          <a href="#contact" className="px-5 py-3 rounded-xl bg-white text-neutral-900 font-medium hover:opacity-90">Start now</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 py-10 text-sm text-white/60">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="font-medium text-white">New Merlin OOD</div>
            <div>Building software products that ship</div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#services" className="hover:text-white/80">Services</a>
            <a href="#web-apps" className="hover:text-white/80">Web apps</a>
            <a href="#mobile-apps" className="hover:text-white/80">Mobile apps</a>
            <a href="#process" className="hover:text-white/80">Process</a>
            <a href="#contact" className="hover:text-white/80">Contact</a>
          </div>
        </div>
        <div className="mt-6">© {new Date().getFullYear()} New Merlin OOD. All rights reserved.</div>
      </footer>
    </main>
  );
}
