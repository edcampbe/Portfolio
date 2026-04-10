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

variable "jwt_secret" {
  type      = string
  sensitive = true
  default   = "local-dev-jwt-secret"
}

variable "frontend_image" {
  type    = string
  default = "localhost/portfolio-frontend:latest"
}

variable "auth_service_image" {
  type    = string
  default = "localhost/portfolio-auth:latest"
}

variable "resume_service_image" {
  type    = string
  default = "localhost/portfolio-resume:latest"
}

variable "projects_service_image" {
  type    = string
  default = "localhost/portfolio-projects:latest"
}

variable "skills_service_image" {
  type    = string
  default = "localhost/portfolio-skills:latest"
}

variable "contact_service_image" {
  type    = string
  default = "localhost/portfolio-contact:latest"
}
