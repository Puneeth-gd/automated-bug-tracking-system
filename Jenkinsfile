pipeline {
    agent any

    tools {
        jdk 'Temurin-25'
    }

    options {
        timestamps()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build and test') {
            steps {
                bat 'mvnw.cmd -B clean verify'
            }
        }

        stage('Build Docker images') {
            steps {
                withEnv(['PATH+DOCKER=C:/Users/Puttaraja/AppData/Local/Programs/DockerDesktop/resources/bin;C:/Users/Puttaraja/AppData/Local/Programs/DockerDesktop/resources/cli-plugins']) {
                    bat 'docker compose build backend'
                }
            }
        }

        stage('Deploy with Docker Compose') {
            steps {
                withEnv(['PATH+DOCKER=C:/Users/Puttaraja/AppData/Local/Programs/DockerDesktop/resources/bin;C:/Users/Puttaraja/AppData/Local/Programs/DockerDesktop/resources/cli-plugins']) {
                    withCredentials([
                        string(credentialsId: 'mysql-app-password', variable: 'MYSQL_PASSWORD'),
                        string(credentialsId: 'mysql-root-password', variable: 'MYSQL_ROOT_PASSWORD')
                    ]) {
                        bat 'docker compose up -d'
                    }
                }
            }
        }
    }

    post {
        success {
            echo 'Build, tests, image creation, and deployment completed successfully.'
        }
        failure {
            echo 'Pipeline failed. Review the stage output above.'
        }
    }
}
