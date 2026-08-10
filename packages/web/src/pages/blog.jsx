import * as React from 'react'
import { graphql, Link } from 'gatsby'
import Layout from '../components/Layout'
import Seo from '../components/Seo'
import { SectionHeading } from '../components/ui'

export default function BlogPage({ data }) {
  const posts = data.allMdx.nodes

  return (
    <Layout>
      <div className="container page">
        <SectionHeading level={1} eyebrow="Blog" title="Notes de pratique" />
        <div className="post-list">
          {posts.map((post) => (
            <Link
              className="post-row"
              key={post.id}
              to={`/blog/${post.frontmatter.slug}/`}
              style={{ borderBottom: '1px solid var(--sand-300)' }}
            >
              <span className="post-row__date">{post.frontmatter.dateLabel}</span>
              <span>
                <span className="post-row__title">{post.frontmatter.title}</span>
                <span className="post-row__excerpt">{post.frontmatter.excerpt}</span>
              </span>
              <span className="post-row__time">{post.frontmatter.readTime}</span>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  )
}

export const query = graphql`
  query BlogIndex {
    allMdx(sort: { frontmatter: { date: DESC } }) {
      nodes {
        id
        frontmatter {
          title
          slug
          dateLabel
          readTime
          excerpt
        }
      }
    }
  }
`

export const Head = () => (
  <Seo
    title="Blog"
    pathname="/blog/"
    description="Notes de pratique de Caroline Frémont : le souffle, le Yoga Nidra, le toucher et la vie d’un cours de hatha yoga."
  />
)
