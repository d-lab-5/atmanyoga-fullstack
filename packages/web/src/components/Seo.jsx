import * as React from 'react'
import { graphql, useStaticQuery } from 'gatsby'

/**
 * Rendered from each page's exported `Head`, using Gatsby 5's Head API — the
 * scaffold's react-helmet version was not in the dependency list and would not
 * have built.
 */
export default function Seo({ title, description, pathname, children }) {
  const { site } = useStaticQuery(graphql`
    query SeoMetadata {
      site {
        siteMetadata {
          title
          description
          siteUrl
          locale
        }
      }
    }
  `)

  const meta = site.siteMetadata
  const seo = {
    title: title ? `${title} — ${meta.title}` : `${meta.title} — Yoga et massage à Auderghem`,
    description: description || meta.description,
    url: `${meta.siteUrl}${pathname || ''}`,
  }

  return (
    <>
      <html lang={meta.locale} />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={seo.url} />

      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_BE" />
      <meta property="og:site_name" content={meta.title} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={seo.url} />
      <meta name="twitter:card" content="summary_large_image" />

      {children}
    </>
  )
}
