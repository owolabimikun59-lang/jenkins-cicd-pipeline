// Declarative Pipeline: Checkout -> Build -> Test -> Deploy
pipeline {
    agent any

    environment {
        // Jenkins on macOS does not always inherit your shell PATH,
        // so add the usual Homebrew locations for node and npm.
        PATH = "/Users/mac/.nvm/versions/node/v20.20.2/bin:${env.PATH}:/opt/homebrew/bin:/usr/local/bin"
        STAGING_DIR = "${env.HOME}/jenkins-staging/jenkins-cicd-demo"
    }

    triggers {
        // Poll the Git repository every ~5 minutes for new commits
        pollSCM('H/5 * * * *')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'npm run build'
            }
        }

        stage('Test') {
            steps {
                // The pipeline fails here if any test fails
                sh 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                // Secret text credential stored in Jenkins (ID: deploy-token).
                // Jenkins masks its value in the console log.
                withCredentials([string(credentialsId: 'deploy-token', variable: 'DEPLOY_TOKEN')]) {
                    sh 'echo "Deploying with token of length ${#DEPLOY_TOKEN}"'
                }
                // Simulated deployment to a local staging folder
                sh '''
                    mkdir -p "$STAGING_DIR"
                    rm -rf "$STAGING_DIR"/*
                    cp -R dist/* "$STAGING_DIR"/
                    echo "Deployed to $STAGING_DIR"
                    ls -la "$STAGING_DIR"
                '''
                archiveArtifacts artifacts: 'dist/**', fingerprint: true
            }
        }
    }

    post {
        success { echo 'Pipeline finished successfully.' }
        failure { echo 'Pipeline failed. Check the console output.' }
    }
}
