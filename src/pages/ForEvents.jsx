
import { useState, useEffect } from 'react'
import { Head } from 'vite-react-ssg'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import BookingModal from '../components/BookingModal'
import useReveal from '../components/useReveal'
import useLazyVideo from '../components/useLazyVideo'
import { services, eventTypes } from '../data/offerings'

const CRAFT_MEDIA = {
  '02': { img: '/brisbane.jpg', w: 1800, h: 2400 },
  '03': { video: '/hero-drone-m.mp4', poster: '/hero-drone.jpg' },
}

const TITLE = 'Corporate Event Photography & Drone Coverage Brisbane | Wilson Creative Co.'
const DESC = 'Professional photography and aerial drone coverage for Brisbane corporate events, conferences, business launches and company functions.'
const URL = 'https://wilsoncreativeco.au/for-events'

const EXCLUDED_EVENT_TYPES = /wedding|private|birthday|party|celebration|engagement|personal/i

export default function ForEvents() {
  const [booking, setBooking] = useState(false)
  const [ind, setInd] = useState(null)

  const book = () => setBooking(true)

  useReveal()
  useLazyVideo()

  useEffect(() => {
    if (!ind) return

    document.body.style.overflow = 'hidden'

    const onKey = e => {
      if (e.key === 'Escape') setInd(null)
    }

    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [ind])

  const eventServices = services.filter(
    s => s.num !== '01' && s.tag !== 'Web'
  )

  const corporateEvents = eventTypes.filter(
    it => !EXCLUDED_EVENT_TYPES.test(it.t)
  )

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta
          name="keywords"
          content="corporate event photography Brisbane, conference photography Brisbane, business launch photography, corporate event coverage, company event photography, aerial drone video Brisbane"
        />
        <link rel="canonical" href={URL} />

        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://wilsoncreativeco.au/og.jpg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://wilsoncreativeco.au',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'For Events',
                item: URL,
              },
            ],
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Corporate Event Photography & Aerial Coverage',
            serviceType: 'Corporate event photography and drone coverage',
            provider: {
              '@type': 'ProfessionalService',
              name: 'Wilson Creative Co.',
              url: 'https://wilsoncreativeco.au',
            },
            areaServed: [
              { '@type': 'City', name: 'Brisbane' },
              { '@type': 'Country', name: 'Australia' },
            ],
            description: DESC,
            url: URL,
          })}
        </script>
      </Head>

      <SiteNav onBook={book} />

      <main>
        <header className="page-top biz-hero">
          <div className="page-top-bg" aria-hidden="true" />
          <div className="h-grain" aria-hidden="true" />

          <div className="page-top-inner">
            <div className="lane-mark rv">
              <span className="lane-idx">For Events</span>
              <span className="lane-div" aria-hidden="true" />
              <span className="lane-for">Corporate · Photography · Aerial</span>
            </div>

            <h1 className="page-h1 rv d1">
              Events captured with <em>purpose.</em>
            </h1>

            <p className="page-lead rv d2">
              Professional photography and aerial coverage for corporate events,
              conferences, launches and business functions. We capture the people,
              atmosphere and details that make your event worth remembering.
            </p>

            <div className="page-cta rv d3">
              <button className="btn-g" onClick={book}>Enquire Now →</button>
              <a className="btn-o" href="#offerings">What We Cover →</a>
            </div>
          </div>
        </header>

        <section className="secpad" aria-labelledby="ev-svc-h2">
          <div className="lane-head">
            <p className="stag rv">Our Coverage</p>

            <h2 className="sh2 rv d1" id="ev-svc-h2">
              Professional coverage, <em>from every angle.</em>
            </h2>

            <p className="lane-sub rv d2">
              Photography and aerial drone coverage, delivered with a
              professional and unobtrusive approach.
            </p>
          </div>

         <div className="craft-grid craft-grid-3 events-craft-grid">
            {eventServices.map((s, i) => (
              <article
                className="craft-tile rv"
                key={s.num}
                style={{
                  transitionDelay: `${(0.05 + i * 0.06).toFixed(2)}s`,
                }}
              >
                <div className="craft-media" aria-hidden="true">
                  {CRAFT_MEDIA[s.num]?.video ? (
                    <video
                      src={CRAFT_MEDIA[s.num].video}
                      poster={CRAFT_MEDIA[s.num].poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img
                      src={CRAFT_MEDIA[s.num]?.img}
                      alt=""
                      loading="lazy"
                      width={CRAFT_MEDIA[s.num]?.w}
                      height={CRAFT_MEDIA[s.num]?.h}
                    />
                  )}
                </div>

                <div className="craft-scrim" aria-hidden="true" />

                <div className="craft-info">
                  <span className="craft-num" aria-hidden="true">
                    {s.num} — {s.tag}
                  </span>
                  <h3 className="craft-name">{s.name}</h3>
                  <p className="craft-line">{s.line}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="offerings"
          className="secpad lane-biz"
          aria-labelledby="ev-type-h2"
        >
          <div className="lane-head">
            <p className="stag rv">What We Cover</p>

            <h2 className="sh2 rv d1" id="ev-type-h2">
              Built around <em>your event.</em>
            </h2>

            <p className="lane-sub rv d2">
              From conferences and company functions to launches and networking
              events, we tailor our coverage to suit your requirements.
            </p>
          </div>

          <div className="indy-index">
            {corporateEvents.map((it, i) => (
              <button
                type="button"
                className="indy-row rv"
                key={it.t}
                style={{
                  transitionDelay: `${(0.05 + i * 0.05).toFixed(2)}s`,
                }}
                onClick={() => setInd(it)}
                aria-haspopup="dialog"
              >
                <span className="indy-name">
                  <h3 className="indy-t">{it.t}</h3>
                </span>

                <span
                  className="indy-crafts"
                  aria-label="Coverage included"
                >
                  {it.tags.join(' · ')}
                </span>

                <span className="indy-arw" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </section>

        <section className="secpad" aria-labelledby="ev-work-h2">
          <div className="lane-head">
            <p className="stag rv">Selected Work</p>

            <h2 className="sh2 rv d1" id="ev-work-h2">
              Work that <em>speaks for itself.</em>
            </h2>

            <p className="lane-sub rv d2">
              Get in touch to discuss your event and see examples of relevant
              photography and aerial coverage.
            </p>
          </div>

          <div className="page-cta rv d2">
            <button className="btn-g" onClick={book}>Enquire Now →</button>
          </div>
        </section>
      </main>

      <SiteFooter />

      <BookingModal
        open={booking}
        onClose={() => setBooking(false)}
      />

      {ind && (
        <div
          className="modal-overlay"
          onClick={() => setInd(null)}
          role="dialog"
          aria-modal="true"
          aria-label={ind.t}
        >
          <div
            className="modal-box modal-ind"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setInd(null)}
              aria-label="Close"
            >
              ✕
            </button>

            <p className="modal-tag">Corporate Events</p>
            <h3 className="modal-title">{ind.t}</h3>
            <p className="indm-lead">{ind.detail.lead}</p>

            <div className="indm-rows">
              {ind.detail.crafts.map(c => (
                <div className="indm-row" key={c.k}>
                  <span className="indm-k">{c.k}</span>
                  <p>{c.v}</p>
                </div>
              ))}
            </div>

            <ul className="ind-tags indm-tags" aria-label="Typical outcomes">
              {ind.detail.outcomes.map(o => (
                <li key={o}>{o}</li>
              ))}
            </ul>

            <div className="page-cta">
              <button
                className="btn-g"
                onClick={() => {
                  setInd(null)
                  book()
                }}
              >
                Enquire Now →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
