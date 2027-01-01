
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

            withCredentials([
                string(
                    credentialsId: 'slack-webhook-url',
                    variable: 'SLACK_WEBHOOK_URL'
                )
            ]) {
                bat '''
                    powershell -NoProfile -Command "$body = @{ text = 'SUCCESS: Jenkins build completed. Job: ' + $env:JOB_NAME + ' Build: #' + $env:BUILD_NUMBER + ' URL: ' + $env:BUILD_URL } | ConvertTo-Json -Compress; try { Invoke-RestMethod -Uri $env:SLACK_WEBHOOK_URL -Method Post -ContentType 'application/json' -Body $body -ErrorAction Stop; Write-Host 'Slack notification sent.' } catch { Write-Host 'Slack notification failed.' }"
                '''
            }
        }

        failure {
            echo 'Pipeline failed. Check the console output.'

            withCredentials([
                string(
                    credentialsId: 'slack-webhook-url',
                    variable: 'SLACK_WEBHOOK_URL'
                )
            ]) {
                bat '''
                    powershell -NoProfile -Command "$body = @{ text = 'FAILURE: Jenkins build failed. Job: ' + $env:JOB_NAME + ' Build: #' + $env:BUILD_NUMBER + ' URL: ' + $env:BUILD_URL } | ConvertTo-Json -Compress; try { Invoke-RestMethod -Uri $env:SLACK_WEBHOOK_URL -Method Post -ContentType 'application/json' -Body $body -ErrorAction Stop; Write-Host 'Slack notification sent.' } catch { Write-Host 'Slack notification failed.' }"
                '''
            }
        }
    }
}
