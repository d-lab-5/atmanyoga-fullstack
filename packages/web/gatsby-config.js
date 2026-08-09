module.exports = {
  siteMetadata: {
    title: 'Atman Yoga',
    description: 'Nextgen www.atmanyoga.yoga site - staging',
    siteUrl: 'https://atmanyoga.yoga'
  },
  plugins: [
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    {
      resolve: 'gatsby-plugin-mdx',
      options: {
        extensions: ['.mdx', '.md']
      }
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'pages',
        path: `${__dirname}/src/pages/`
      }
    },
    'gatsby-plugin-sitemap',
    {
      resolve: 'gatsby-plugin-robots-txt',
      options: {
        policy: [{ userAgent: '*', allow: '/' }]
      }
    },
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Atman Yoga',
        short_name: 'AtmanYoga',
        start_url: '/',
        background_color: '#ffffff',
        theme_color: '#663399',
        display: 'standalone'
      }
    }
  ]
};
