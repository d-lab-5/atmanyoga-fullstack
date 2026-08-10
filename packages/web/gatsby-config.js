/**
 * Set GATSBY_SITE_URL in the Amplify branch environment so that the sitemap,
 * robots.txt and canonical URLs point at the right host per environment.
 */
const siteUrl = process.env.GATSBY_SITE_URL || 'https://atmanyoga.yoga'

module.exports = {
  siteMetadata: {
    title: 'Ātman Yoga',
    description:
      'Massages d’éveil psychocorporel et yoga pour retrouver une belle énergie de vie et l’harmonie, à Auderghem.',
    siteUrl,
    locale: 'fr',
  },
  plugins: [
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    {
      resolve: 'gatsby-plugin-mdx',
      options: {
        extensions: ['.mdx', '.md'],
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'blog',
        path: `${__dirname}/src/content/blog`,
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'images',
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: 'gatsby-plugin-sitemap',
      options: {
        // Kept out of the sitemap to match their noindex tags and robots.txt rules
        excludes: ['/espace-membre/', '/admin/', '/admin/*'],
      },
    },
    {
      resolve: 'gatsby-plugin-robots-txt',
      options: {
        host: siteUrl,
        sitemap: `${siteUrl}/sitemap-index.xml`,
        policy: [
          { userAgent: '*', allow: '/', disallow: ['/espace-membre', '/admin'] },
        ],
      },
    },
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Ātman Yoga',
        short_name: 'AtmanYoga',
        start_url: '/',
        background_color: '#F6F4EE',
        theme_color: '#CDED04',
        display: 'standalone',
        lang: 'fr',
        icon: 'src/images/logo-atman.png',
      },
    },
  ],
}
