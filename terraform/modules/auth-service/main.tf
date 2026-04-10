variable "namespace" {
  type = string
}
variable "image" {
  type = string
}
variable "jwt_secret" {
  type      = string
  sensitive = true
}
variable "redis_host" {
  type = string
}
variable "redis_password" {
  type      = string
  sensitive = true
}

resource "kubernetes_secret" "auth" {
  metadata {
    name      = "auth-service-secret"
    namespace = var.namespace
  }
  data = {
    JWT_SECRET     = var.jwt_secret
    REDIS_PASSWORD = var.redis_password
  }
}

resource "kubernetes_deployment" "auth_service" {
  metadata {
    name      = "auth-service"
    namespace = var.namespace
    labels    = { app = "auth-service" }
  }
  spec {
    replicas = 1
    selector {
      match_labels = { app = "auth-service" }
    }
    template {
      metadata {
        labels = { app = "auth-service" }
      }
      spec {
        container {
          name              = "auth-service"
          image             = var.image
          image_pull_policy = "IfNotPresent"
          port {
            container_port = 3001
          }
          env {
            name  = "PORT"
            value = "3001"
          }
          env {
            name  = "REDIS_HOST"
            value = var.redis_host
          }
          env {
            name = "REDIS_PASSWORD"
            value_from {
              secret_key_ref {
                name = kubernetes_secret.auth.metadata[0].name
                key  = "REDIS_PASSWORD"
              }
            }
          }
          env {
            name = "JWT_SECRET"
            value_from {
              secret_key_ref {
                name = kubernetes_secret.auth.metadata[0].name
                key  = "JWT_SECRET"
              }
            }
          }
          env {
            name  = "ADMIN_USERNAME"
            value = "edward"
          }
          env {
            name  = "ADMIN_PASSWORD"
            value = "changeme"
          }
          liveness_probe {
            http_get {
              path = "/auth/health"
              port = 3001
            }
            initial_delay_seconds = 15
            period_seconds        = 20
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "auth_service" {
  metadata {
    name      = "auth-service"
    namespace = var.namespace
  }
  spec {
    selector = { app = "auth-service" }
    port {
      port        = 80
      target_port = 3001
    }
    type = "ClusterIP"
  }
}
