import * as React from 'react'
import { Link } from 'gatsby'
import { Icon } from './ui'
import { contact, footerLinks } from '../data/site'

export default function Footer() {
  return (
    <footer className="ay-footer">
      <div className="ay-footer__grid">
        <div className="ay-footer__brand">
          <span className="ay-footer__name">Ātman Yoga</span>
          <span className="ay-footer__tagline">
            Yoga et Massages à Auderghem
            <br />
            Caroline Frémont
          </span>
          <span className="ay-footer__note">{contact.abepy}</span>
        </div>

        <div className="ay-footer__contact">
          <span>
            <Icon name="phone" size={15} />
            <a href={contact.phoneHref}>{contact.phone}</a>
          </span>
          <span>
            <Icon name="mail" size={15} />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </span>
          <span style={{ alignItems: 'flex-start' }}>
            <Icon name="map-pin" size={15} style={{ marginTop: 4 }} />
            {contact.footerAddress}
          </span>
        </div>

        <div className="ay-footer__links">
          {footerLinks.map((link) => (
            <Link key={link.path} to={link.path}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="ay-footer__legal">©{new Date().getFullYear()} par Ātman Yoga.</div>
    </footer>
  )
}
