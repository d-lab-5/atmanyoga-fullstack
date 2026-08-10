const React = require('react')

/**
 * The design system pulled Cormorant Garamond and Jost in via an @import inside
 * its stylesheet, which blocks rendering until the CSS round-trip finishes.
 * Emitting real <link> tags with preconnect lets the fonts start downloading in
 * parallel with the stylesheet instead.
 */
exports.onRenderBody = ({ setHeadComponents, setHtmlAttributes }) => {
  setHtmlAttributes({ lang: 'fr' })

  setHeadComponents([
    <link key="gf-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />,
    <link
      key="gf-preconnect-static"
      rel="preconnect"
      href="https://fonts.gstatic.com"
      crossOrigin="anonymous"
    />,
    <link
      key="gf-stylesheet"
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap"
    />,
  ])
}
