export default function LuxuryBusinessWebsite() {
  const services = [
    {
      title: 'Diagnostika a opravy',
      text: 'Rychlé odhalení závady a poctivá oprava bez zbytečných řečí. Přesně, srozumitelně a účelně.',
    },
    {
      title: 'Servis před STK',
      text: 'Příprava vozu tak, aby prošel bez zbytečných komplikací. Praktický servis s výsledkem.',
    },
    {
      title: 'Akutní pomoc',
      text: 'Když auto zradí ve špatný moment, prioritou je dostat vás co nejrychleji zpět na cestu.',
    },
    {
      title: 'Běžný autoservis',
      text: 'Servis, údržba a opravy osobních vozů s důrazem na férový přístup a dlouhodobou spolehlivost.',
    },
  ]

  const strengths = [
    {
      number: '01',
      title: 'Rychlost',
      text: 'Recenze opakovaně potvrzují expresní opravy, rychlou diagnostiku a schopnost jednat okamžitě.',
    },
    {
      number: '02',
      title: 'Lidský přístup',
      text: 'Ochota, slušné jednání a jasná komunikace. Přesně ten typ servisu, kam se lidé vrací.',
    },
    {
      number: '03',
      title: 'Poctivé řemeslo',
      text: 'Žádná přehnaná omáčka. Stará škola, která autům rozumí a opravuje je tak, jak má.',
    },
  ]

  const testimonials = [
    {
      quote:
        'Pan Tuček je úžasný automechanik, který mi velice pomohl. Přestože byl pátek, na mém autě pracoval i po pracovní době.',
      author: 'Marcela Černá',
    },
    {
      quote:
        'Spokojenost, v servise velice ochotní, komunikativní, vše vysvětleno. Nemůžu než doporučit.',
      author: 'Smiley Dim',
    },
    {
      quote: 'Výborná komunikace, rychlost. Vědí co dělají.',
      author: 'Vladimír Kamenský',
    },
    {
      quote:
        'Pan Jan Tuček je nejpřátelštější mechanik, jakého jsme kdy potkali. Auto opravil do hodiny.',
      author: 'Kinga Kosmala',
    },
    {
      quote:
        'Pan Tuček nás expresně vybavil, odstranil 3 závady, abychom opakovaně prošli přes STK.',
      author: 'Peter Strömpl',
    },
    {
      quote: 'Můžu doporučit, stará škola, autům rozumí.',
      author: 'Tomáš Mlynařík',
    },
  ]

  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-orange-200 selection:text-black">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%),radial-gradient(circle_at_85%_15%,rgba(249,115,22,0.16),transparent_28%),linear-gradient(to_bottom,#090909,#111111,#050505)]" />
        <div className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-orange-400/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/45 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-white/45">Břeclav • Poctivý autoservis</div>
            <div className="text-lg font-semibold tracking-[0.12em]">AUTOSERVIS TUČEK</div>
          </div>

          <nav className="hidden gap-8 text-sm text-white/75 md:flex">
            <a href="#sluzby" className="transition hover:text-white">Služby</a>
            <a href="#proc-my" className="transition hover:text-white">Proč my</a>
            <a href="#recenze" className="transition hover:text-white">Recenze</a>
            <a href="#kontakt" className="transition hover:text-white">Kontakt</a>
          </nav>

          <a
            href="#kontakt"
            className="rounded-full border border-orange-200/20 bg-white px-5 py-2 text-sm font-medium text-black transition hover:scale-[1.02]"
          >
            Objednat servis
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:pb-28 lg:pt-28">
        <div className="flex flex-col justify-center">
          <div className="mb-6 inline-flex w-fit items-center rounded-full border border-orange-300/20 bg-orange-200/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-orange-100/80">
            4,9 ★ Google • 39 recenzí • Rychlost • Férovost • Ochota
          </div>

          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
            Autoservis,
            <br />
            kde je znát
            <br />
            poctivá práce.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
            Autoservis Tuček staví na tom, co dnes zákazníci hledají nejvíc: rychlé řešení, lidský přístup, jasnou komunikaci a mechaniky, kteří autům opravdu rozumí. Bez póz. Bez zbytečných slibů. S výsledkem.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#kontakt"
              className="rounded-full bg-white px-7 py-4 text-center text-sm font-semibold text-black transition hover:scale-[1.02]"
            >
              Zavolat a objednat
            </a>
            <a
              href="#recenze"
              className="rounded-full border border-white/15 px-7 py-4 text-center text-sm font-semibold text-white/90 transition hover:bg-white/5"
            >
              Přečíst recenze
            </a>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 text-left">
            {[
              ['4,9/5', 'hodnocení zákazníků'],
              ['39', 'Google recenzí'],
              ['Expres', 'pomoc při problému'],
            ].map(([stat, label]) => (
              <div key={stat} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <div className="text-2xl font-semibold">{stat}</div>
                <div className="mt-1 text-sm text-white/60">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-orange-200/10 to-white/5 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 p-6 shadow-2xl backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.28em] text-white/45">Důvěra zákazníků</div>
                <div className="mt-1 text-xl font-medium">Servis, kam se lidé vrací</div>
              </div>
              <div className="rounded-full border border-orange-300/20 bg-orange-100/10 px-3 py-1 text-xs text-orange-100/80">
                Ověřeno recenzemi
              </div>
            </div>

            <div className="space-y-4">
              {[
                'Pomoc i mimo běžnou pracovní dobu, když je situace akutní',
                'Srozumitelná komunikace a ochota všechno vysvětlit',
                'Rychlá diagnostika a efektivní oprava bez zbytečných průtahů',
                'Poctivý přístup a mechanici, kteří autům opravdu rozumí',
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-black/30 p-4 text-white/80">
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5">
              <div className="text-sm uppercase tracking-[0.3em] text-white/45">Hlavní message</div>
              <div className="mt-2 text-2xl font-semibold">Rychlý servis. Férové jednání. Poctivá práce.</div>
              <p className="mt-2 text-sm leading-7 text-white/65">
                Celý web je postavený tak, aby okamžitě vzbudil důvěru a ukázal, proč si zákazníci Autoservis Tuček tak chválí.
              </p>
              <a
                href="#kontakt"
                className="mt-5 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-black"
              >
                Kontaktovat servis
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-8">
          <div className="text-center text-xs uppercase tracking-[0.35em] text-white/40">
            To, co zákazníci oceňují nejvíc
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 text-center text-sm text-white/50 md:grid-cols-5">
            {['Rychlost', 'Ochota', 'Komunikace', 'Profesionalita', 'Férovost'].map((item) => (
              <div key={item} className="rounded-xl border border-white/8 bg-black/20 px-4 py-4">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sluzby" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.35em] text-orange-100/60">Služby</div>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Autoservis, který nehraje divadlo. Prostě funguje.</h2>
          <p className="mt-5 text-lg leading-8 text-white/65">
            Web je navržený tak, aby působil profesionálně, čistě a důvěryhodně. Ne jako levná šablona, ale jako solidní servis, který má výsledky a reputaci.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((item) => (
            <div key={item.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm">
              <div className="mb-4 h-10 w-10 rounded-full border border-orange-200/20 bg-orange-100/10" />
              <h3 className="text-xl font-medium">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/65">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="proc-my" className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <div className="text-xs uppercase tracking-[0.35em] text-white/45">Proč právě oni</div>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Důvěra tady nevzniká reklamou. Vzniká zkušeností zákazníků.</h2>
            <p className="mt-5 text-base leading-8 text-white/65">
              Nejsilnější prodejní argument pro Autoservis Tuček není okázalost. Je to konzistentní reputace: rychle pomohli, všechno vysvětlili, byli ochotní a problém opravdu vyřešili.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {strengths.map((item) => (
              <div key={item.number} className="rounded-[2rem] border border-white/10 bg-black/25 p-6">
                <div className="text-sm tracking-[0.3em] text-orange-100/60">{item.number}</div>
                <div className="mt-4 text-2xl font-medium">{item.title}</div>
                <p className="mt-3 text-sm leading-7 text-white/65">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="recenze" className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.03] p-8 md:p-10">
          <div className="text-xs uppercase tracking-[0.35em] text-white/45">Recenze</div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Co o servisu říkají zákazníci</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, i) => (
              <div key={i} className="rounded-[1.5rem] border border-white/10 bg-black/25 p-6">
                <p className="text-base leading-8 text-white/80">„{item.quote}“</p>
                <div className="mt-6 text-sm text-white/40">{item.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <div className="text-xs uppercase tracking-[0.35em] text-white/45">O servisu</div>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight">Poctivý servis pro lidi, kteří chtějí mít klid.</h2>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-black/25 p-8 text-white/70">
            <p className="leading-8">
              Brand a layout jsou postavené na kombinaci tmavého prémiového vzhledu, technické čistoty a lidské důvěry. Výsledek nepůsobí lacině ani přeplácaně. Působí jako servis, který ví, co dělá, a stojí si za svou prací.
            </p>
          </div>
        </div>
      </section>

      <section id="kontakt" className="mx-auto max-w-5xl px-6 pb-24 lg:px-10">
        <div className="overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/[0.05] p-8 md:p-12">
          <div className="text-center">
            <div className="text-xs uppercase tracking-[0.35em] text-orange-100/60">Kontakt</div>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Potřebujete rychle pomoct s autem?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">
              Zavolejte, napište nebo si domluvte termín. Web je připravený tak, aby hlavní akce byla jasná: co nejrychleji přivést zákazníka ke kontaktu.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl gap-4 md:grid-cols-3">
            <input
              placeholder="Vaše jméno"
              className="rounded-full border border-white/10 bg-black/30 px-5 py-4 text-sm outline-none placeholder:text-white/35"
            />
            <input
              placeholder="Telefon nebo e-mail"
              className="rounded-full border border-white/10 bg-black/30 px-5 py-4 text-sm outline-none placeholder:text-white/35"
            />
            <button className="rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition hover:scale-[1.02]">
              Odeslat poptávku
            </button>
          </div>

          <div className="mt-8 grid gap-4 text-center text-sm text-white/50 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">Telefon</div>
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">E-mail</div>
            <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4">Adresa servisu</div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
          <div>© 2026 Autoservis Tuček. Všechna práva vyhrazena.</div>
          <div>Google recenze • Kontakt • Objednání servisu</div>
        </div>
      </footer>
    </div>
  )
}
