import { Amplify } from 'aws-amplify'

/**
 * Configures Amplify for the client-only /admin/ route.
 *
 * Imported from gatsby-browser.js only — never from gatsby-ssr.js. The public
 * site is fully static and talks to no backend, so there is nothing to
 * configure during server rendering, and keeping it out of SSR means the build
 * cannot break on a missing or malformed outputs file.
 *
 * The plain JSON import is deliberate: `with { type: "json" }` is rejected by
 * Gatsby's Babel/webpack pipeline.
 */
let configured = false

export function configureAmplify() {
  if (configured) return true
  try {
    // eslint-disable-next-line global-require
    const outputs = require('../amplify_outputs.json')
    Amplify.configure(outputs)
    configured = true
    return true
  } catch {
    // Generated at deploy time by `ampx pipeline-deploy` / `ampx sandbox`, so
    // it is absent on a fresh checkout. The public site does not need it; only
    // /admin/ does, and it renders a clear message instead of crashing.
    return false
  }
}

export function isConfigured() {
  return configured
}
