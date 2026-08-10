import * as React from 'react'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { Badge, Button, Card, Input, SectionHeading } from '../components/ui'
import { memberPerks, memberSessions, plans, videos } from '../data/site'
import coquelicots from '../images/coquelicots.jpg'
import yogaMat from '../images/yoga-mat.jpg'
import volcan from '../images/volcan.jpg'
import massageRoom from '../images/massage-room.jpg'

const IMAGES = {
  'coquelicots.jpg': coquelicots,
  'yoga-mat.jpg': yogaMat,
  'volcan.jpg': volcan,
  'massage-room.jpg': massageRoom,
}

const TOTAL_SESSIONS = 10

/**
 * A front-end mock of the member area, matching the design. Authentication is
 * not wired up yet — this is the screen Amplify Auth (Cognito) will back once
 * the backend is added; see the README.
 */
function Dashboard({ onLogout }) {
  const [absences, setAbsences] = React.useState({})
  const [plan, setPlan] = React.useState('10')

  const absent = Object.values(absences).filter(Boolean).length
  const used = 6 - absent
  const progress = `${used * 10}%`

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 24,
          flexWrap: 'wrap',
          marginBottom: 40,
        }}
      >
        <SectionHeading
          level={1}
          eyebrow="Espace membre"
          title="Bonjour Élodie"
          style={{ marginBottom: 0 }}
        />
        <span style={{ marginLeft: 'auto' }}>
          <Button variant="ghost" size="sm" onClick={onLogout}>
            Se déconnecter
          </Button>
        </span>
      </div>

      <div className="split split-1373">
        <Card padding="40px">
          <div className="flex-baseline">
            <h2 className="h2-display">Abonnement mercredi 18h00</h2>
            <Badge tone="success">Actif</Badge>
          </div>
          <p style={{ margin: '10px 0 0', fontSize: 'var(--fs-body-sm)', color: 'var(--olive-300)' }}>
            10 séances · 140 euros · jusqu’au 1er/07
          </p>

          <div style={{ marginTop: 28 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 'var(--fs-body-sm)',
                color: 'var(--olive-700)',
              }}
            >
              <span>{used} séances utilisées</span>
              <span>{TOTAL_SESSIONS - used} restantes</span>
            </div>
            <div className="progress">
              <div className="progress__bar" style={{ width: progress }} />
            </div>
          </div>

          <h3 className="eyebrow" style={{ margin: '40px 0 0' }}>
            Vos prochaines séances
          </h3>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column' }}>
            {memberSessions.map((date, index) => {
              const off = !!absences[date]
              return (
                <div className="session-row" key={date}>
                  <div>
                    <div style={{ fontSize: 'var(--fs-body)', color: 'var(--olive-900)' }}>
                      {date}
                    </div>
                    <div
                      style={{
                        fontSize: 'var(--fs-caption)',
                        color: 'var(--olive-300)',
                        marginTop: 2,
                      }}
                    >
                      {off
                        ? 'Rattrapage possible ce trimestre'
                        : index === 0
                          ? 'Prochaine séance'
                          : 'Inscrite'}
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 'var(--fs-body-sm)',
                      color: off ? 'var(--status-warning)' : 'var(--status-success)',
                    }}
                  >
                    {off ? 'Absence signalée' : 'Confirmée'}
                  </div>
                  <div className="session-row__right">
                    <button
                      type="button"
                      className={`row-btn ${off ? 'row-btn--active' : 'row-btn--quiet'}`}
                      onClick={() =>
                        setAbsences((prev) => ({ ...prev, [date]: !prev[date] }))
                      }
                    >
                      {off ? 'Annuler l’absence' : 'Signaler une absence'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="note" style={{ margin: '20px 0 0' }}>
            Une absence signalée au moins 24 heures à l’avance ouvre un droit de rattrapage dans
            le trimestre.
          </p>
        </Card>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="panel" style={{ padding: 28 }}>
            <h2 className="eyebrow" style={{ margin: 0 }}>
              Formule
            </h2>
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {plans.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={`plan-btn${plan === item.id ? ' plan-btn--on' : ''}`}
                  aria-pressed={plan === item.id}
                  onClick={() => setPlan(item.id)}
                >
                  <span className="plan-btn__row">
                    <span className="plan-btn__name">{item.name}</span>
                    <span className="plan-btn__price">{item.price}</span>
                  </span>
                  <span className="plan-btn__note">{item.note}</span>
                </button>
              ))}
            </div>
            <p className="note" style={{ margin: '18px 0 0' }}>
              {plan === '10'
                ? 'Formule en cours jusqu’au 1er/07.'
                : 'Changement pris en compte au prochain trimestre — je vous confirme par email.'}
            </p>
          </div>

          <Card variant="outline" padding="28px">
            <h2 className="eyebrow" style={{ margin: 0 }}>
              Vos inscriptions
            </h2>
            <p className="h3-display" style={{ marginTop: 16 }}>
              Retraite dans l’Aveyron
            </p>
            <p style={{ margin: '8px 0 0', fontSize: 'var(--fs-body-sm)', color: 'var(--olive-700)' }}>
              15 – 20/06 2026 · acompte à régler par virement
            </p>
            <p className="note" style={{ margin: '16px 0 0' }}>
              Aucun paiement en ligne. Vous recevrez les coordonnées bancaires par email.
            </p>
          </Card>
        </aside>
      </div>

      <section style={{ marginTop: 64 }}>
        <SectionHeading eyebrow="Réservé aux membres" title="Pratiquer chez soi" />
        <div className="grid-cards-sm">
          {videos.map((video) => (
            <Card key={video.title} padding="0" interactive>
              <div
                className="video-thumb"
                role="img"
                aria-label={video.title}
                style={{ backgroundImage: `url(${IMAGES[video.image]})` }}
              />
              <div style={{ padding: '20px 22px 26px' }}>
                <span className="card-kicker">{video.kind}</span>
                <h3
                  style={{
                    margin: '10px 0 0',
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--fs-body)',
                    fontWeight: 'var(--fw-medium)',
                    lineHeight: 1.4,
                    color: 'var(--olive-900)',
                  }}
                >
                  {video.title}
                </h3>
                <p
                  className="mono"
                  style={{
                    margin: '8px 0 0',
                    fontSize: 'var(--fs-caption)',
                    color: 'var(--olive-300)',
                  }}
                >
                  {video.meta}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}

function LoginForm({ onLogin }) {
  return (
    <div className="login-card">
      <div className="login-card__aside">
        {/* Semantically the page's h1, kept at h2 size to match the design */}
        <SectionHeading
          level={1}
          className="section-heading--size-h2"
          eyebrow="Espace membre"
          title="Se connecter"
        />
        <p className="prose" style={{ margin: 0 }}>
          Votre abonnement, vos séances à rattraper, les enregistrements de Yoga Nidra et vos
          inscriptions aux stages.
        </p>
        <ul className="perks">
          {memberPerks.map((perk) => (
            <li key={perk}>{perk}</li>
          ))}
        </ul>
      </div>

      <form
        className="login-card__form"
        onSubmit={(event) => {
          event.preventDefault()
          onLogin()
        }}
      >
        <Input label="Email" name="email" type="email" required placeholder="votre@email.be" />
        <Input
          label="Mot de passe"
          name="password"
          type="password"
          required
          placeholder="Votre mot de passe"
        />
        <Button type="submit" fullWidth>
          Se connecter
        </Button>
        <span className="divider">
          <span>ou</span>
        </span>
        <Button variant="secondary" fullWidth onClick={onLogin}>
          Continuer avec Google
        </Button>
        <p className="note" style={{ margin: 0 }}>
          Pas encore de compte ? Il est créé lors de votre première réservation.
        </p>
      </form>
    </div>
  )
}

export default function EspaceMembrePage() {
  const [user, setUser] = React.useState(null)

  return (
    <Layout>
      <div className="container page">
        {user ? (
          <Dashboard onLogout={() => setUser(null)} />
        ) : (
          <LoginForm onLogin={() => setUser('Élodie')} />
        )}
      </div>
    </Layout>
  )
}

export const Head = () => (
  <Seo
    title="Espace membre"
    pathname="/espace-membre/"
    description="Suivez votre abonnement, signalez une absence et retrouvez les enregistrements de Yoga Nidra réservés aux membres."
  >
    <meta name="robots" content="noindex" />
  </Seo>
)
