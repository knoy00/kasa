import { ArrowRight, Check, Mic, Play } from 'lucide-react'
import { Lesson } from './Lesson'

const wrap = 'mx-auto max-w-[1320px] px-5 md:px-8'

function Blobs({ set = 'warm' }: { set?: 'warm' | 'cool' | 'night' }) {
  const s = {
    warm: ['bg-sun left-[-10%] top-[-10%] size-[60%] drift-1', 'bg-rose right-[-15%] top-[10%] size-[65%] drift-2', 'bg-grape bottom-[-25%] left-[15%] size-[60%] drift-3', 'bg-flame bottom-[5%] right-[5%] size-[35%] drift-4'],
    cool: ['bg-grape left-[-10%] top-[-20%] size-[55%] drift-2', 'bg-sea right-[-10%] bottom-[-20%] size-[55%] drift-1', 'bg-rose right-[25%] top-[20%] size-[35%] drift-3'],
    night: ['bg-grape/60 left-[-10%] top-[-30%] size-[50%] drift-1', 'bg-rose/40 right-[-10%] top-[20%] size-[45%] drift-2', 'bg-flame/40 bottom-[-35%] left-[30%] size-[45%] drift-3'],
  }[set]
  return (
    <>
      {s.map((c) => (
        <div key={c} aria-hidden className={`blob ${c}`} />
      ))}
    </>
  )
}

function Phone() {
  return (
    <div className="w-[270px] rounded-[44px] bg-night p-2.5 shadow-[0_50px_100px_-30px_rgba(11,10,18,.6)] md:w-[290px]">
      <div className="overflow-hidden rounded-[36px] bg-white">
        <div className="flex justify-between px-6 pt-3 text-[11px] font-semibold">
          <span>9:41</span>
          <span>●●●</span>
        </div>
        <div className="px-5 pb-6 pt-5">
          <div className="flex items-center justify-between text-xs text-night/55">
            <span>Greetings</span>
            <span>3 of 8</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-night/5">
            <div className="h-full w-[38%] rounded-full bg-gradient-to-r from-sun via-flame to-rose" />
          </div>

          <div className="mesh mt-6 rounded-3xl bg-grape p-5 text-white">
            <Blobs set="cool" />
            <p className="text-xs text-white/75">Listen</p>
            <p className="mt-1 font-display text-4xl font-bold">Maakye</p>
            <p className="text-sm text-white/80">Good morning</p>
            <div className="mt-5 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-white text-grape">
                <Play className="size-4 fill-current" />
              </span>
              <div className="flex h-8 flex-1 items-center gap-[3px]" aria-hidden>
                {Array.from({ length: 22 }, (_, i) => (
                  <span key={i} className="anim-wave w-full rounded-full bg-white/85" style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${(i % 7) * 0.12}s` }} />
                ))}
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-night/55">Your turn. Say it out loud.</p>
          <div className="relative mx-auto mt-4 grid size-20 place-items-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-rose/25 [animation-duration:2s]" />
            <span className="relative grid size-16 place-items-center rounded-full bg-gradient-to-br from-flame to-rose text-white shadow-lg">
              <Mic className="size-6" />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function WordCard({ twi, en, className, r }: { twi: string; en: string; className: string; r: string }) {
  return (
    <div className={`absolute hidden md:block ${className}`}>
      <div className="anim-floaty rounded-2xl bg-white/90 px-4 py-3 shadow-xl backdrop-blur" style={{ ['--r' as string]: r } as React.CSSProperties}>
        <p className="font-display text-lg font-bold leading-tight">{twi}</p>
        <p className="text-xs text-night/55">{en}</p>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="px-3 pt-24 md:px-4">
      <div className={`${wrap} grid items-center gap-12 py-10 md:py-16 lg:grid-cols-[1fr_1.05fr]`}>
        <div data-reveal>
          <h1 className="font-display text-[clamp(3rem,6.5vw,5.6rem)] font-bold leading-[0.95] tracking-[-0.04em]">
            Speak Twi with your family, <span className="text-flow">not just to them.</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-night/65">
            Five-minute lessons built around the conversations you actually have: greeting your elders, a call home,
            a morning at the market. Recorded by native speakers, so you hear Twi the way people speak it.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#join" className="group inline-flex items-center gap-2 rounded-full bg-night px-7 py-4 font-semibold text-white transition hover:bg-grape">
              Get early access
              <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </a>
            <a href="#try" className="rounded-full px-5 py-4 font-semibold transition hover:bg-night/5">
              Try a lesson first
            </a>
          </div>
          <p className="mt-8 text-sm text-night/50">Twi first. Ga and Ewe are next.</p>
        </div>

        <div className="mesh relative flex min-h-[560px] items-center justify-center rounded-[40px] py-14 md:min-h-[640px]">
          <Blobs />
          <WordCard twi="Akwaaba" en="Welcome" className="left-[6%] top-[12%]" r="-6deg" />
          <WordCard twi="Medaase" en="Thank you" className="right-[6%] top-[22%]" r="5deg" />
          <WordCard twi="Ɛte sɛn?" en="How are you?" className="bottom-[14%] left-[8%]" r="4deg" />
          <WordCard twi="Ayekoo" en="Well done" className="bottom-[10%] right-[9%]" r="-4deg" />
          <Phone />
        </div>
      </div>
    </section>
  )
}

const WORDS = [
  ['Akwaaba', 'welcome'],
  ['Medaase', 'thank you'],
  ['Ayekoo', 'well done'],
  ['Maakye', 'good morning'],
  ['Maaha', 'good afternoon'],
  ['Maadwo', 'good evening'],
  ['Ɛte sɛn?', 'how are you?'],
  ['Me ho yɛ', 'I am fine'],
]

export function Strip() {
  return (
    <section data-theme="dark" aria-label="Twi words" className="mt-16 overflow-hidden bg-night py-7 text-white">
      <div className="anim-marquee flex w-max">
        {[...WORDS, ...WORDS].map(([t, e], i) => (
          <span key={i} className="flex items-baseline gap-3 whitespace-nowrap px-8">
            <span className="font-display text-3xl font-bold md:text-4xl">{t}</span>
            <span className="text-white/45">{e}</span>
            <span className="ml-8 text-sun" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
    </section>
  )
}

export function Try() {
  return (
    <section id="try" data-theme="dark" className="mesh scroll-mt-0 bg-night py-24 text-white md:py-32">
      <Blobs set="night" />
      <div className={`${wrap} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center`}>
        <div data-reveal>
          <h2 className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.035em] md:text-6xl">Try a two-minute lesson.</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/65">
            Five words you will hear on your first day back home. Pick what each one means. No sign-up, no score
            saved, just a feel for how Kasa teaches.
          </p>
        </div>
        <div data-reveal style={{ transitionDelay: '120ms' }}>
          <Lesson />
        </div>
      </div>
    </section>
  )
}

export function How() {
  return (
    <section id="how" className="scroll-mt-20 py-24 md:py-32">
      <div className={wrap}>
        <div data-reveal className="max-w-2xl">
          <h2 className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.035em] md:text-6xl">
            Listen. Say it. <span className="text-flow">Use it that day.</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg text-night/60">Every lesson moves through the same three steps, so the words stay with you.</p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          <article data-reveal className="mesh flex min-h-[460px] flex-col justify-between rounded-[32px] p-8 text-white">
            <Blobs set="warm" />
            <div className="flex h-28 items-center gap-1.5" aria-hidden>
              {Array.from({ length: 28 }, (_, i) => (
                <span key={i} className="anim-wave w-full rounded-full bg-white" style={{ height: `${25 + ((i * 53) % 75)}%`, animationDelay: `${(i % 9) * 0.1}s` }} />
              ))}
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold">Hear real voices</h3>
              <p className="mt-3 text-white/85">Phrases are recorded by native speakers, young and old, so you learn how people really talk, not how a textbook reads.</p>
            </div>
          </article>

          <article data-reveal style={{ transitionDelay: '100ms' }} className="flex min-h-[460px] flex-col justify-between rounded-[32px] bg-night p-8 text-white">
            <div className="relative mx-auto mt-4 grid size-40 place-items-center">
              <span className="absolute inset-0 rounded-full border border-rose/40" />
              <span className="absolute inset-5 rounded-full border border-rose/60" />
              <span className="absolute inset-0 animate-ping rounded-full border-2 border-rose/50 [animation-duration:2.4s]" />
              <span className="relative grid size-20 place-items-center rounded-full bg-gradient-to-br from-flame to-rose">
                <Mic className="size-8" />
              </span>
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold">Say it back</h3>
              <p className="mt-3 text-white/70">Kasa listens and shows which sounds need work, especially the tones and the letters ɛ and ɔ that English does not have.</p>
            </div>
          </article>

          <article data-reveal style={{ transitionDelay: '200ms' }} className="flex min-h-[460px] flex-col justify-between rounded-[32px] bg-[#f4f1ff] p-8">
            <div className="space-y-3">
              <div className="w-fit max-w-[85%] rounded-3xl rounded-bl-md bg-white px-5 py-3 shadow-sm">
                <p className="font-display text-lg font-bold">Maakye, Maame!</p>
                <p className="text-sm text-night/55">Good morning, Mum!</p>
              </div>
              <div className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-md bg-grape px-5 py-3 text-white">
                <p className="font-display text-lg font-bold">Yaa, me ba. Ɛte sɛn?</p>
                <p className="text-sm text-white/70">Morning, my child. How are you?</p>
              </div>
              <div className="w-fit max-w-[85%] rounded-3xl rounded-bl-md bg-white px-5 py-3 shadow-sm">
                <p className="font-display text-lg font-bold">Me ho yɛ. Medaase.</p>
                <p className="text-sm text-night/55">I am fine. Thank you.</p>
              </div>
            </div>
            <div>
              <h3 className="font-display text-3xl font-bold">Use it that day</h3>
              <p className="mt-3 text-night/65">Lessons follow real moments, so what you learn in the morning fits the phone call home that evening.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export function Daily() {
  const days = Array.from({ length: 35 }, (_, i) => i)
  const fill = (i: number) => (i > 30 ? 0 : [3, 9, 16, 22].includes(i) ? 1 : 2)
  return (
    <section data-theme="dark" className="bg-night px-3 py-24 text-white md:px-4 md:py-32">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2`}>
        <div data-reveal>
          <h2 className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.035em] md:text-6xl">
            Five minutes a day <br />
            is enough.
          </h2>
          <ul className="mt-10 space-y-5">
            {[
              ['Short enough for a trotro ride', 'Each lesson takes about five minutes, start to finish.'],
              ['Ready when data is not', 'Download a week of lessons over Wi-Fi and learn offline.'],
              ['Reminders without guilt', 'Miss a day and Kasa picks up where you stopped. No lost streak drama.'],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-sun text-night">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                <div>
                  <p className="font-semibold">{t}</p>
                  <p className="mt-1 text-white/55">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal style={{ transitionDelay: '120ms' }} className="mesh rounded-[32px] border border-white/10 bg-white/[0.03] p-6 md:p-10">
          <Blobs set="night" />
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-white/55">This month</p>
              <p className="font-display text-4xl font-bold">27 lessons</p>
            </div>
            <p className="text-right text-sm text-white/55">
              About <span className="font-semibold text-white">140</span> new words
            </p>
          </div>
          <div className="mt-8 grid grid-cols-7 gap-2 md:gap-3">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <span key={i} className="text-center text-xs text-white/40">
                {d}
              </span>
            ))}
            {days.map((i) => {
              const f = fill(i)
              return (
                <span
                  key={i}
                  className={`aspect-square rounded-xl ${
                    f === 2 ? 'bg-gradient-to-br from-sun via-flame to-rose' : f === 1 ? 'bg-white/10' : 'border border-dashed border-white/15'
                  }`}
                  style={f === 2 ? { opacity: 0.55 + ((i * 13) % 45) / 100 } : undefined}
                />
              )
            })}
          </div>
          <p className="mt-6 text-xs text-white/40">Example progress for one learner over a month.</p>
        </div>
      </div>
    </section>
  )
}

export function Pricing() {
  const free = ['The first 30 lessons', 'Daily warm-up', 'Listen to every phrase']
  const plus = ['Every lesson, Twi now and Ga and Ewe when they launch', 'Speaking feedback on your pronunciation', 'Offline downloads', 'Family plan for up to 4 people']
  return (
    <section id="pricing" className="scroll-mt-20 py-24 md:py-32">
      <div className={wrap}>
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-5xl font-bold leading-[0.98] tracking-[-0.035em] md:text-6xl">Start free. Stay because it works.</h2>
          <p className="mt-5 text-lg text-night/60">Planned pricing for launch. Early access members get their first three months of Plus free.</p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
          <div data-reveal className="flex flex-col rounded-[32px] border border-night/10 p-8 md:p-10">
            <h3 className="font-display text-2xl font-bold">Free</h3>
            <p className="mt-6 font-display text-5xl font-bold">GH₵ 0</p>
            <p className="mt-1 text-night/50">forever</p>
            <ul className="mt-8 flex-1 space-y-3">
              {free.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-sea" />
                  {f}
                </li>
              ))}
            </ul>
            <a href="#join" className="mt-10 rounded-full border border-night/15 py-3.5 text-center font-semibold transition hover:border-night">
              Get early access
            </a>
          </div>

          <div data-reveal style={{ transitionDelay: '100ms' }} className="spin-border flex rounded-[32px] [--card:#0b0a12]">
            <div className="mesh flex flex-1 flex-col rounded-[30px] p-8 text-white md:p-10">
              <Blobs set="night" />
              <h3 className="font-display text-2xl font-bold">Kasa Plus</h3>
              <p className="mt-6 font-display text-5xl font-bold">GH₵ 35</p>
              <p className="mt-1 text-white/55">a month, or $4.99 from abroad</p>
              <ul className="mt-8 flex-1 space-y-3">
                {plus.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className="mt-0.5 size-5 shrink-0 text-sun" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#join" className="mt-10 rounded-full bg-white py-3.5 text-center font-semibold text-night transition hover:bg-sun">
                Get early access
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Join() {
  return (
    <section id="join" data-theme="dark" className="px-3 pb-3 md:px-4 md:pb-4">
      <div className="mesh rounded-[40px] bg-night text-white">
        <Blobs set="warm" />
        <div className="absolute inset-0 -z-[1] bg-night/25" aria-hidden />
        <div className="mx-auto flex min-h-[520px] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center">
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.92] tracking-[-0.045em]">Your grandmother will notice.</h2>
          <p className="mt-6 max-w-md text-lg text-white/85">Join the early access list. We will write once, when Kasa is ready for you.</p>
          <form className="mt-10 flex w-full max-w-md gap-2 rounded-full bg-white p-1.5 shadow-2xl">
            <label htmlFor="join-email" className="sr-only">
              Email address
            </label>
            <input id="join-email" type="email" required placeholder="you@example.com" className="min-w-0 flex-1 rounded-full bg-transparent px-5 text-night outline-none placeholder:text-night/40" />
            <button type="submit" className="rounded-full bg-night px-6 py-3.5 font-semibold text-white transition hover:bg-grape">
              Join
            </button>
          </form>
        </div>

        <footer className="relative border-t border-white/20 px-6 pt-8 md:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-white/75">
            <span>Kasa is a concept app, designed and built by Kelvin Yeboah.</span>
            <div className="flex gap-6">
              <a href="#try" className="hover:text-white">Try it</a>
              <a href="#how" className="hover:text-white">How it works</a>
              <a href="#pricing" className="hover:text-white">Pricing</a>
            </div>
          </div>
          <p aria-hidden className="mt-4 select-none text-center font-display text-[26vw] font-bold leading-[0.78] tracking-[-0.06em] text-white/15">
            kasa
          </p>
        </footer>
      </div>
    </section>
  )
}
