import * as React from 'react'
import { StaticImage } from 'gatsby-plugin-image'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { Button, Card, Quote, SectionHeading } from '../components/ui'
import { pillars, stagesShort } from '../data/site'

function Newsletter() {
  const [signedUp, setSignedUp] = React.useState(false)

  return (
    <section className="container section section-last">
      <div className="newsletter">
        <div>
          <h2 className="newsletter__title">La lettre d’Ātman</h2>
          <p className="newsletter__text">
            Une fois par mois : les dates de stages, un texte court sur la pratique, et les
            places qui se libèrent dans les cours.
          </p>
        </div>
        <form
          className="newsletter__form"
          onSubmit={(event) => {
            event.preventDefault()
            setSignedUp(true)
          }}
        >
          <label className="sr-only" htmlFor="newsletter-email">
            Votre adresse email
          </label>
          <input
            className="newsletter__input"
            id="newsletter-email"
            type="email"
            required
            placeholder="votre@email.be"
          />
          <button className="newsletter__submit" type="submit">
            {signedUp ? 'Merci' : 'S’inscrire'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <Layout>
      <section className="ay-hero">
        {/* gatsby-plugin-image sets position on its own wrapper, so the
            full-bleed positioning lives on this container instead. */}
        <div className="ay-hero__media">
          <StaticImage
            src="../images/coquelicots.jpg"
            alt="Champ de coquelicots au lever du soleil"
            layout="fullWidth"
            loading="eager"
            placeholder="blurred"
          />
        </div>
        {/* The design stacks the scrim twice for a deeper falloff behind the type */}
        <div className="ay-hero__scrim" />
        <div className="ay-hero__scrim" />
        <div className="ay-hero__inner">
          <span className="eyebrow eyebrow-light">Yoga · Massage en conscience</span>
          <h1 className="display-1 ay-hero__title">Yoga et massage</h1>
          <p className="lead ay-hero__lead">
            Massages d’éveil psychocorporel et yoga pour retrouver une belle énergie de vie et
            l’harmonie, à Auderghem.
          </p>
          <div className="ay-hero__actions">
            <Button to="/reservation/">Réserver une séance</Button>
            <Button variant="inverse" to="/cours/">
              Voir les horaires
            </Button>
          </div>
        </div>
      </section>

      <section className="container-narrow section">
        <Quote size="lg" author="A. Van Lysebeth">
          Le yoga est plus un état d’esprit qu’un ensemble de techniques.
        </Quote>
      </section>

      <section className="container section">
        <SectionHeading eyebrow="La pratique" title="Trois manières de commencer" />
        <div className="grid-cards">
          {pillars.map((pillar) => (
            <Card key={pillar.path} to={pillar.path} padding="32px">
              <span className="card-kicker">{pillar.kicker}</span>
              <h3 className="card-title">{pillar.title}</h3>
              <p className="card-text">{pillar.desc}</p>
              <span className="card-cta">{pillar.cta}</span>
            </Card>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="panel split split-8515 split-center">
          <StaticImage
            className="img-round"
            src="../images/portrait-caroline.jpg"
            alt="Caroline Frémont"
            aspectRatio={0.9}
            placeholder="blurred"
          />
          <div>
            <SectionHeading eyebrow="Qui suis-je" title="Caroline Frémont" />
            <p style={{ margin: 0, fontSize: 'var(--fs-body-sm)', color: 'var(--olive-300)' }}>
              Professeure de yoga · Praticienne de massages
            </p>
            <p className="prose" style={{ marginTop: 20 }}>
              Ma première rencontre avec le yoga remonte à 1995, à Magdeburg. Depuis ce jour, la
              pratique m’accompagne comme un fil discret mais essentiel de ma vie. Formée à
              l’école Dhyana Formation à Bruxelles, je propose un yoga attentif, respectueux du
              rythme propre à chacune et chacun, et profondément ancré dans la conscience du
              souffle.
            </p>
            <div style={{ marginTop: 28 }}>
              <Button variant="secondary" to="/qui-suis-je/">
                Lire mon parcours
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <SectionHeading eyebrow="Stages" title="Prochaines dates" />
        <div className="grid-cards-lg">
          {stagesShort.map((stage) => (
            <Card key={stage.title} variant="outline" padding="24px">
              <div className="date-chip">
                <span className="date-chip__date">
                  <span className="date-chip__day">{stage.day}</span>
                  <span className="date-chip__month">{stage.month}</span>
                </span>
                <span>
                  <span
                    style={{
                      display: 'block',
                      fontSize: 'var(--fs-body)',
                      fontWeight: 'var(--fw-medium)',
                      color: 'var(--olive-900)',
                    }}
                  >
                    {stage.title}
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: 6,
                      fontSize: 'var(--fs-body-sm)',
                      lineHeight: 'var(--lh-body)',
                      color: 'var(--olive-700)',
                    }}
                  >
                    {stage.place}
                  </span>
                  <span
                    style={{
                      display: 'block',
                      marginTop: 8,
                      fontSize: 'var(--fs-caption)',
                      color: 'var(--olive-300)',
                    }}
                  >
                    {stage.meta}
                  </span>
                </span>
              </div>
            </Card>
          ))}
        </div>
        <div style={{ marginTop: 28 }}>
          <Button variant="secondary" size="sm" to="/stages/">
            Tous les stages
          </Button>
        </div>
      </section>

      <Newsletter />
    </Layout>
  )
}

export const Head = () => (
  <Seo
    pathname="/"
    description="Massages d’éveil psychocorporel et yoga pour retrouver une belle énergie de vie et l’harmonie, à Auderghem."
  />
)
