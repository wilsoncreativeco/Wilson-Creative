import { useEffect, useRef, useState } from 'react'
import { Head } from 'vite-react-ssg'
import SiteNav from './components/SiteNav'
import useLazyVideo from './components/useLazyVideo'
import SiteFooter from './components/SiteFooter'
import CalEmbed from './components/CalEmbed'
import './App.css'

/* ─────────────────────────────── Data ─────────────────────────────── */

const services = [
  {
    num: '01',
    tag: 'Photography',
    name: 'Photography',
    line: 'Every detail, sharp.',
    desc: 'Editorial brand, product and lifestyle photography — shot to sell, not just to look pretty.',
    deliverables: ['Brand & Product', 'Lifestyle', 'Headshots', 'On-Location'],
    glow: '197,164,74',
    approach:
      'Editorial-grade stills for every corner of your brand — shot, retouched and delivered ready to publish.',
    perfectFor: [
      { t: 'Real Estate', d: 'Interiors & listing galleries that make properties impossible to scroll past.' },
      { t: 'Hospitality', d: 'Food, drink & venue shoots that look as good as they taste.' },
      { t: 'Construction', d: 'Site & milestone documentation for reports and marketing.' },
      { t: 'Products & E-commerce', d: 'Clean studio and lifestyle imagery that drives sales.' },
      { t: 'Teams', d: 'Headshots & culture shoots that humanise your brand.' },
    ],
  },
  {
    num: '02',
    tag: 'Aerial',
    name: 'Aerial & Drone',
    line: 'A view they can’t match.',
    desc: 'Licensed drone cinematography that gives your brand a perspective competitors simply can’t reach.',
    deliverables: ['4K Aerial', 'Real Estate', 'Construction', 'Landscapes'],
    glow: '197,164,74',
    approach:
      'CASA-licensed drone work that adds scale and cinema to any project — flown safely, legally and beautifully.',
    perfectFor: [
      { t: 'Construction', d: 'Aerial progress capture & site surveys from groundbreak to handover.' },
      { t: 'Real Estate', d: 'Property & land showcases that reveal the full scope.' },
      { t: 'Events', d: 'Sweeping crowd & venue views that show the full scale.' },
      { t: 'Hospitality & Tourism', d: 'Location imagery that sells the destination.' },
      { t: 'Acreage & Landscapes', d: 'Resorts, golf courses and large sites shown at scale.' },
    ],
  },
  {
    num: '03',
    tag: 'Web',
    name: 'Web Design',
    line: 'Content into customers.',
    desc: 'Fully custom-coded websites — no templates — that turn all of that content into real, paying customers.',
    deliverables: ['Custom Build', 'No Templates', 'SEO Ready', 'Lightning Fast'],
    glow: '197,164,74',
    approach:
      'Fully custom-coded sites that turn all this media into enquiries — fast, modern and built to convert.',
    perfectFor: [
      { t: 'Trades & Local Business', d: 'Lead-generation sites that turn clicks into calls.' },
      { t: 'Real Estate', d: 'Listing & agent sites with your photography front and centre.' },
      { t: 'Hospitality', d: 'Booking, menu & enquiry sites that look the part.' },
      { t: 'Brands', d: 'Campaign & portfolio sites that showcase your media.' },
      { t: 'Anyone on a template', d: 'A proper custom build to replace a slow Wix or Squarespace site.' },
    ],
  },
]

// Cinematic poster media for the three craft tiles, matching the lane pages
const CRAFT_MEDIA = {
  '01': { img: '/brisbane.jpg', w: 2576, h: 1644, pos: '72% 50%' },
  '02': { video: '/hero-drone-m.mp4', poster: '/hero-drone.jpg' },
  '03': { img: '/noir.jpg', back: '/work-zantara.jpg', w: 2576, h: 1146 },
}

const workItems = [
  {
    src: 'https://zantara.com.au',
    preview: '/work-zantara.jpg',
    displayUrl: 'zantara.com.au',
    tag: 'Construction',
    industry: 'Live Client — Zantara Formwork',
    title: 'Built · To · Last',
    sub: 'Premium formwork & construction brand, live in Brisbane',
    scroll: 3800,
  },
  {
    src: 'https://detailing-ashen.vercel.app',
    preview: '/work-detailing.jpg',
    displayUrl: 'phantomdetailing.com.au',
    tag: 'Automotive',
    industry: 'Sample Build — Phantom Detailing',
    title: 'Precision · Protection · Perfection',
    sub: 'High-end detailing experience & conversion-focused site',
    scroll: 4800,
  },
  {
    src: 'https://noir-cafe-beige.vercel.app',
    preview: '/work-noir.jpg',
    displayUrl: 'noircafe.com.au',
    tag: 'Hospitality',
    industry: 'Sample Build — NOIR Café',
    title: 'Coffee · Matcha · Culture',
    sub: 'Award-worthy café brand & site',
    scroll: 4200,
  },
  {
    src: 'https://landscaping-azure.vercel.app',
    preview: '/work-verdant.jpg',
    displayUrl: 'verdantlandscaping.com.au',
    tag: 'Landscaping',
    industry: 'Sample Build — Verdant Landscaping',
    title: 'Inspired · By · Nature',
    sub: 'Premium landscaping brand & modern lead-generation site',
    scroll: 4600,
  },
  {
    src: 'https://n-two-theta-61.vercel.app',
    preview: null,
    displayUrl: 'Apexgym.com.au',
    tag: 'Gym',
    industry: 'Sample Build — Apex Gym',
    title: 'Strength · Performance · Recovery',
    sub: 'High-impact fitness brand & lead-generation site',
    scroll: 4400,
  },
  {
    src: '/meridian.html',
    preview: null,
    displayUrl: 'meridianproperty.com.au',
    tag: 'Real Estate',
    industry: 'Sample Build — Luxury Property',
    title: 'Property · Investment · Lifestyle',
    sub: 'Premium real estate agency experience',
    scroll: 4000,
  },
]

// Lead with Zantara; show three in the gallery.
const featuredBuilds = workItems.slice(0, 3)

const LOADER_TEXT = 'WILSON CREATIVE CO.'

/* ───────────────────────────── Components ───────────────────────────── */

const StatCounter = ({ target, label, suffix = '' }) => {
  const [display, setDisplay] = useState(target)
  const ref = useRef(null)

  useEffect(() => {
    setDisplay(0)
    const step = target / 55
    const io = new IntersectionObserver(
      entries => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        let current = 0
        const timer = setInterval(() => {
          current = Math.min(current + step, target)
          setDisplay(Math.round(current))
          if (current >= target) clearInterval(timer)
        }, 22)
      },
      { threshold: 0.5 }
    )
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [target])

  return (
    <div ref={ref}>
      <span className="hs-val">
        {display}
        {suffix}
      </span>
      <span className="hs-lbl">{label}</span>
    </div>
  )
}

/* ─────────────────────────────── App ─────────────────────────────── */

export default function App() {
  /* Loader */
  const [scrambled, setScrambled] = useState(LOADER_TEXT)
  const [loaderOut, setLoaderOut] = useState(false)
  const [loaderHidden, setLoaderHidden] = useState(false)

  /* Nav / scroll */
  const [navScrolled, setNavScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollProg, setScrollProg] = useState(0)
  const [showFCta, setShowFCta] = useState(false)

  /* Hero */
  const [heroSrc, setHeroSrc] = useState(undefined)

  /* Service modal */
  const [svcDetail, setSvcDetail] = useState(null)

  /* Quick modal */
  const [modal, setModal] = useState(null) // null | 'demo' | 'hosting' | 'project'
  const [modalForm, setModalForm] = useState({
    name: '',
    email: '',
    business: '',
    field: '',
    note: '',
  })
  const [modalStatus, setModalStatus] = useState('idle') // idle | sending | sent | error

  /* Gallery */
  const [gallery, setGallery] = useState(null) // null | 'web' | 'media'

  /* Refs */
  const heroVideoRef = useRef(null)
  const ptclRef = useRef(null)

  useLazyVideo()

  /* ── Hero autoplay ── */
  useEffect(() => {
    const v = heroVideoRef.current
    if (!v) return
    v.muted = true
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return
    const p = v.play?.()
    if (p && typeof p.catch === 'function') p.catch(() => {})
  }, [])

  /* ── Loader scramble animation ── */
  useEffect(() => {
    const POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#$@!%&*'
    const NON_SPACES = [...LOADER_TEXT].reduce((a, c, i) => (c !== ' ' ? [...a, i] : a), [])
    const start = Date.now()

    const iv = setInterval(() => {
      const locked = new Set(
        NON_SPACES.slice(0, Math.min(Math.floor((Date.now() - start) / 62), NON_SPACES.length))
      )
      setScrambled(
        [...LOADER_TEXT]
          .map((c, i) => {
            if (c === ' ') return ' '
            if (locked.has(i)) return c
            return POOL[Math.floor(Math.random() * POOL.length)]
          })
          .join('')
      )
      if (locked.size >= NON_SPACES.length) {
        clearInterval(iv)
        setScrambled(LOADER_TEXT)
      }
    }, 30)

    const t1 = setTimeout(() => setLoaderOut(true), 2600)
    const t2 = setTimeout(() => setLoaderHidden(true), 3300)
    return () => {
      clearInterval(iv)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  /* ── Scroll: nav state, progress bar, floating CTA ── */
  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY
      const h = document.documentElement.scrollHeight - window.innerHeight
      setNavScrolled(sy > 60)
      setScrollProg(h > 0 ? (sy / h) * 100 : 0)

      // Hide the floating CTA over the booking section — it covers the calendar
      const bk = document.getElementById('book')
      const bkInView = bk
        ? (() => {
            const r = bk.getBoundingClientRect()
            return r.top < window.innerHeight * 0.9 && r.bottom > 60
          })()
        : false
      setShowFCta(sy > window.innerHeight * 0.8 && !bkInView)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Hero source (lighter clip on mobile) ── */
  useEffect(() => {
    setHeroSrc(window.innerWidth <= 768 ? '/hero-drone-m.mp4' : '/hero-drone.mp4')
  }, [])

  /* ── Body scroll lock while mobile menu is open ── */
  useEffect(() => {
    if (menuOpen) {
      const y = window.scrollY
      document.body.style.position = 'fixed'
      document.body.style.top = `-${y}px`
      document.body.style.width = '100%'
      document.body.style.overflow = 'hidden'
    } else {
      const top = document.body.style.top
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      document.body.style.overflow = ''
      if (top) window.scrollTo(0, parseInt(top) * -1)
    }
    return () => {
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  /* ── Reveal-on-scroll ── */
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return
          e.target.classList.add('vi')
          io.unobserve(e.target)
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -4% 0px' }
    )
    document.querySelectorAll('.rv,.rl,.rr').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  /* ── Cursor tilt on .tilt elements ── */
  useEffect(() => {
    const handlers = []
    document.querySelectorAll('.tilt').forEach(el => {
      const onMove = e => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(6px)`
        el.style.transition = 'transform .05s'
      }
      const onLeave = () => {
        el.style.transform = 'perspective(900px) rotateY(0) rotateX(0) translateZ(0)'
        el.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)'
      }
      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseleave', onLeave)
      handlers.push({ el, onMove, onLeave })
    })
    return () => {
      handlers.forEach(({ el, onMove, onLeave }) => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  /* ── Background drifting-orb canvas ── */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ptclRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, frame
    let nodes = []

    // 5 large drifting orbs — each orbits a base position sinusoidally
    const CFG = [
      { xf: 0.15, yf: 0.82, r: 720, c: '197,164,74', a: 0.03 },
      { xf: 0.85, yf: 0.7, r: 580, c: '178,122,42', a: 0.024 },
      { xf: 0.5, yf: 0.96, r: 800, c: '215,182,88', a: 0.02 },
      { xf: 0.9, yf: 0.44, r: 500, c: '145,95,25', a: 0.016 },
      { xf: 0.22, yf: 0.64, r: 640, c: '200,152,58', a: 0.022 },
      { xf: 0.62, yf: 0.26, r: 520, c: '197,164,74', a: 0.012 },
    ]

    const init = () => {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W
      canvas.height = H
      nodes = CFG.map((n, i) => ({
        bx: W * n.xf,
        by: H * n.yf,
        phase: (i / CFG.length) * Math.PI * 2,
        orb: 80 + Math.random() * 110,
        spd: 0.00005 + Math.random() * 0.00012,
        r: n.r,
        c: n.c,
        a: n.a,
      }))
    }

    init()
    window.addEventListener('resize', init)

    const onScroll = () => {
      canvas.style.opacity = window.scrollY > window.innerHeight * 0.38 ? '1' : '0'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    let t = 0
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      t++
      for (const n of nodes) {
        const x = n.bx + Math.sin(t * n.spd + n.phase) * n.orb
        const y = n.by + Math.cos(t * n.spd * 0.7 + n.phase) * n.orb * 0.6
        const g = ctx.createRadialGradient(x, y, 0, x, y, n.r)
        g.addColorStop(0, `rgba(${n.c},${n.a})`)
        g.addColorStop(1, `rgba(${n.c},0)`)
        ctx.beginPath()
        ctx.arc(x, y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', init)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  /* ── Escape closes the service modal ── */
  useEffect(() => {
    if (!svcDetail) return
    const onKey = e => {
      if (e.key === 'Escape') closeSvc()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [svcDetail])

  /* ── Handlers ── */

  const scrollTo = (href, wasOpen = false) => {
    setMenuOpen(false)
    setTimeout(
      () => {
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      },
      wasOpen ? 320 : 0
    )
  }

  const handleNav = (e, href) => {
    e.preventDefault()
    scrollTo(href, menuOpen)
  }

  const openSvc = s => {
    setSvcDetail(s)
    document.body.style.overflow = 'hidden'
  }

  const closeSvc = () => {
    setSvcDetail(null)
    document.body.style.overflow = ''
  }

  const openGallery = type => {
    setGallery(type)
    document.body.style.overflow = 'hidden'
  }

  const closeGallery = () => {
    setGallery(null)
    document.body.style.overflow = ''
  }

  const openModal = type => {
    setModal(type)
    setModalStatus('idle')
    setModalForm({
      name: '',
      email: '',
      business: '',
      field: '',
      note:
        type === 'hosting'
          ? "Hi, I'm interested in your $25/month hosting — can you tell me more about what's included?"
          : '',
    })
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setModal(null)
    document.body.style.overflow = ''
  }

  const handleModalSubmit = async e => {
    e.preventDefault()
    setModalStatus('sending')
    try {
      const body =
        modal === 'demo'
          ? {
              name: modalForm.name,
              email: modalForm.email,
              business: modalForm.business,
              type: modalForm.field,
              message: 'Free Demo Request',
            }
          : modal === 'project'
          ? {
              name: modalForm.name,
              email: modalForm.email,
              business: modalForm
