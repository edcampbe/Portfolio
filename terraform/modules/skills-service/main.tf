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

locals {
  svc_name    = "skills-service"
  port        = 8080
  context_path = "/skills"
}

resource "kubernetes_secret" "skills_service" {
  metadata {
    name      = "skills-service-secret"
    namespace = var.namespace
  }
  data = {
    POSTGRES_PASSWORD = var.postgres_password
  }
}

resource "kubernetes_deployment" "skills_service" {
  metadata {
    name      = "skills-service"
    namespace = var.namespace
    labels    = { app = "skills-service" }
  }
  spec {
    replicas = 1
    selector {
      match_labels = { app = "skills-service" }
    }
    template {
      metadata {
        labels = { app = "skills-service" }
      }
      spec {
        container {
          name              = "skills-service"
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
                name = kubernetes_secret.skills_service.metadata[0].name
                key  = "POSTGRES_PASSWORD"
              }
            }
          }
          env {
            name  = "SPRING_JPA_HIBERNATE_DDL_AUTO"
            value = "update"
          }
          env {
            name  = "SERVER_SERVLET_CONTEXT_PATH"
            value = "${local.context_path}"
          }
          liveness_probe {
            http_get {
              path = "${local.context_path}/actuator/health"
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

resource "kubernetes_service" "skills_service" {
  metadata {
    name      = "skills-service"
    namespace = var.namespace
  }
  spec {
    selector = { app = "skills-service" }
    port {
      port        = 80
      target_port = 8080
    }
    type = "ClusterIP"
  }
}
