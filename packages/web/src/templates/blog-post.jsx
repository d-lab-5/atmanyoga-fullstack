import * as React from 'react'
import { graphql } from 'gatsby'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { Button } from '../components/ui'

export default function BlogPostTemplate({ data, children }) {
  const post = data.mdx.frontmatter

  return (
    <Layout>
      <div className="container page">
        <article className="post-article">
          <Button variant="ghost" size="sm" to="/blog/">
            Tous les articles
          </Button>
          <p
            style={{
              margin: '32px 0 0',
              fontSize: 'var(--fs-caption)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--olive-300)',
            }}
          >
            {post.dateLabel} · {post.readTime}
          </p>
          <h1 className="display-2" style={{ marginTop: 12 }}>
            {post.title}
          </h1>
          <span className="post-article__rule" />
          <div className="post-body">{children}</div>
          <p style={{ margin: '40px 0 0', fontSize: 'var(--fs-body-sm)', color: 'var(--olive-300)' }}>
            Caroline Frémont
          </p>
        </article>
      </div>
    </Layout>
  )
}

export const query = graphql`
  query BlogPost($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        title
        slug
        dateLabel
        readTime
        excerpt
      }
    }
  }
`

export const Head = ({ data }) => (
  <Seo
    title={data.mdx.frontmatter.title}
    description={data.mdx.frontmatter.excerpt}
    pathname={`/blog/${data.mdx.frontmatter.slug}/`}
  >
    <meta property="og:type" content="article" />
  </Seo>
)
