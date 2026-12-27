import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import './expansion.css'
import './pages.css'
import './authority.css'
import './brand-system.css'
import './production-hardening.css'
import './design-refinements.css'
import './product-development.css'

const rawPath = window.location.pathname.replace(/\/+$/, '') || '/'
const authorityPaths = new Set(['/brmc', '/research', '/cybersecurity', '/contact'])

async function renderSite() {
  let content

  if (rawPath === '/') {
    content = <App />
  } else {
    const sitePagesModule = await import('./SitePages.jsx')

    const SitePage = sitePagesModule.SitePage
    let authority = null

    if (authorityPaths.has(rawPath)) {
      const authorityModule = await import('./AuthorityEnhancements.jsx')
      const AuthorityEnhancements = authorityModule.default
      authority = <AuthorityEnhancements path={rawPath} />
    }

    content = <SitePage path={rawPath} authority={authority}/>
  }

  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>{content}</React.StrictMode>,
  )
}

renderSite()
