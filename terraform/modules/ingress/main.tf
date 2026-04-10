variable "namespace" {
  type = string
}

resource "kubernetes_manifest" "strip_resume" {
  manifest = {
    apiVersion = "traefik.io/v1alpha1"
    kind       = "Middleware"
    metadata   = { name = "strip-resume", namespace = var.namespace }
    spec       = { stripPrefix = { prefixes = ["/api/resume"] } }
  }
}

resource "kubernetes_manifest" "strip_projects" {
  manifest = {
    apiVersion = "traefik.io/v1alpha1"
    kind       = "Middleware"
    metadata   = { name = "strip-projects", namespace = var.namespace }
    spec       = { stripPrefix = { prefixes = ["/api/projects"] } }
  }
}

resource "kubernetes_manifest" "strip_skills" {
  manifest = {
    apiVersion = "traefik.io/v1alpha1"
    kind       = "Middleware"
    metadata   = { name = "strip-skills", namespace = var.namespace }
    spec       = { stripPrefix = { prefixes = ["/api/skills"] } }
  }
}

resource "kubernetes_manifest" "strip_contact" {
  manifest = {
    apiVersion = "traefik.io/v1alpha1"
    kind       = "Middleware"
    metadata   = { name = "strip-contact", namespace = var.namespace }
    spec       = { stripPrefix = { prefixes = ["/api/contact"] } }
  }
}

resource "kubernetes_manifest" "strip_auth" {
  manifest = {
    apiVersion = "traefik.io/v1alpha1"
    kind       = "Middleware"
    metadata   = { name = "strip-auth", namespace = var.namespace }
    spec       = { stripPrefix = { prefixes = ["/api/auth"] } }
  }
}

resource "kubernetes_manifest" "ingressroute" {
  manifest = {
    apiVersion = "traefik.io/v1alpha1"
    kind       = "IngressRoute"
    metadata = {
      name      = "portfolio-ingressroute"
      namespace = var.namespace
    }
    spec = {
      entryPoints = ["web"]
      routes = [
        {
          match    = "PathPrefix(`/api/resume`)"
          kind     = "Rule"
          priority = 30
          middlewares = [{ name = "strip-resume", namespace = var.namespace }]
          services = [{ name = "resume-service", port = 80 }]
        },
        {
          match    = "PathPrefix(`/api/projects`)"
          kind     = "Rule"
          priority = 30
          middlewares = [{ name = "strip-projects", namespace = var.namespace }]
          services = [{ name = "projects-service", port = 80 }]
        },
        {
          match    = "PathPrefix(`/api/skills`)"
          kind     = "Rule"
          priority = 30
          middlewares = [{ name = "strip-skills", namespace = var.namespace }]
          services = [{ name = "skills-service", port = 80 }]
        },
        {
          match    = "PathPrefix(`/api/contact`)"
          kind     = "Rule"
          priority = 30
          middlewares = [{ name = "strip-contact", namespace = var.namespace }]
          services = [{ name = "contact-service", port = 80 }]
        },
        {
          match    = "PathPrefix(`/api/auth`)"
          kind     = "Rule"
          priority = 30
          middlewares = [{ name = "strip-auth", namespace = var.namespace }]
          services = [{ name = "auth-service", port = 80 }]
        },
        {
          match    = "PathPrefix(`/`)"
          kind     = "Rule"
          priority = 10
          services = [{ name = "frontend", port = 80 }]
        },
      ]
    }
  }
  depends_on = [
    kubernetes_manifest.strip_resume,
    kubernetes_manifest.strip_projects,
    kubernetes_manifest.strip_skills,
    kubernetes_manifest.strip_contact,
    kubernetes_manifest.strip_auth,
  ]
}

resource "kubernetes_manifest" "traefik_dashboard" {
  manifest = {
    apiVersion = "traefik.io/v1alpha1"
    kind       = "IngressRoute"
    metadata = {
      name      = "traefik-dashboard"
      namespace = "kube-system"
    }
    spec = {
      entryPoints = ["traefik"]
      routes = [{
        match    = "PathPrefix(`/dashboard`) || PathPrefix(`/api`)"
        kind     = "Rule"
        services = [{ name = "api@internal", kind = "TraefikService" }]
      }]
    }
  }
}

resource "kubernetes_manifest" "add_trailing_slash" {
  manifest = {
    apiVersion = "traefik.io/v1alpha1"
    kind       = "Middleware"
    metadata   = { name = "add-trailing-slash", namespace = var.namespace }
    spec = {
      redirectRegex = {
        regex       = "^(https?://[^/]+/api/[^/]+)$"
        replacement = "$1/"
        permanent   = false
      }
    }
  }
}
