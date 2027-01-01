pipeline {
    agent any

    tools {
        jdk 'Temurin-25'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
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

        stage('Verify Docker engine') {
            steps {
                withEnv(['DOCKER_HOST=npipe:////./pipe/dockerDesktopLinuxEngine']) {
                    bat 'C:/Users/Puttaraja/AppData/Local/Programs/DockerDesktop/resources/bin/docker.exe info --format "{{.ServerVersion}}"'
                }
            }
        }

        stage('Build Docker images') {
            steps {
                withCredentials([
                    string(credentialsId: 'mysql-app-password', variable: 'MYSQL_PASSWORD'),
                    string(credentialsId: 'mysql-root-password', variable: 'MYSQL_ROOT_PASSWORD')
                ]) {
                    withEnv(['DOCKER_HOST=npipe:////./pipe/dockerDesktopLinuxEngine']) {
                        bat 'C:/Users/Puttaraja/AppData/Local/Programs/DockerDesktop/resources/cli-plugins/docker-compose.exe -p automated-bug-tracking-system build backend'
                    }
                }
            }
        }

        stage('Deploy with Docker Compose') {
            steps {
                withCredentials([
                    string(credentialsId: 'mysql-app-password', variable: 'MYSQL_PASSWORD'),
                    string(credentialsId: 'mysql-root-password', variable: 'MYSQL_ROOT_PASSWORD')
                ]) {
                    withEnv(['DOCKER_HOST=npipe:////./pipe/dockerDesktopLinuxEngine']) {
                        bat 'C:/Users/Puttaraja/AppData/Local/Programs/DockerDesktop/resources/cli-plugins/docker-compose.exe -p automated-bug-tracking-system up -d'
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
