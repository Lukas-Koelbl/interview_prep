# Docker Image

## Build
docker build -t todo-app:v1 .

Änderung machen (bspw. im Titel der Website v2 schreiben)

docker build -t todo-app:v2 .

# Kubernetes

## Start cluster

```bash
minikube start
```
## Access Dashboard

```bash
minikube dashboard
```
## Deploy App

### Images in Kubernetes verfügbar machen

```bash
minikube image load todo-app:v1
minikube image load todo-app:v2
```
### Deployment erstellen und konfigurieren

```bash
kubectl create deployment todo-app --image=docker.io/library/todo-app:v1 --dry-run=client -o yaml | kubectl apply -f -
kubectl scale deployment todo-app --replicas=2
kubectl edit deployment todo-app
```
**ImagePullPolicy** von **Always** auf **IfNotPresent** ändern, da Kubernetes sonst versucht, das Image vom DockerHub zu ziehen.

**Strategy** für rolling update folgendermaßen editieren:

```yaml
strategy:
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
    type: RollingUpdate
```

This allows Kubernetes to create one additional Pod while ensuring that the two desired replicas remain available during the rollout.

### Deployment verfügbar machen

```bash
kubectl expose deployment todo-app --type=NodePort --port=3000
```
## Access App

```bash
minikube service todo-app
```
## Rolling Update

```bash
kubectl set image deployment/todo-app todo-app=docker.io/library/todo-app:v2
```
## Rollback

```bash
kubectl rollout undo deployment/todo-app
```