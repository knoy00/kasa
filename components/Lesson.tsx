'use client'

import { Check, RotateCcw, X } from 'lucide-react'
import { useState } from 'react'

const QUESTIONS = [
  { twi: 'Akwaaba', say: 'ah-KWAA-bah', answer: 'Welcome', options: ['Goodbye', 'Welcome', 'Well done'], note: 'You will hear it at the airport, at the door and at every family gathering.' },
  { twi: 'Ɛte sɛn?', say: 'eh-teh SEN', answer: 'How are you?', options: ['How are you?', 'Where are you going?', 'What is your name?'], note: 'The letter ɛ sounds like the "e" in "bed".' },
  { twi: 'Me ho yɛ', say: 'meh hoh YEH', answer: 'I am fine', options: ['I am hungry', 'I am tired', 'I am fine'], note: 'The usual reply to Ɛte sɛn?' },
  { twi: 'Maakye', say: 'maa-CHEH', answer: 'Good morning', options: ['Good night', 'Good morning', 'See you soon'], note: 'Said to elders first. The "ky" sounds close to "ch".' },
  { twi: 'Medaase', say: 'meh-DAA-see', answer: 'Thank you', options: ['Please', 'Sorry', 'Thank you'], note: 'Probably the word you will use most.' },
]

export function Lesson() {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const done = i >= QUESTIONS.length
  const q = QUESTIONS[Math.min(i, QUESTIONS.length - 1)]
  const right = picked === q.answer

  function choose(o: string) {
    if (picked) return
    setPicked(o)
    if (o === q.answer) setScore((s) => s + 1)
  }
  function next() {
    setPicked(null)
    setI((v) => v + 1)
  }
  function restart() {
    setI(0)
    setScore(0)
    setPicked(null)
  }

  return (
    <div className="spin-border rounded-[32px] [--card:#15131f]">
      <div className="rounded-[30px] p-6 text-white md:p-10">
        <div className="flex items-center gap-4">
          <div className="flex flex-1 gap-1.5" aria-hidden>
            {QUESTIONS.map((_, n) => (
              <span
                key={n}
                className={`h-2 flex-1 rounded-full transition-colors duration-500 ${
                  n < i || (n === i && picked) ? 'bg-gradient-to-r from-sun via-flame to-rose' : 'bg-white/10'
                }`}
              />
            ))}
          </div>
          <span className="text-sm tabular-nums text-white/50">
            {Math.min(i + 1, QUESTIONS.length)} of {QUESTIONS.length}
          </span>
        </div>

        {done ? (
          <div className="anim-pop py-10 text-center md:py-14">
            <p className="font-display text-7xl font-bold md:text-8xl">
              <span className="text-flow">
                {score}/{QUESTIONS.length}
              </span>
            </p>
            <p className="mt-4 font-display text-2xl font-semibold">{score >= 4 ? 'Ayekoo! Well done.' : 'A good start.'}</p>
            <p className="mx-auto mt-2 max-w-sm text-white/60">
              That was one of the short warm-ups every Kasa lesson starts with. The app picks up where you left off tomorrow.
            </p>
            <button
              type="button"
              onClick={restart}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-night transition hover:bg-sun"
            >
              <RotateCcw className="size-4" />
              Try again
            </button>
          </div>
        ) : (
          <div key={i} className="anim-pop">
            <p className="mt-10 text-sm text-white/50">What does this mean?</p>
            <p className="mt-2 font-display text-5xl font-bold tracking-tight md:text-7xl" lang="tw">
              {q.twi}
            </p>
            <p className="mt-3 text-white/55">
              Sounds like <span className="font-medium text-white/85">{q.say}</span>
            </p>

            <div role="group" aria-label="Answers" className="mt-8 grid gap-3 md:grid-cols-3">
              {q.options.map((o) => {
                const isAnswer = o === q.answer
                const state = !picked ? 'idle' : isAnswer ? 'right' : o === picked ? 'wrong' : 'muted'
                return (
                  <button
                    key={o}
                    type="button"
                    onClick={() => choose(o)}
                    disabled={!!picked}
                    className={`flex items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left font-medium transition ${
                      state === 'idle'
                        ? 'border-white/15 bg-white/[0.04] hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/[0.08]'
                        : state === 'right'
                          ? 'anim-pop border-sea bg-sea/20'
                          : state === 'wrong'
                            ? 'anim-shake border-flame bg-flame/20'
                            : 'border-white/10 opacity-40'
                    }`}
                  >
                    {o}
                    {state === 'right' && <Check className="size-5 shrink-0 text-sea" aria-label="Correct answer" />}
                    {state === 'wrong' && <X className="size-5 shrink-0 text-flame" aria-label="Your answer, wrong" />}
                  </button>
                )
              })}
            </div>

            <div className="mt-6 flex min-h-14 flex-wrap items-center justify-between gap-4">
              <p aria-live="polite" className="max-w-lg text-sm text-white/65">
                {picked && (
                  <>
                    <span className={right ? 'text-sea' : 'text-flame'}>{right ? 'Correct.' : 'Not quite.'}</span>{' '}
                    {q.twi} means “{q.answer}”. {q.note}
                  </>
                )}
              </p>
              {picked && (
                <button
                  type="button"
                  onClick={next}
                  autoFocus
                  className="rounded-full bg-white px-6 py-3 font-semibold text-night transition hover:bg-sun"
                >
                  {i === QUESTIONS.length - 1 ? 'See your score' : 'Continue'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
