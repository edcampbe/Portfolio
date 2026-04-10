variable "namespace" {
  type = string
}
variable "image" {
  type = string
}
variable "postgres_host" {
  type = string
}
variable "postgres_password" {
  type      = string
  sensitive = true
}

resource "kubernetes_secret" "resume_service" {
  metadata {
    name      = "resume-service-secret"
    namespace = var.namespace
  }
  data = {
    POSTGRES_PASSWORD = var.postgres_password
  }
}

resource "kubernetes_deployment" "resume_service" {
  metadata {
    name      = "resume-service"
    namespace = var.namespace
    labels    = { app = "resume-service" }
  }
  spec {
    replicas = 1
    selector {
      match_labels = { app = "resume-service" }
    }
    template {
      metadata {
        labels = { app = "resume-service" }
      }
      spec {
        container {
          name              = "resume-service"
          image             = var.image
          image_pull_policy = "IfNotPresent"
          port {
            container_port = 8080
          }
          env {
            name  = "SPRING_DATASOURCE_URL"
            value = "jdbc:postgresql://${var.postgres_host}:5432/portfoliodb"
          }
          env {
            name  = "SPRING_DATASOURCE_USERNAME"
            value = "postgres"
          }
          env {
            name = "SPRING_DATASOURCE_PASSWORD"
            value_from {
              secret_key_ref {
                name = kubernetes_secret.resume_service.metadata[0].name
                key  = "POSTGRES_PASSWORD"
              }
            }
          }
          env {
            name  = "SPRING_JPA_HIBERNATE_DDL_AUTO"
            value = "update"
          }
          liveness_probe {
            http_get {
              path = "/actuator/health"
              port = 8080
            }
            initial_delay_seconds = 30
            period_seconds        = 20
          }
        }
      }
    }
  }
}

resource "kubernetes_service" "resume_service" {
  metadata {
    name      = "resume-service"
    namespace = var.namespace
  }
  spec {
    selector = { app = "resume-service" }
    port {
      port        = 80
      target_port = 8080
    }
    type = "ClusterIP"
  }
}
