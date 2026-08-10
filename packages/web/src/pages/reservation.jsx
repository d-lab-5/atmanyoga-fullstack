import * as React from 'react'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { Button, Card, Input, SectionHeading, Textarea } from '../components/ui'
import { services, slots as SLOTS } from '../data/site'

const STEP_LABELS = ['Prestation', 'Créneau', 'Confirmation']

export default function ReservationPage() {
  const [service, setService] = React.useState(null)
  const [slot, setSlot] = React.useState(null)
  const [done, setDone] = React.useState(false)

  // Applied after mount rather than during render: the server has no query
  // string, so seeding state from it directly would cause a hydration mismatch.
  React.useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('prestation')
    if (requested && services.some((s) => s.id === requested)) {
      setService(requested)
    }
  }, [])

  const picked = services.find((s) => s.id === service) || null
  const current = done ? 4 : slot ? 3 : service ? 2 : 1

  const reset = () => {
    setService(null)
    setSlot(null)
    setDone(false)
  }

  return (
    <Layout>
      <div className="container page">
        <SectionHeading level={1} eyebrow="Réservations" title="Réserver" />

        <ol className="book-steps" style={{ listStyle: 'none', padding: 0 }}>
          {STEP_LABELS.map((label, index) => {
            const n = index + 1
            const on = n <= current
            const cls = [
              'book-step',
              on ? 'book-step--on' : '',
              n === current ? 'book-step--current' : '',
            ]
              .filter(Boolean)
              .join(' ')
            return (
              <li className={cls} key={label} aria-current={n === current ? 'step' : undefined}>
                <span className="book-step__num">{n}</span>
                {label}
              </li>
            )
          })}
        </ol>

        {/* Step 1 — choose a service */}
        {!service && !done ? (
          <div className="grid-cards-sm">
            {services.map((item) => (
              <Card key={item.id} padding="28px" onClick={() => setService(item.id)}>
                <span className="card-kicker">{item.kicker}</span>
                <h2 className="h3-display" style={{ marginTop: 14 }}>
                  {item.name}
                </h2>
                <p
                  style={{
                    margin: '10px 0 18px',
                    fontSize: 'var(--fs-body-sm)',
                    lineHeight: 'var(--lh-body)',
                    color: 'var(--olive-700)',
                  }}
                >
                  {item.desc}
                </p>
                <span
                  className="mono"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 'var(--fs-body-sm)',
                    color: 'var(--olive-700)',
                  }}
                >
                  <span>{item.duration}</span>
                  <span>{item.price}</span>
                </span>
              </Card>
            ))}
          </div>
        ) : null}

        {/* Step 2 — choose a slot */}
        {service && !slot && !done ? (
          <div>
            <div className="flex-baseline">
              <h2 className="h2-display">{picked.name}</h2>
              <Button variant="ghost" size="sm" onClick={reset}>
                Changer
              </Button>
            </div>
            <div className="slot-grid">
              {(SLOTS[service] || []).map(([day, time, free]) => (
                <button
                  type="button"
                  className="slot"
                  key={`${day}-${time}`}
                  disabled={!free}
                  onClick={() => setSlot(`${day} · ${time}`)}
                >
                  <span className="slot__day">{day}</span>
                  <span className="slot__time">{time}</span>
                  <span className="slot__status">{free ? 'Disponible' : 'Complet'}</span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* Step 3 — contact details */}
        {slot && !done ? (
          <div className="split split-1080">
            <form
              className="book-form"
              onSubmit={(event) => {
                event.preventDefault()
                setDone(true)
              }}
            >
              <h2 className="h2-display">Vos coordonnées</h2>
              <Input label="Nom" name="nom" required placeholder="Prénom et nom" />
              <Input
                label="Email"
                name="email"
                type="email"
                required
                placeholder="votre@email.be"
              />
              <Textarea
                label="Première fois ? Dites-m’en un mot"
                name="message"
                rows={4}
                placeholder="Votre pratique actuelle, ce que vous cherchez…"
              />
              <div>
                <Button type="submit">Confirmer la demande</Button>
              </div>
              <p className="note" style={{ margin: 0 }}>
                Aucun paiement en ligne : le règlement se fait sur place ou par virement après
                confirmation.
              </p>
            </form>

            <aside className="panel">
              <span className="eyebrow">Votre réservation</span>
              <p
                style={{
                  margin: '18px 0 0',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--fs-h2)',
                  lineHeight: 'var(--lh-heading)',
                  color: 'var(--olive-900)',
                }}
              >
                {picked.name}
              </p>
              <p style={{ margin: '8px 0 0', color: 'var(--olive-700)' }}>{slot}</p>
              <p className="mono" style={{ margin: '24px 0 0', fontSize: 'var(--fs-body-sm)' }}>
                {picked.duration} · {picked.price}
              </p>
              <div style={{ marginTop: 24 }}>
                <Button variant="ghost" size="sm" onClick={reset}>
                  Recommencer
                </Button>
              </div>
            </aside>
          </div>
        ) : null}

        {/* Step 4 — confirmation */}
        {done ? (
          <div className="panel-inverse" style={{ maxWidth: '64ch', padding: 48 }}>
            <h2 className="display-2" style={{ color: 'var(--sand-050)' }}>
              C’est noté, merci.
            </h2>
            <p
              style={{
                margin: '18px 0 0',
                fontSize: 'var(--fs-body)',
                lineHeight: 'var(--lh-body)',
                color: 'var(--olive-100)',
              }}
            >
              Je vous réponds dans les 24 heures pour confirmer {slot}. Si c’est votre première
              venue, nous prendrons un moment pour faire connaissance avant la séance.
            </p>
            <div style={{ marginTop: 32 }}>
              <Button variant="inverse" onClick={reset}>
                Réserver autre chose
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </Layout>
  )
}

export const Head = () => (
  <Seo
    title="Réserver"
    pathname="/reservation/"
    description="Réservez un cours d’essai, un cours hebdomadaire, un massage en conscience ou un cours à la demande à Auderghem."
  />
)
