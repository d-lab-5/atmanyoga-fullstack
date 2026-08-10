import * as React from 'react'
import { StaticImage } from 'gatsby-plugin-image'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { SectionHeading, Tag } from '../components/ui'
import { bio, bioTags, contact } from '../data/site'

export default function QuiSuisJePage() {
  return (
    <Layout>
      <div className="container page">
        <div className="split split-8020">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <StaticImage
              className="img-round"
              src="../images/volcan.jpg"
              alt="Caroline au pied du volcan"
              aspectRatio={0.75}
              placeholder="blurred"
            />
            <div className="panel">
              <p className="prose-sm" style={{ margin: 0 }}>
                {contact.abepy}.
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              level={1}
              eyebrow="Qui suis-je"
              title="Un chemin de pratique depuis 1995"
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
              {bio.map((entry) => (
                <div key={entry.title}>
                  <h2
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-body)',
                      fontSize: 'var(--fs-h4)',
                      fontWeight: 'var(--fw-medium)',
                      color: 'var(--olive-900)',
                    }}
                  >
                    {entry.title}
                  </h2>
                  <p className="prose" style={{ marginTop: 12, marginBottom: 0 }}>
                    {entry.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="tag-row" style={{ marginTop: 40 }}>
              {bioTags.map((label) => (
                <Tag key={label}>{label}</Tag>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export const Head = () => (
  <Seo
    title="Qui suis-je"
    pathname="/qui-suis-je/"
    description="Caroline Frémont, professeure de yoga formée à l’école Dhyana Formation et praticienne de massage en conscience à Auderghem."
  />
)
