# Jenkins CI/CD Pipeline Project

A small Node.js app with a Jenkins Declarative Pipeline (`Jenkinsfile`) that
checks out the code, builds it, runs automated tests and deploys to a local
staging folder.

## Pipeline stages
1. **Checkout**: Jenkins pulls the code from GitHub
2. **Build**: `npm run build` creates a `dist/` folder
3. **Test**: `npm test` runs unit tests; the pipeline fails if any test fails
4. **Deploy**: Uses a Jenkins credential (`deploy-token`), copies `dist/` to
   `~/jenkins-staging/jenkins-cicd-demo` (simulated deployment) and archives the artifacts

## Structure
```
src/          application code
test/         unit tests (Node built-in test runner)
scripts/      build script
docs/         setup notes and troubleshooting
screenshots/  evidence of the successful pipeline run
Jenkinsfile   pipeline definition
```

## Run locally
Requires Node.js 18 or newer.
```bash
npm run build
npm test
```

## Setup process
See [docs/setup-and-challenges.md](docs/setup-and-challenges.md).

## Triggers
The pipeline polls this repository every ~5 minutes (`pollSCM`), so new commits start a build automatically.
