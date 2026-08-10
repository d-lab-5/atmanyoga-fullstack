import * as React from 'react'
import { Link } from 'gatsby'
import { Button, Icon, IconButton } from './ui'
import { nav, contact } from '../data/site'
import logo from '../images/logo-atman.png'

/**
 * The prototype swapped between the wide and narrow header by measuring
 * window.innerWidth on every resize. That cannot run during SSR, so both
 * variants are rendered and CSS decides which is visible (see .ay-nav /
 * .ay-header__mobile in global.css).
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false)

  return (
    <header className="ay-header">
      <div className="ay-header__bar">
        <Link className="ay-brand" to="/" aria-label="Ātman Yoga — accueil">
          <img className="ay-brand__logo" src={logo} alt="" width="56" height="56" />
          <span className="ay-brand__text">
            <span className="ay-brand__name">Ātman Yoga</span>
            <span className="ay-brand__person">Caroline Frémont</span>
            <span className="eyebrow">Auderghem</span>
          </span>
        </Link>

        <nav className="ay-nav" aria-label="Navigation principale">
          {nav.map((item) => (
            <Link key={item.path} className="ay-nav__link" to={item.path}>
              {item.label}
            </Link>
          ))}
          <a className="ay-phone" href={contact.phoneHref}>
            <Icon name="phone" size={15} />
            {contact.phone}
          </a>
          <Button size="sm" to="/reservation/">
            Réservations
          </Button>
        </nav>

        <span className="ay-header__mobile">
          <Button size="sm" to="/reservation/">
            Réservations
          </Button>
          <IconButton
            name={menuOpen ? 'x' : 'menu'}
            label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            active={menuOpen}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          />
        </span>
      </div>

      {menuOpen ? (
        <div className="ay-menu-panel">
          <nav aria-label="Navigation mobile" style={{ display: 'grid', gap: 4 }}>
            {nav.map((item) => (
              <Link
                key={item.path}
                className="ay-menu-panel__link"
                to={item.path}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a className="ay-phone" href={contact.phoneHref} style={{ paddingTop: 8 }}>
            <Icon name="phone" size={15} />
            {contact.phone}
          </a>
        </div>
      ) : null}
    </header>
  )
}
