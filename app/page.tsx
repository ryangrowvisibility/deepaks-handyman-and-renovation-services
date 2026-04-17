import Image from "next/image";

const yelpPhotos = [
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/NsJh6F9asPrf-k6OYRFxbQ/l.jpg", alt: "Deepak's renovation work — flooring installation" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/fuTuk5DukQCXc49HM-7wEg/l.jpg", alt: "Deepak's renovation work — bathroom remodel" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/Sx2SjVTOFfEYN7U3NDJnNA/l.jpg", alt: "Deepak's renovation work — door installation" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/wYDu8nYas4ITPOsHfkmN8w/l.jpg", alt: "Deepak's renovation work — fencing project" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/qJ3UgAbg_MkfuuIKg83uug/l.jpg", alt: "Deepak's renovation work — gate installation" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/qGlRMJqKMGvNNkjs5qNLxg/l.jpg", alt: "Deepak's renovation work — handyman repairs" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/wmwOSBxTtx_g12S-AB9kEQ/l.jpg", alt: "Deepak's renovation work — general construction" },
  { url: "https://s3-media0.fl.yelpcdn.com/bphoto/LA9NowdW3gM1EpEyqrYriQ/l.jpg", alt: "Deepak's renovation work — completed project" },
];

const services = [
  {
    title: "Emergency Repairs",
    desc: "No regular contractor shows up late at night. Deepak does. Responsive even when it's an emergency — diagnoses fast, resolves it right.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  },
  {
    title: "Bathroom Remodeling",
    desc: "Full bathroom remodels — tile, fixtures, finishes. Deepak handles every phase, top to bottom.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12h16"/><path d="M4 12a2 2 0 01-2-2V6h20v4a2 2 0 01-2 2"/><path d="M6 20v-8"/><path d="M18 20v-8"/><path d="M6 20h12"/></svg>,
  },
  {
    title: "Flooring",
    desc: "Hardwood, LVP, tile, laminate — precise installation, clean edges, lasting results.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  },
  {
    title: "Fencing & Gates",
    desc: "Custom fence and gate installation for residential properties. Deepak handles design and installation.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="4" width="4" height="16" rx="1"/><rect x="10" y="4" width="4" height="16" rx="1"/><rect x="18" y="4" width="4" height="16" rx="1"/><line x1="2" y1="9" x2="22" y2="9"/><line x1="2" y1="17" x2="22" y2="17"/></svg>,
  },
  {
    title: "Door Installation",
    desc: "Interior and exterior door installation and repair — properly hung, weathertight, and level.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 3h18v18H3zM9 3v18"/><circle cx="7" cy="12" r="1"/></svg>,
  },
  {
    title: "General Renovation",
    desc: "Broader construction and renovation projects — from framing and drywall to finish work.",
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 20h20"/><path d="M5 20V9l7-7 7 7v11"/><path d="M9 20v-7h6v7"/></svg>,
  },
];

const testimonials = [
  {
    quote: "I had an emergency late at night and Deepak showed up and resolved the issue. He went above and beyond normal business hours. I will 100% be recommending him to friends and family.",
    context: "Emergency Repair · Manteca",
  },
  {
    quote: "Deepak is efficient, affordable, and trustworthy. Could not ask for a better handyman in Manteca.",
    context: "Home Repairs · Manteca",
  },
  {
    quote: "Deepak remodeled my whole bathroom and did an excellent job. I highly recommend him for any home project.",
    context: "Bathroom Remodel · Manteca",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Deepak's Handyman and Renovation Services",
            description:
              "5-star rated handyman and renovation services in Manteca, CA. Emergency availability, bathroom remodels, flooring, fencing, and more.",
            telephone: "(209) 880-9808",
            areaServed: ["Manteca, CA"],
            openingHours: ["Mo-Sa 08:00-20:00"],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5.0",
              reviewCount: "19",
            },
            url: "https://deepaks-handyman.vercel.app",
            sameAs: ["https://www.yelp.com/biz/deepak-s-handyman-service-manteca"],
          }),
        }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[oklch(0.72_0.14_78)] focus:text-white focus:rounded"
      >
        Skip to main content
      </a>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[oklch(0.14_0.025_245)]/95 backdrop-blur-sm border-b border-[oklch(0.25_0.025_243)]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-white tracking-tight" style={{ fontFamily: "'Rethink Sans', system-ui, sans-serif" }}>
              Deepak&apos;s Handyman
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {["#services", "#photos", "#about"].map((href, i) => (
              <a key={href} href={href} className="text-sm font-medium text-[oklch(0.68_0.018_238)] hover:text-[oklch(0.72_0.14_78)] transition-colors duration-200 cursor-pointer">
                {["Services", "Work", "About"][i]}
              </a>
            ))}
            <a href="tel:+12098809808" className="px-4 py-2 bg-[oklch(0.72_0.14_78)] text-[oklch(0.14_0.025_245)] text-sm font-bold rounded-full transition-all duration-150 hover:bg-[oklch(0.65_0.15_75)] active:scale-[0.97] cursor-pointer">
              (209) 880-9808
            </a>
          </nav>
          <a href="tel:+12098809808" className="md:hidden px-4 py-2 bg-[oklch(0.72_0.14_78)] text-[oklch(0.14_0.025_245)] text-sm font-bold rounded-full active:scale-[0.97] transition-transform duration-150 cursor-pointer">
            Call Now
          </a>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section className="relative overflow-hidden min-h-[100dvh] flex items-center bg-[oklch(0.14_0.025_245)]">
          {/* Decorative "19" */}
          <span
            className="absolute right-[-2rem] bottom-[-2rem] font-bold text-[22rem] leading-none text-[oklch(0.20_0.028_244)] select-none pointer-events-none hidden lg:block"
            aria-hidden="true"
            style={{ fontFamily: "'Rethink Sans', system-ui, sans-serif" }}
          >
            19
          </span>

          <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center w-full">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[oklch(0.72_0.14_78)]/40 text-[oklch(0.72_0.14_78)] text-xs font-semibold uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-[oklch(0.72_0.14_78)]" aria-hidden="true"></span>
                19 Perfect 5-Star Reviews
              </div>

              <h1 className="text-5xl md:text-6xl text-white font-extrabold leading-[1.05] mb-6" style={{ fontFamily: "'Rethink Sans', system-ui, sans-serif" }}>
                Manteca&apos;s Most<br />
                <span className="text-[oklch(0.72_0.14_78)]">Trusted</span><br />
                Handyman
              </h1>

              <p className="text-lg text-[oklch(0.68_0.018_238)] leading-relaxed mb-8 max-w-lg" style={{ fontFamily: "'Libre Baskerville', Georgia, serif" }}>
                From emergency late-night repairs to full bathroom remodels — Deepak delivers dependable,
                affordable work with zero negative reviews across 19 customers.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                {["Emergency Response", "Bathroom Remodels", "Flooring", "Fencing & Gates", "Dependable"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-[oklch(0.20_0.028_244)] text-[oklch(0.68_0.018_238)] text-sm border border-[oklch(0.28_0.030_243)]">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+12098809808"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[oklch(0.72_0.14_78)] text-[oklch(0.12_0.020_245)] font-bold text-base rounded-full transition-all duration-150 hover:bg-[oklch(0.65_0.15_75)] active:scale-[0.97] cursor-pointer"
                  aria-label="Call Deepak at (209) 880-9808"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.27 1.2 2 2 0 012.27 0H5.3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.38 7.9a16 16 0 006.72 6.72l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.02z"/>
                  </svg>
                  (209) 880-9808
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-[oklch(0.35_0.035_244)] text-[oklch(0.68_0.018_238)] font-semibold text-base rounded-full transition-all duration-150 hover:border-[oklch(0.72_0.14_78)] hover:text-[oklch(0.72_0.14_78)] cursor-pointer"
                >
                  View Services
                </a>
              </div>
            </div>

            {/* Photo grid */}
            <div className="hidden lg:grid grid-cols-2 gap-3">
              {yelpPhotos.slice(0, 4).map((p, i) => (
                <div key={i} className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src={p.url}
                    alt={p.alt}
                    fill
                    className="object-cover"
                    sizes="280px"
                    priority={i < 2}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="bg-[oklch(0.19_0.030_243)] py-10" aria-label="Trust signals">
          <div className="max-w-6xl mx-auto px-6">
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { v: "5.0★", l: "Perfect Rating" },
                { v: "19", l: "Five-Star Reviews" },
                { v: "0", l: "Negative Reviews" },
                { v: "Mon–Sat", l: "8am – 8pm" },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <dt className="text-3xl md:text-4xl font-extrabold text-[oklch(0.72_0.14_78)] mb-1" style={{ fontFamily: "'Rethink Sans', system-ui, sans-serif" }}>
                    {s.v}
                  </dt>
                  <dd className="text-xs text-[oklch(0.60_0.018_240)] font-semibold uppercase tracking-wider">
                    {s.l}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24 bg-[oklch(0.97_0.007_240)]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[oklch(0.72_0.14_78)] mb-3 block">
                What Deepak Does
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[oklch(0.16_0.025_242)] mb-4" style={{ fontFamily: "'Rethink Sans', system-ui, sans-serif" }}>
                Every Job Done Right
              </h2>
              <p className="text-lg text-[oklch(0.52_0.020_240)] max-w-xl" style={{ fontFamily: "'Libre Baskerville', Georgia, serif" }}>
                From a quick late-night fix to a full room renovation — Deepak brings the same standard of care to every job.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((svc) => (
                <div key={svc.title} className="group p-7 rounded-2xl bg-[oklch(0.93_0.010_238)] hover:bg-[oklch(0.14_0.025_245)] transition-colors duration-300">
                  <div className="w-12 h-12 rounded-xl bg-[oklch(0.97_0.007_240)] flex items-center justify-center mb-5 text-[oklch(0.72_0.14_78)] group-hover:bg-[oklch(0.72_0.14_78)] group-hover:text-[oklch(0.14_0.025_245)] transition-all duration-200">
                    {svc.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[oklch(0.16_0.025_242)] group-hover:text-white mb-2 transition-colors duration-200" style={{ fontFamily: "'Rethink Sans', system-ui, sans-serif" }}>
                    {svc.title}
                  </h3>
                  <p className="text-sm text-[oklch(0.52_0.020_240)] group-hover:text-[oklch(0.68_0.018_238)] leading-relaxed transition-colors duration-200">
                    {svc.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Photo gallery */}
        <section id="photos" className="py-24 bg-[oklch(0.14_0.025_245)]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-[oklch(0.72_0.14_78)] mb-3 block">
                Real Work
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontFamily: "'Rethink Sans', system-ui, sans-serif" }}>
                40 Work Photos on Yelp
              </h2>
              <p className="text-lg text-[oklch(0.68_0.018_238)]">All photos uploaded by Deepak himself — real jobs, real results.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {yelpPhotos.map((p, i) => (
                <div key={i} className={`relative overflow-hidden rounded-xl ${i === 0 ? "md:col-span-2 md:row-span-2 aspect-square" : "aspect-square"}`}>
                  <Image
                    src={p.url}
                    alt={p.alt}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-[oklch(0.19_0.030_243)]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-[oklch(0.72_0.14_78)] mb-3 block">
                What Customers Say
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "'Rethink Sans', system-ui, sans-serif" }}>
                19 Reviews. All 5 Stars.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <figure key={i} className="flex flex-col p-8 rounded-2xl bg-[oklch(0.14_0.025_245)]">
                  <svg width="28" height="22" viewBox="0 0 32 24" fill="oklch(0.72 0.14 78)" className="mb-5" aria-hidden="true">
                    <path d="M0 24V14.4C0 6.4 4 1.8 12 0l1.8 2.4C8.8 3.8 6 6.6 5.4 11H10V24H0zm18 0V14.4C18 6.4 22 1.8 30 0l1.8 2.4C26.8 3.8 24 6.6 23.4 11H28V24H18z"/>
                  </svg>
                  <blockquote className="text-base text-[oklch(0.82_0.012_240)] leading-relaxed flex-1 italic" style={{ fontFamily: "'Libre Baskerville', Georgia, serif" }}>
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 text-xs text-[oklch(0.72_0.14_78)] font-bold uppercase tracking-wide">
                    {t.context}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-10 text-center">
              <a href="https://www.yelp.com/biz/deepak-s-handyman-service-manteca" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[oklch(0.60_0.018_240)] hover:text-[oklch(0.72_0.14_78)] transition-colors duration-200 text-sm font-semibold cursor-pointer">
                Read all 19 reviews on Yelp
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24 bg-[oklch(0.97_0.007_240)]">
          <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[oklch(0.72_0.14_78)] mb-3 block">About Deepak</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[oklch(0.16_0.025_242)] mb-6" style={{ fontFamily: "'Rethink Sans', system-ui, sans-serif" }}>
                The Best Handyman<br />in Manteca
              </h2>
              <div className="space-y-5 text-[oklch(0.52_0.020_240)] leading-relaxed" style={{ fontFamily: "'Libre Baskerville', Georgia, serif" }}>
                <p>
                  Deepak built his reputation one job at a time. When others said &quot;we&apos;ll schedule you next week,&quot;
                  Deepak showed up that night. When the job needed more work than expected, he stayed and finished it right.
                </p>
                <p>
                  That&apos;s how you end up with 19 five-star reviews and zero complaints. It&apos;s not luck — it&apos;s showing up,
                  communicating clearly, and doing quality work at a fair price.
                </p>
                <p>
                  From Manteca and across the surrounding area, Deepak is the handyman customers call back and the one they recommend to neighbors.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { title: "Emergency Availability", desc: "Deepak responds to emergencies when other handymen are unavailable — including late-night calls." },
                { title: "Efficient & Affordable", desc: "Every customer mentions fair pricing. Deepak quotes honestly and doesn't pad the bill." },
                { title: "Dependable by Default", desc: "Three customers use the word 'dependable' unprompted. No missed appointments, no excuses." },
                { title: "Nextdoor Recommended", desc: "Found and recommended on Nextdoor — the platform where neighbors vouch for local businesses." },
              ].map((item) => (
                <div key={item.title} className="p-5 rounded-xl bg-[oklch(0.93_0.010_238)] flex gap-4">
                  <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-[oklch(0.72_0.14_78)]" aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-[oklch(0.16_0.025_242)] mb-1">{item.title}</h3>
                    <p className="text-sm text-[oklch(0.52_0.020_240)]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-[oklch(0.72_0.14_78)]">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[oklch(0.12_0.020_245)] mb-4" style={{ fontFamily: "'Rethink Sans', system-ui, sans-serif" }}>
              Need a Handyman in Manteca?
            </h2>
            <p className="text-lg text-[oklch(0.20_0.028_244)] mb-10 max-w-xl mx-auto" style={{ fontFamily: "'Libre Baskerville', Georgia, serif" }}>
              Call Deepak directly. He answers, gives an honest estimate, and gets the job done — Mon–Sat, 8am to 8pm.
            </p>
            <a
              href="tel:+12098809808"
              className="inline-flex items-center gap-3 px-10 py-5 bg-[oklch(0.14_0.025_245)] text-[oklch(0.72_0.14_78)] font-bold text-lg rounded-full shadow-lg transition-all duration-150 hover:shadow-xl active:scale-[0.97] cursor-pointer"
              aria-label="Call Deepak at (209) 880-9808"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.27 1.2 2 2 0 012.27 0H5.3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.38 7.9a16 16 0 006.72 6.72l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.02z"/>
              </svg>
              (209) 880-9808
            </a>
            <p className="mt-6 text-sm text-[oklch(0.25_0.028_244)] font-medium">
              Serving Manteca, CA · Mon–Sat 8am–8pm
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[oklch(0.14_0.025_245)] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-bold text-lg text-white mb-1" style={{ fontFamily: "'Rethink Sans', system-ui, sans-serif" }}>
              Deepak&apos;s Handyman &amp; Renovation
            </p>
            <p className="text-sm text-[oklch(0.55_0.018_240)]">Manteca, CA · (209) 880-9808</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.yelp.com/biz/deepak-s-handyman-service-manteca" target="_blank" rel="noopener noreferrer"
              className="text-sm text-[oklch(0.55_0.018_240)] hover:text-[oklch(0.72_0.14_78)] transition-colors duration-200 cursor-pointer" aria-label="Deepak's on Yelp">
              Yelp
            </a>
            <a href="https://nextdoor.com/pages/deepaks-handyman-renovation-services-manteca-ca/" target="_blank" rel="noopener noreferrer"
              className="text-sm text-[oklch(0.55_0.018_240)] hover:text-[oklch(0.72_0.14_78)] transition-colors duration-200 cursor-pointer" aria-label="Deepak's on Nextdoor">
              Nextdoor
            </a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 mt-8 pt-6 border-t border-[oklch(0.22_0.028_244)]">
          <p className="text-xs text-[oklch(0.40_0.015_240)]">
            © {new Date().getFullYear()} Deepak&apos;s Handyman and Renovation Services. Manteca, CA. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
