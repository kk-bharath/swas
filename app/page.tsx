export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-forest text-ivory">
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <svg className="absolute -right-28 -top-24 h-[34rem] w-[34rem]" viewBox="0 0 520 520" fill="none" aria-hidden="true">
          <path d="M40 480C160 400 120 280 220 240C320 200 300 80 460 40" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
          <path d="M195 252C150 210 116 211 86 224M278 181C319 143 351 146 385 161M133 352C91 333 62 342 41 363" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full border-[3rem] border-gold/30" />
      </div>

      <header className="relative mx-auto flex max-w-content items-center justify-between px-6 py-7 lg:px-10">
        <a href="/" className="font-display text-xl tracking-tight">
          Swasi <span className="text-gold">Healthcare</span>
        </a>
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ivory/55">Est. 2012</span>
      </header>

      <section className="relative mx-auto flex min-h-[calc(100vh-8rem)] max-w-4xl flex-col items-center justify-center px-6 pb-20 pt-10 text-center lg:px-10">
        <div className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-gold">
          <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
          Website maintenance test case 1
        </div>

        <h1 className="max-w-3xl font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
          Under Maintenance
        </h1>
        <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/70 sm:text-lg">
          We are refreshing our website to better support your natural healing journey.
          Our centres remain open and our care team is here for you.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="tel:+918095809564" className="rounded-full bg-gold px-7 py-3.5 font-medium text-forestDeep transition-colors hover:bg-goldSoft">
            Call us: +91 8095 8095 64
          </a>
          <a href="https://wa.me/918095809564" className="rounded-full border border-ivory/30 px-7 py-3.5 font-medium transition-colors hover:bg-ivory/10">
            WhatsApp consultation
          </a>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-ivory/15 pt-6 text-sm text-ivory/55">
          <span>Madurai</span>
          <span className="hidden text-gold/70 sm:inline">·</span>
          <span>Chennai</span>
          <span className="hidden text-gold/70 sm:inline">·</span>
          <a href="mailto:admin@swasihealthcare.in" className="transition-colors hover:text-gold">admin@swasihealthcare.in</a>
        </div>
      </section>
    </main>
  );
}
