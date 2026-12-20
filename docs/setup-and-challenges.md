# Setup Process and Challenges

## Environment
- MacBook Air (Intel), macOS
- Jenkins 2.580.3 (LTS), run from `jenkins.war`
- Amazon Corretto 21 (Java), Node.js v20.20.2 (installed with nvm)

## Setup steps
1. Installed Java: Amazon Corretto 21 (x64 macOS package), then checked it with `java -version`.
2. Downloaded `jenkins.war` from jenkins.io and started it with:
   `java -jar jenkins.war --httpPort=8080`
3. Opened http://localhost:8080, unlocked Jenkins with the initial admin password, installed the suggested plugins and created an admin user.
4. Created a **Secret text** credential with ID `deploy-token` (Manage Jenkins > Credentials > System > Global credentials).
5. Created a Pipeline job named `jenkins-cicd-pipeline`:
   - Definition: Pipeline script from SCM
   - SCM: Git, repository `https://github.com/owolabimikun59-lang/jenkins-cicd-pipeline.git`
   - Branch: `*/main`, script path: `Jenkinsfile`
6. Polling is configured in the `Jenkinsfile` (`pollSCM('H/5 * * * *')`) so new commits trigger builds.
7. Ran **Build Now**. Build #2 completed with Checkout, Build, Test and Deploy all green.

## Challenges encountered

| Problem | Cause | Fix |
|---|---|---|
| Homebrew would not install | The Mac has an Intel processor, and Homebrew no longer supports Intel Macs | Installed Java manually and ran Jenkins directly from `jenkins.war` |
| Wrong Java download | The Adoptium page showed the Apple Silicon (aarch64) build first | Used the x64 (Intel) Amazon Corretto 21 package instead |
| Build #1: `invalid refspec '+refs/heads/ main'` | A stray space in the Branch Specifier field | Re-created the job and typed the branch as `*/main` with no spaces |
| Build #1 failed in the Build stage: `Symbol not found ... node` | The `Jenkinsfile` put `/usr/local/bin` first on the PATH, which contains a Node binary that does not run on this Mac | Put the working nvm Node (`/Users/mac/.nvm/versions/node/v20.20.2/bin`) first on the PATH in the `Jenkinsfile`, committed and pushed |

## Result
Build #2 passed all stages: Checkout, Build (`npm run build`), Test (5 of 5 unit tests passing), and Deploy (simulated deployment to `~/jenkins-staging/jenkins-cicd-demo` and artifact archiving). See the `screenshots/` folder for evidence.
