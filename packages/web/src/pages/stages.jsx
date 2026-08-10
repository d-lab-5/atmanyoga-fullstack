import * as React from 'react'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { Button, Card, SectionHeading, Tag } from '../components/ui'
import { stages } from '../data/site'
import stageAveyron from '../images/stage-aveyron.jpg'
import volcan from '../images/volcan.jpg'

// Keyed by the filename stored in the data module so content stays data-driven
// while the imports remain static enough for the bundler.
const IMAGES = {
  'stage-aveyron.jpg': stageAveyron,
  'volcan.jpg': volcan,
}

export default function StagesPage() {
  const [interested, setInterested] = React.useState({})

  return (
    <Layout>
      <div className="container page">
        <SectionHeading
          level={1}
          eyebrow="Stages"
          title="Stages et retraites"
          lead="Quelques jours pour approfondir la pratique, loin du rythme habituel. Les places sont limitées et l’inscription se fait après un échange."
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {stages.map((stage) => {
            const done = !!interested[stage.id]
            return (
              <Card key={stage.id} padding="0">
                <div className="stage-card">
                  <div
                    className="stage-card__img"
                    role="img"
                    aria-label={stage.title}
                    style={{ backgroundImage: `url(${IMAGES[stage.image]})` }}
                  />
                  <div className="stage-card__body">
                    <span className="card-kicker">{stage.kicker}</span>
                    <h2 className="card-title">{stage.title}</h2>
                    <p className="prose" style={{ marginTop: 14, maxWidth: '60ch' }}>
                      {stage.desc}
                    </p>
                    <div className="tag-row" style={{ marginTop: 24 }}>
                      <Tag>{stage.dates}</Tag>
                      <Tag>{stage.place}</Tag>
                      <Tag>{stage.price}</Tag>
                    </div>
                    <div style={{ marginTop: 28 }}>
                      <Button
                        variant={done ? 'secondary' : 'primary'}
                        onClick={() =>
                          setInterested((prev) => ({ ...prev, [stage.id]: true }))
                        }
                      >
                        {done ? 'Demande envoyée' : 'Je suis intéressé·e'}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </Layout>
  )
}

export const Head = () => (
  <Seo
    title="Stages et retraites"
    pathname="/stages/"
    description="Retraites de yoga et stages de massage en conscience dans l’Aveyron : quelques jours pour approfondir la pratique, loin du rythme habituel."
  />
)
