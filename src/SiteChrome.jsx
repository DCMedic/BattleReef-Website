import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import BrandLogo from './BrandLogo.jsx'

const links = [
  ['/brmc', 'BRMC'],
  ['/mobile', 'Mobile'],
  ['/marine-automation', 'Automation'],
  ['/research', 'Research'],
  ['/cybersecurity', 'Security'],
  ['/open-source', 'Open Source'],
  ['/about', 'About'],
  ['/contact', 'Collaborate'],
]

export function SiteHeader({ path = '/' }) {
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const header = useRef(null)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 1100px)')
    const reset = () => setOpen(false)
    media.addEventListener('change', reset)
    return () => media.removeEventListener('change', reset)
  }, [])
  useEffect(() => {
    if (!open) return
    const escape = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    const outside = event => {
      if (!header.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
    }
  }, [open])
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="site-header" ref={header}>
      <a className="brand brand-legacy" href="/" aria-label="BattleReef home" aria-current={path === '/' ? 'page' : undefined}>
        <BrandLogo loading="eager" sizes="180px" />
      </a>
      <button ref={button} className="menu-button" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(value => !value)}>
        {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>
      <nav id="primary-navigation" className={open ? 'nav nav-open' : 'nav'} aria-label="Primary navigation">
        {links.map(([href, label]) => <a key={href} href={href} className={href === '/contact' ? 'nav-cta' : undefined} aria-current={path === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </header>
  </>
}

const helpLinks = [['/mobile-support', 'Mobile support'], ['/mobile-privacy', 'Mobile privacy']]

export function SiteFooter() {
  return <footer>
    <div className="footer-brand"><a href="/" aria-label="BattleReef home"><BrandLogo sizes="180px" /></a><p>Marine automation · Cyber-physical systems · Research technology</p></div>
    <nav className="footer-links" aria-label="Footer navigation">
      {[...links, ...helpLinks].map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      <a href="https://github.com/DCMedic" target="_blank" rel="noreferrer">GitHub</a>
    </nav>
    <p className="copyright">© {new Date().getFullYear()} BattleReef, Ltd. All rights reserved.</p>
  </footer>
}
