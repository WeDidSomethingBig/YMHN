pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'dev', url: 'https://lab.ssafy.com/s13-webmobile2-sub1/S13P11A308.git'
            }
        }

        stage('Build Spring Boot') {
            steps {
                dir('backend') {
                    sh './gradlew clean build'
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    dockerImage = docker.build("backend-app:latest", "backend")
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                docker stop backend || true
                docker rm backend || true
                docker run -d --name backend -p 8081:8081 backend-app:latest
                '''
            }
        }
    }
}
