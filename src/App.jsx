import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import { AppCtx } from './context'
import { GALLERY } from './data'
import Hero from './components/Hero'
import SearchCard from './components/SearchCard'
import WhyChoose from './components/WhyChoose'
import FourSteps from './components/FourSteps'
import Horoscope from './components/Horoscope'
import StoryCards from './components/StoryCards'
import Gallery from './components/Gallery'
import Profiles from './components/Profiles'
import Testimonial from './components/Testimonial'
import Footer from './components/Footer'
import Modal from './components/Modal'
import Lightbox from './components/Lightbox'

export default function App() {
  const [modal, setModal] = useState(null) // { type: 'auth' | 'compat' | 'gallery' | 'info', ... }
  const [lb, setLb] = useState(null) // lightbox index
  const [filter, setFilter] = useState(null) // null | 'all' | search values
  const [saved, setSaved] = useState([])
  const [toastText, setToastText] = useState('')
  const [toastOn, setToastOn] = useState(false)
  const timer = useRef()

  const toast = useCallback((text) => {
    setToastText(text)
    setToastOn(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToastOn(false), 2400)
  }, [])

  const go = useCallback((id) => {
    if (id === 'top') return window.scrollTo({ top: 0, behavior: 'smooth' })
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const step = useCallback((d) => setLb((i) => (i === null ? null : (i + d + GALLERY.length) % GALLERY.length)), [])

  const toggleSaved = (name) => {
    const on = !saved.includes(name)
    setSaved(on ? [...saved, name] : saved.filter((n) => n !== name))
    toast(on ? 'Added to shortlist' : 'Removed from shortlist')
  }

  const ctx = {
    toast, go, saved, toggleSaved, filter,
    openAuth: (tab = 'Register') => setModal({ type: 'auth', tab }),
    openCompat: () => setModal({ type: 'compat' }),
    openGallery: () => setModal({ type: 'gallery' }),
    openInfo: (key) => setModal({ type: 'info', key }),
    openLightbox: setLb,
    runSearch: (values) => { setFilter(values); go('profiles') },
    showAll: () => { setFilter('all'); go('profiles') },
  }

  // scroll-reveal for every .rv element
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target) }
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.rv').forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * 0.1 + 's'
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  // keyboard: Esc closes, arrows move in the lightbox
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setLb(null); setModal(null) }
      if (lb !== null && e.key === 'ArrowRight') step(1)
      if (lb !== null && e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [lb, step])

  return (
    <AppCtx.Provider value={ctx}>
      <Hero />
      <SearchCard />
      <WhyChoose />
      <FourSteps />
      <Horoscope />
      <StoryCards />
      <Gallery />
      <Profiles />
      <Testimonial />
      <Footer />
      {modal && <Modal modal={modal} onClose={() => setModal(null)} />}
      {lb !== null && <Lightbox index={lb} onClose={() => setLb(null)} onStep={step} />}
      <div id="ts" className={toastOn ? 'on' : ''}>{toastText}</div>
    </AppCtx.Provider>
  )
}
