import * as React from 'react'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { Button, SectionHeading } from '../components/ui'

export default function NotFoundPage() {
  return (
    <Layout>
      <div className="container page">
        <SectionHeading
          level={1}
          eyebrow="Erreur 404"
          title="Cette page n’existe pas"
          lead="Le lien que vous avez suivi ne mène nulle part — il a peut-être changé lors de la refonte du site."
        />
        <div className="actions">
          <Button to="/">Retour à l’accueil</Button>
          <Button variant="secondary" to="/cours/">
            Voir les cours
          </Button>
        </div>
      </div>
    </Layout>
  )
}

export const Head = () => <Seo title="Page introuvable" pathname="/404/" />
