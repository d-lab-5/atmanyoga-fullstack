# Atman Yoga — Gatsby + Amplify (staging)

This branch (stage) contains a scaffolded Gatsby site intended for staging and migration from the existing Wix site: https://www.atmanyoga.yoga/

What I added
- Gatsby scaffold: package.json, gatsby-config.js, gatsby-node.js
- Basic pages: index, about, contact
- Basic components: Header, Footer, Layout, SEO
- Amplify Gen2 build spec (amplify.yml)

What I did NOT import
- I could not access the Claude artifact URL directly from the runner. Please upload the artifact files (or paste them) so I can import pages/assets into the repository root.

How to use (local)
1. Install dependencies: npm install
2. Run locally: npm run develop
3. Build: npm run build

Amplify (you will connect)
- In the Amplify Console, connect the repository `d-lab-5/atmanyoga-fullstack` and branch `stage`.
- Amplify will use amplify.yml at the repo root to build and deploy the Gatsby site to a staging environment.

Next steps I can do for you
- Import the Claude artifact content into the repo (you can upload it here or provide access to the artifact).
- Crawl the live Wix site and convert pages to MDX automatically (requires confirmation).
- Open a PR from stage -> main with the scaffold and imported content once ready.

Branch protection / reviewers
- You requested branch protection. Please tell me the reviewer teams or users to require; I cannot set branch protection from here without additional permissions.
