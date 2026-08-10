import * as React from 'react'
import { StaticImage } from 'gatsby-plugin-image'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { Button, Card, PriceRow, Quote, SectionHeading } from '../components/ui'
import { massagePrices, massageSteps, contact } from '../data/site'

export default function MassagePage() {
  return (
    <Layout>
      <div className="container page">
        <SectionHeading
          level={1}
          eyebrow="Massages"
          title="Massage en conscience"
          lead="Massage bienveillant qui vous invite à relâcher les blocages musculaires, à laisser circuler l’énergie sur l’ensemble du corps, à libérer la respiration et à oser être pleinement soi."
        />

        <StaticImage
          className="img-round"
          src="../images/massage-room.jpg"
          alt="Le cabinet de massage"
          layout="fullWidth"
          aspectRatio={2.85}
          placeholder="blurred"
        />

        <div className="split split-1585" style={{ marginTop: 64 }}>
          <div>
            <h2 className="h2-display" style={{ marginBottom: 32 }}>
              Comment se déroule une séance ?
            </h2>
            <div className="steps">
              {massageSteps.map((step) => (
                <div className="step" key={step.n}>
                  <span className="step__num">{step.n}</span>
                  <div>
                    <h3 className="step__title">{step.title}</h3>
                    <p className="step__text">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="h2-display" style={{ margin: '64px 0 24px' }}>
              Conditions
            </h2>
            <p className="prose">
              Toute annulation est à communiquer au plus tard 24 heures avant le rendez-vous. En
              cas d’annulation le jour même, la moitié du montant de la séance est dû. En cas
              d’oubli, le montant total de la séance sera dû. Les abonnements sont payables en
              une fois à l’avance ou lors de la première séance ; ils sont valables 6 mois
              (3 massages) et 8 mois (5 massages) à partir de la date d’achat. Les bons cadeaux
              restent valables 1 an à partir de la date d’achat.
            </p>
            <p className="prose">
              Prévoir 90 minutes pour une séance, le temps de massage est de 60 minutes maximum.
              Massage à l’huile, non médical et non sexuel. Respect de la confidentialité.
            </p>
            <p className="prose">
              Le massage est à proscrire en cas de phlébite, thrombose, fièvre, traitements
              lourds, problèmes cardiaques, inflammation de la peau, début de grossesse (premier
              trimestre). Il sera à éviter en cas de maladie contagieuse ; en cas de maladie de
              la peau, veuillez consulter un généraliste ou un dermatologue afin d’éviter tout
              risque de contagion.
            </p>
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <Card padding="28px">
              <h3 className="h3-display" style={{ marginBottom: 8 }}>
                Tarifs
              </h3>
              {massagePrices.map((item) => (
                <PriceRow
                  key={item.name}
                  label={item.name}
                  detail={item.note}
                  price={item.price}
                />
              ))}
              <div style={{ marginTop: 24 }}>
                <Button fullWidth to="/reservation/?prestation=massage">
                  Réservez votre massage
                </Button>
              </div>
              <p className="note" style={{ margin: '16px 0 0' }}>
                {contact.massageAddress} — du lundi au samedi, uniquement sur rendez-vous.
              </p>
            </Card>

            <div className="panel">
              <Quote size="sm" author="Ariane">
                Sous les doigts de Caroline, en permanence à l’écoute de vos besoins, vous vous
                reconnectez à vous-même, à votre corps, à vos sensations, à votre respiration.
                Un moment précieux à s’offrir.
              </Quote>
            </div>
          </aside>
        </div>
      </div>
    </Layout>
  )
}

export const Head = () => (
  <Seo
    title="Massage en conscience"
    pathname="/massage/"
    description="Massage d’éveil psychocorporel à Auderghem : relâcher les blocages musculaires, libérer la respiration et retrouver la circulation de l’énergie."
  />
)
