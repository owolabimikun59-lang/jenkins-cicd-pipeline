# Setup Process and Challenges

## Setup steps
1. Installed Jenkins with Homebrew: `brew install jenkins-lts`, then `brew services start jenkins-lts`
2. Opened http://localhost:8080 and unlocked Jenkins with the initial admin password
3. Installed the suggested plugins (includes Git and Pipeline)
4. Created a Secret text credential (ID: `deploy-token`)
5. Created a Pipeline job: "Pipeline script from SCM", Git, this repo URL, branch `main`, script path `Jenkinsfile`
6. Enabled "Poll SCM" and ran **Build Now**
7. Confirmed all stages (Checkout, Build, Test, Deploy) are green in the dashboard

## Challenges encountered
(Fill this in with the real problems you hit and how you fixed them.)

- Problem:
  Fix:
