# CI/CD Pipeline for Todo-List Application
This project demonstrates a complete CI/CD pipeline for deploying a Node.js Todo List application using:
GitHub for source control
GitHub Webhooks for automation trigger
Jenkins (Linux) for CI/CD
Docker for containerization
DockerHub for image registry
Kubernetes for orchestration
MySQL as database
# Architecture Overview
Developer → GitHub → Jenkins → Docker → DockerHub → Kubernetes → MySQL
## Technologies Used
- Node.js
- MySQL
- Jenkins
- Docker
- DockerHub
- Kubernetes
- GitHub Webhooks
- Linux
## CI/CD Workflow
1. Push code to GitHub
2. GitHub webhook triggers Jenkins
3. Jenkins builds Docker image
4. Image pushed to DockerHub
5. Kubernetes deploys updated container
## Environment variables are stored using:
- Kubernetes ConfigMap
- Kubernetes Secret
- Jenkins Credentials
# 📸 Project Screenshots
