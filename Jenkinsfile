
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

            withCredentials([
                string(credentialsId: 'slack-webhook-url', variable: 'SLACK_WEBHOOK_URL')
            ]) {
                bat '''
                    powershell -NoProfile -Command "$body = @{ text = 'SUCCESS: Jenkins pipeline completed. Job: ' + $env:JOB_NAME + ' Build: #' + $env:BUILD_NUMBER + ' URL: ' + $env:BUILD_URL } | ConvertTo-Json -Compress; try { Invoke-RestMethod -Uri $env:SLACK_WEBHOOK_URL -Method Post -ContentType 'application/json' -Body $body; Write-Host 'Slack notification sent.' } catch { Write-Host ('Slack notification failed: ' + $_.Exception.Message); if ($_.Exception.Response) { $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream()); $responseBody = $reader.ReadToEnd(); Write-Host ('Slack response body: ' + $responseBody); $reader.Close() } }"
                '''
            }
        }

        failure {
            echo 'Pipeline failed. Review the stage output above.'

            withCredentials([
                string(credentialsId: 'slack-webhook-url', variable: 'SLACK_WEBHOOK_URL')
            ]) {
                bat '''
                    powershell -NoProfile -Command "$body = @{ text = 'FAILURE: Jenkins pipeline failed. Job: ' + $env:JOB_NAME + ' Build: #' + $env:BUILD_NUMBER + ' URL: ' + $env:BUILD_URL } | ConvertTo-Json -Compress; try { Invoke-RestMethod -Uri $env:SLACK_WEBHOOK_URL -Method Post -ContentType 'application/json' -Body $body; Write-Host 'Slack notification sent.' } catch { Write-Host ('Slack notification failed: ' + $_.Exception.Message); if ($_.Exception.Response) { $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream()); $responseBody = $reader.ReadToEnd(); Write-Host ('Slack response body: ' + $responseBody); $reader.Close() } }"
                '''
            }
        }
    }
}
