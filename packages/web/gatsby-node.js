const path = require('path')

/**
 * /admin/ is a client-only route: its sub-views (post editor, asset library)
 * are resolved in the browser, so there are no pages to pre-render for them.
 */
exports.onCreatePage = ({ page, actions }) => {
  if (page.path.match(/^\/admin/)) {
    actions.createPage({ ...page, matchPath: '/admin/*' })
  }
}

exports.createPages = async ({ actions, graphql, reporter }) => {
  const { createPage } = actions

  const result = await graphql(`
    query AllBlogPosts {
      allMdx {
        nodes {
          id
          frontmatter {
            slug
          }
          internal {
            contentFilePath
          }
        }
      }
    }
  `)

  if (result.errors) {
    reporter.panicOnBuild('Failed to load blog posts', result.errors)
    return
  }

  const template = path.resolve('./src/templates/blog-post.jsx')

  result.data.allMdx.nodes.forEach((node) => {
    if (!node.frontmatter.slug) {
      reporter.warn(`Skipping MDX file without a slug: ${node.internal.contentFilePath}`)
      return
    }

    createPage({
      path: `/blog/${node.frontmatter.slug}/`,
      // gatsby-plugin-mdx v5 needs the MDX file appended to the template path
      component: `${template}?__contentFilePath=${node.internal.contentFilePath}`,
      context: { id: node.id },
    })
  })
}
