# Atman Yoga — Monorepo (Gatsby + Amplify Gen2)

This repository is organized as a monorepo using npm workspaces. It contains the frontend (Gatsby) under packages/web and a placeholder Amplify backend under amplify/.

Quick start (local)
1. Install dependencies at repo root: npm ci
2. Develop the web app: npm run dev:web
3. Build the web app: npm run build:web

Amplify (Gen2) notes
- The Amplify backend artifacts live under amplify/ at the repository root so Amplify Console can detect and manage backend environments.
- The Amplify Console should be connected to the repository root. Configure the frontend "base directory" to packages/web and the build settings will use amplify.yml at the repo root.

Stage branch contents
- packages/web: Gatsby frontend scaffold
- amplify/: placeholder for Amplify backend artifacts

Next steps
- Import the Claude artifact content into packages/web/src/pages and packages/web/src/images (upload artifact here or provide access)
- Connect the stage branch to an Amplify app and set the frontend base directory to packages/web
