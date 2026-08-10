import * as React from 'react'
import { navigate } from 'gatsby'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { Button, Card, SectionHeading } from '../components/ui'
import { weekly } from '../data/site'

export default function CoursPage() {
  return (
    <Layout>
      <div className="container page">
        <SectionHeading
          level={1}
          eyebrow="Cours de yoga"
          title="Cours et ateliers"
          lead="Des cours pour toutes et tous, du yoga adapté à vos besoins au yoga plus dynamique, dans un cadre bienveillant et accueillant."
        />
        <p className="prose">
          Les cours hebdomadaires ont lieu Boulevard du Souverain 49, à Auderghem. La salle est
          entièrement équipée pour la pratique : tapis, blocs, coussins, traversins et sangles.
          Deux vestiaires sont à votre disposition.
        </p>

        <h2 className="h2-display" style={{ margin: '64px 0 24px' }}>
          Cours hebdomadaires
        </h2>
        <div className="sched">
          <div className="sched__head">
            <div>Jour</div>
            <div>Cours</div>
            <div>Horaire</div>
            <div>Abonnement</div>
            <div className="sched__cell-right">Places</div>
          </div>
          {weekly.map((session) => {
            const full = session.seats === 0
            return (
              <div className="sched__row" key={`${session.day}-${session.time}`}>
                <div className="sched__day">{session.day}</div>
                <div>
                  <div className="sched__name">{session.name}</div>
                  <div className="sched__note">{session.note}</div>
                </div>
                <div className="sched__mono">{session.time}</div>
                <div className="sched__mono">{session.price}</div>
                <div className="sched__cell-right">
                  <button
                    type="button"
                    className={`row-btn${full ? ' row-btn--full' : ''}`}
                    disabled={full}
                    onClick={() => navigate('/reservation/?prestation=hebdo')}
                  >
                    {full ? 'Complet' : `${session.seats} places`}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
        <p className="prose-sm" style={{ marginTop: 20 }}>
          Avec l’abonnement, la séance revient à 14 euros. En cas d’absence annoncée au moins
          24 h à l’avance, il est possible de rattraper la séance au cours du trimestre. Il est
          possible de rejoindre les cours à tout moment de l’année : le montant de l’abonnement
          est alors calculé au prorata des semaines restantes. Si vous nous rejoignez pour la
          première fois, merci de me contacter afin de faire connaissance et de vous assurer
          qu’il reste de la place.
        </p>

        <div className="grid-cards-md" style={{ marginTop: 64 }}>
          <Card padding="32px">
            <h3 className="h3-display">Cours à la demande</h3>
            <p className="prose" style={{ marginTop: 14, marginBottom: 0 }}>
              Vos horaires, vos disponibilités et vos besoins sont spécifiques. Vous préférez
              pratiquer seul·e ou avec vos ami·e·s : il est possible de créer un groupe privé,
              n’hésitez pas à prendre contact pour un cours adapté.
            </p>
            <p
              style={{
                margin: '18px 0 0',
                fontSize: 'var(--fs-body)',
                fontWeight: 'var(--fw-medium)',
                color: 'var(--olive-900)',
              }}
            >
              60 euros pour 1 heure de cours à Auderghem (1 personne)
            </p>
          </Card>
          <Card padding="32px">
            <h3 className="h3-display">Cours en entreprise</h3>
            <p className="prose" style={{ marginTop: 14, marginBottom: 0 }}>
              La pratique du yoga améliore l’écoute, la concentration, la capacité à prendre du
              recul et renforce la confiance en soi. Je me déplace directement dans vos locaux
              pour animer les séances.
            </p>
            <p
              style={{
                margin: '18px 0 0',
                fontSize: 'var(--fs-body-sm)',
                color: 'var(--olive-500)',
              }}
            >
              Ils me font déjà confiance : la Maison communale d’Auderghem, Résidence Belle
              Époque et Easyday.
            </p>
          </Card>
        </div>

        <div style={{ marginTop: 40 }}>
          <Button to="/reservation/">Réserver un cours</Button>
        </div>
      </div>
    </Layout>
  )
}

export const Head = () => (
  <Seo
    title="Cours et ateliers"
    pathname="/cours/"
    description="Cours hebdomadaires de hatha yoga, yoga doux et Yoga Nidra à Auderghem, ainsi que des cours à la demande et en entreprise."
  />
)
