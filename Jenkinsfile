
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

        stage('Build and Test') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'mysql-app-password',
                        variable: 'MYSQL_PASSWORD'
                    )
                ]) {
                    bat 'mvnw.cmd -B clean verify'
                }
            }
        }

        stage('Build Docker Images') {
            steps {
                bat '''
                    cd /d "%WORKSPACE%"
                    C:\\ProgramData\\Docker\\cli-plugins\\docker-compose.exe -f docker-compose.yml build
                '''
            }
        }

        stage('Deploy') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'mysql-app-password',
                        variable: 'MYSQL_PASSWORD'
                    ),
                    string(
                        credentialsId: 'mysql-root-password',
                        variable: 'MYSQL_ROOT_PASSWORD'
                    )
                ]) {
                    bat '''
                        cd /d "%WORKSPACE%"
                        C:\\ProgramData\\Docker\\cli-plugins\\docker-compose.exe -f docker-compose.yml up -d
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Build and deployment successful.'
        }

        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
