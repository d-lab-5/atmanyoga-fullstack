import * as React from 'react'
import Header from './Header'
import Footer from './Footer'
import '../styles/global.css'

export default function Layout({ children }) {
  return (
    <div className="ay-shell">
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <Header />
      <main className="ay-main" id="contenu">
        {children}
      </main>
      <Footer />
    </div>
  )
}
