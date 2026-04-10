variable "namespace" {
  type = string
}
variable "postgres_password" {
  type      = string
  sensitive = true
  default   = "localdevpassword"
}
variable "redis_password" {
  type      = string
  sensitive = true
  default   = "localdevpassword"
}

# PostgreSQL and Redis are managed via Helm CLI
# helm install postgresql bitnami/postgresql --namespace portfolio
# helm install redis bitnami/redis --namespace portfolio

output "postgres_host" {
  value = "postgresql.${var.namespace}.svc.cluster.local"
}

output "redis_host" {
  value = "redis-master.${var.namespace}.svc.cluster.local"
}
