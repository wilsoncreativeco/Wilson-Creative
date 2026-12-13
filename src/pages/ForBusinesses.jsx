
import { useState, useEffect } from 'react'
import { Head } from 'vite-react-ssg'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import BookingModal from '../components/BookingModal'
import useReveal from '../components/useReveal'
import useLazyVideo from '../components/useLazyVideo'
import { services, businessIndustries } from '../data/offerings'

// Media for each service tile
const CRAFT_MEDIA = {
  '02': { img: '/brisbane.jpg', w: 1800, h: 2400 },
  '03': { video: '/hero-drone-m.mp4', poster: '/hero-drone.jpg' },
  '04': { img: '/work-zantara.jpg', w: 1400, h: 875 },
}

const TITLE = 'Business Photography, Drone & Web Design Brisbane | Wilson Creative Co.'
const DESC = 'Professional photography, aerial drone coverage and custom website design for Brisbane businesses. Industry-focused visual services for construction, real estate, hospitality, trades and brands.'
const URL = 'https://wilsoncreativeco.au/for-businesses'

const EXCLUDED_SERVICES = /video production|videography|brand film|commercial film|event film|social reel/i

const businessServices = services.filter(
  s => s.num !== '01' && s.tag !== 'Web' ? true : s.num === '04'
)

const cleanTags = tags =>
  tags.filter(tag => !EXCLUDED_SERVICES.test(tag))

const cleanCrafts = crafts =>
  crafts.filter(c => !EXCLUDED_SERVICES.test(`${c.k} ${c.v}`))

export default function ForBusinesses() {
  const [booking, setBooking] = useState(false)
  const [ind, setInd] = useState(null)

  const book = () => setBooking(true)

  useReveal()
  useLazyVideo()

  // Lock scroll while the industry modal is open.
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

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <meta
          name="keywords"
          content="business photography Brisbane, commercial photography Brisbane, construction photography Brisbane, real estate photography Brisbane, aerial drone photography Brisbane, drone video Brisbane, aerial footage Brisbane, website design Brisbane, business web design Brisbane"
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
                name: 'For Businesses',
                item: URL,
              },
            ],
          })}
        </script>

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'Business Photography, Aerial & Web Design',
            serviceType: 'Commercial photography, aerial drone coverage and website design',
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
        {/* Hero */}
        <header className="page-top biz-hero">
          <div className="page-top-bg" aria-hidden="true" />
          <div className="h-grain" aria-hidden="true" />

          <div className="page-top-inner">
            <div className="lane-mark rv">
              <span className="lane-idx">For Businesses</span>
              <span className="lane-div" aria-hidden="true" />
              <span className="lane-for">Photo · Aerial · Web</span>
            </div>

            <h1 className="page-h1 rv d1">
              Your business, <em>presented properly.</em>
            </h1>

            <p className="page-lead rv d2">
              Professional photography, aerial drone coverage and custom
              websites for businesses that want to stand out. Thoughtful
              visuals and considered design, built around your industry.
            </p>

            <div className="page-cta rv d3">
              <button className="btn-g" onClick={book}>
                Enquire Now →
              </button>
              <a className="btn-o" href="#offerings">
                Explore Our Services →
              </a>
            </div>
          </div>
        </header>

        {/* Three services */}
        <section className="secpad" aria-labelledby="biz-svc-h2">
          <div className="lane-head">
            <p className="stag rv">What We Do</p>

            <h2 className="sh2 rv d1" id="biz-svc-h2">
              Three disciplines, <em>one team.</em>
            </h2>

            <p className="lane-sub rv d2">
              Photography, aerial drone coverage and website design,
              brought together under one roof to help your business
              make a stronger impression.
            </p>
          </div>

          <div className="craft-grid craft-grid-3">
            {businessServices.map((s, i) => (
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
                    {String(i + 1).padStart(2, '0')} — {s.tag}
                  </span>

                  <h3 className="craft-name">{s.name}</h3>
                  <p className="craft-line">{s.line}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tailored by industry */}
        <section
          id="offerings"
          className="secpad lane-biz"
          aria-labelledby="biz-ind-h2"
        >
          <div className="lane-head">
            <p className="stag rv">Tailored By Industry</p>

            <h2 className="sh2 rv d1" id="biz-ind-h2">
              Built around <em>your world.</em>
            </h2>

            <p className="lane-sub rv d2">
              Every industry has a different story to tell. We tailor
              our photography, aerial coverage and web design to suit
              the way your business works.
            </p>
          </div>

          <div className="indy-index">
            {businessIndustries.map((it, i) => (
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
                  aria-label="Services included"
                >
                  {cleanTags(it.tags).join(' · ')}
                </span>

                <span className="indy-arw" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </section>

        {/* Selected work */}
        <section className="secpad" aria-labelledby="biz-work-h2">
          <div className="lane-head">
            <p className="stag rv">Selected Work</p>

            <h2 className="sh2 rv d1" id="biz-work-h2">
              Quality in <em>every detail.</em>
            </h2>

            <p className="lane-sub rv d2">
              Explore how thoughtful photography, aerial coverage and
              website design can give your business a stronger presence.
              Get in touch to discuss your next project.
            </p>
          </div>

          <div className="page-cta rv d2">
            <button className="btn-g" onClick={book}>
              Enquire Now →
            </button>
          </div>
        </section>

        {/* Simple closing CTA */}
        <section className="secpad">
          <div className="lane-cta rv">
            <div className="lane-anchor">
              <span className="la-k">Have a project in mind?</span>
              <span className="la-note">
                Tell us what you're working on and we'll help you
                find the right approach for your business.
              </span>
            </div>

            <div className="lane-cta-btns">
              <button className="btn-g" onClick={book}>
                Enquire Now →
              </button>

              <button
                className="btn-o"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent('wc:contact'))
                }
              >
                Contact Us →
              </button>

              <a className="btn-o" href="/for-events">
                For Events →
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <BookingModal
        open={booking}
        onClose={() => setBooking(false)}
      />

      {/* Industry modal */}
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

            <p className="modal-tag">Tailored For</p>
            <h3 className="modal-title">{ind.t}</h3>
            <p className="indm-lead">{ind.detail.lead}</p>

            <div className="indm-rows">
              {cleanCrafts(ind.detail.crafts).map(c => (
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
