import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { FAQ as FAQ_DATA } from '../constants/faq'

const RELATED_LINKS: Record<string, { label: string; to: string; hash?: boolean }> = {
  'Is Meme Capsule free?': { label: 'Try the Live Drop demo', to: '/live-drop/' },
  'Can I control what memes I see?': { label: 'See how it works', to: '/how-it-works/' },
  'Is there inappropriate content?': { label: 'Read content guidelines', to: '/guidelines/' },
  'How do I report a problem?': { label: 'Go to contact form', to: '/#contact', hash: true },
  'Is my data collected?': { label: 'Read privacy policy', to: '/privacy/' },
  'How does in-app data and history erasure work?': { label: 'Full privacy & erasure details', to: '/privacy/' },
  'Who built Meme Capsule?': { label: 'Meet the team', to: '/team/' },
}

export function FAQ() {
  const [openIndices, setOpenIndices] = useState<Set<number>>(
    () => new Set(FAQ_DATA.map((_, idx) => idx))
  )

  const toggle = (idx: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev)
      if (next.has(idx)) {
        next.delete(idx)
      } else {
        next.add(idx)
      }
      return next
    })
  }

  const allOpen = openIndices.size === FAQ_DATA.length
  const toggleAll = () => {
    setOpenIndices(allOpen ? new Set() : new Set(FAQ_DATA.map((_, idx) => idx)))
  }

  return (
    <section id="faq" className="py-16 px-4 border-t border-purple/20 bg-bg">
      <div className="max-w-3xl mx-auto">
        <div className="sec-marker">
          <b>01</b> — ANSWERS<span className="rule"></span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <h2 className="font-anton text-3xl sm:text-4xl text-text uppercase">
            {FAQ_DATA.length} Answers
          </h2>
          <button
            type="button"
            onClick={toggleAll}
            className="font-oswald text-xs uppercase tracking-widest font-semibold text-gold border border-gold/60 bg-surface hover:bg-surfaceHigh px-3 py-1.5 transition-colors"
            data-cursor
          >
            {allOpen ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        <dl className="space-y-4">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndices.has(idx)
            const questionId = `faq-question-${idx}`
            const answerId = `faq-answer-${idx}`
            const related = RELATED_LINKS[item.q]

            return (
              <div
                key={item.q}
                className="faq-item border-2 border-purple bg-surface transition-colors duration-200"
              >
                <dt>
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => toggle(idx)}
                    className="w-full flex justify-between items-center p-4 text-left cursor-pointer hover:bg-surfaceHigh transition-colors"
                    data-cursor
                  >
                    <h3 className="font-oswald font-bold text-text text-lg pr-8">
                      {item.q}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="font-anton text-gold text-3xl select-none leading-none w-6 text-center shrink-0"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </dt>
                <dd
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  hidden={!isOpen}
                >
                  <div className="p-4 pt-3 text-muted font-oswald text-base leading-relaxed border-t border-purple/30 mx-4 mb-2">
                    <p>{item.a}</p>
                    {related && (
                      <div className="mt-3">
                        {related.hash ? (
                          <a
                            href={related.to}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-gold hover:text-purpleLight transition-colors"
                            data-cursor
                          >
                            {related.label}
                            <ArrowRight size={14} aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={related.to}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-gold hover:text-purpleLight transition-colors"
                            data-cursor
                          >
                            {related.label}
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
