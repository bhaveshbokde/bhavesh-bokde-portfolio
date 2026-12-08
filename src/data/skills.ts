import type { Skill, SkillCategory } from "./types";

/**
 * Skills.
 *
 * Two lists: the categories, and the skills that belong to them. The filter
 * chips in the Skills section are built from `skillCategories` at render time,
 * so adding a category here makes a new filter appear — there is no second
 * place to update.
 *
 * ## Adding a skill
 *
 *   { id: "kafka", name: "Apache Kafka", category: "backend" }
 *
 * `id`, `name` and `category` are the only required fields. `category` must
 * match a `SkillCategory.id` below; if it does not, the build fails with a
 * message naming the offending skill rather than silently dropping it.
 *
 * ## Hiding and reordering
 *
 *   { id: "oauth2", name: "OAuth2", category: "security", hidden: true }
 *   { id: "java",   name: "Java",   category: "backend",  order: 1 }
 *
 * ## On `proficiency` and `usedInProduction`
 *
 * `proficiency` is free text, not a number. There are no percentage bars on
 * this site because an invented "Spring Boot — 92%" is indefensible the moment
 * someone asks about it.
 *
 * `usedInProduction: true` is set only where the resume's experience section
 * directly evidences production use. Everything else is left unmarked, which
 * claims nothing either way.
 */

export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    label: "Backend",
    description: "The core of the day job: languages, frameworks, APIs and architecture.",
    icon: "Server",
    order: 1,
  },
  {
    id: "databases",
    label: "Databases",
    description: "Relational storage, query tooling and schema migration.",
    icon: "Database",
    order: 2,
  },
  {
    id: "caching",
    label: "Caching",
    description: "Caching for read-heavy configuration and reference data.",
    icon: "Zap",
    order: 3,
  },
  {
    id: "security",
    label: "Security",
    description: "Authentication for service-to-service and user traffic.",
    icon: "ShieldCheck",
    order: 4,
  },
  {
    id: "testing",
    label: "Testing",
    description: "Unit, slice, contract and integration testing of Spring applications.",
    icon: "FlaskConical",
    order: 5,
  },
  {
    id: "tooling",
    label: "Observability & Tools",
    description: "Metrics, tracing, code quality and the everyday workflow.",
    icon: "Activity",
    order: 6,
  },
  {
    id: "devops",
    label: "DevOps",
    description:
      "Where the services run. Kubernetes on AWS EKS is managed by the platform team; I deploy onto it.",
    icon: "Container",
    order: 7,
  },
  {
    id: "ai",
    label: "AI Tools",
    description: "AI-assisted coding, refactoring, testing and code review.",
    icon: "Sparkles",
    order: 8,
  },
  {
    id: "domain",
    label: "Domain",
    description: "India's RBI-regulated Account Aggregator ecosystem.",
    icon: "Layers",
    order: 9,
  },
];

export const skills: Skill[] = [
  /* ----- Backend ------------------------------------------------- */
  {
    id: "java",
    name: "Java 21",
    category: "backend",
    description: "Primary language since 2022; AAConnect runs on Java 21.",
    usedInProduction: true,
    order: 1,
  },
  { id: "core-java", name: "Core Java", category: "backend", usedInProduction: true, order: 2 },
  {
    id: "spring-boot",
    name: "Spring Boot",
    category: "backend",
    description: "Production services handling 6M+ requests a month.",
    usedInProduction: true,
    order: 3,
  },
  { id: "spring-mvc", name: "Spring MVC", category: "backend", usedInProduction: true, order: 4 },
  {
    id: "spring-data-jpa",
    name: "Spring Data JPA",
    category: "backend",
    description: "Data layer moved from jOOQ to 32 JPA entities and repositories.",
    usedInProduction: true,
    order: 5,
  },
  { id: "hibernate", name: "Hibernate", category: "backend", usedInProduction: true, order: 6 },
  {
    id: "spring-retry",
    name: "Spring Retry",
    category: "backend",
    description: "Backed-off retries across 5 AA clients: 4 retry-exhausted calls in 6.5M.",
    usedInProduction: true,
    order: 7,
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    category: "backend",
    description: "50 endpoints for consent management and FI exchange.",
    usedInProduction: true,
    order: 8,
  },
  {
    id: "microservices",
    name: "Microservices",
    category: "backend",
    usedInProduction: true,
    order: 9,
  },
  { id: "openapi", name: "OpenAPI / Swagger", category: "backend", usedInProduction: true, order: 10 },
  {
    id: "json-schema",
    name: "JSON Schema",
    category: "backend",
    description: "22 schema contracts validating partner callbacks.",
    usedInProduction: true,
    order: 11,
  },
  {
    id: "idempotency",
    name: "Idempotency",
    category: "backend",
    description: "Database guard that blocked 511 duplicate callbacks in 30 days.",
    usedInProduction: true,
    order: 12,
  },
  {
    id: "multi-tenancy",
    name: "Multi-Tenancy",
    category: "backend",
    description: "Tenant routing over 3 production databases.",
    usedInProduction: true,
    order: 13,
  },
  {
    id: "kafka",
    name: "Apache Kafka",
    category: "backend",
    // Deliberately no production marker: Kafka is used in my own projects, not
    // in the day job, and the marker means something specific.
    description: "Independent projects only: outbox-driven pipelines in FinSight and the notification service.",
    order: 14,
  },

  /* ----- Databases ------------------------------------------------ */
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "databases",
    description: "Primary datastore across professional and personal work.",
    usedInProduction: true,
    order: 1,
  },
  { id: "sql", name: "SQL", category: "databases", usedInProduction: true, order: 2 },
  {
    id: "jooq",
    name: "jOOQ",
    category: "databases",
    description: "Type-safe SQL; AAConnect's original data layer.",
    usedInProduction: true,
    order: 3,
  },
  {
    id: "flyway",
    name: "Flyway",
    category: "databases",
    description: "Versioned migrations as the authoritative schema.",
    usedInProduction: true,
    order: 4,
  },

  /* ----- Caching -------------------------------------------------- */
  {
    id: "redis",
    name: "Redis",
    category: "caching",
    description: "Caching for common configuration data.",
    usedInProduction: true,
    order: 1,
  },
  {
    id: "spring-cache",
    name: "Spring Cache",
    category: "caching",
    description: "Declarative caching over the provider of the day.",
    usedInProduction: true,
    order: 2,
  },

  /* ----- Security -------------------------------------------------- */
  { id: "jwt", name: "JWT", category: "security", order: 1 },

  /* ----- Testing --------------------------------------------------- */
  {
    id: "junit",
    name: "JUnit 5",
    category: "testing",
    description: "113 of AAConnect's 127 test classes.",
    usedInProduction: true,
    order: 1,
  },
  {
    id: "mockito",
    name: "Mockito",
    category: "testing",
    description: "Mocking partner APIs so builds don't depend on them.",
    usedInProduction: true,
    order: 2,
  },
  {
    id: "spring-boot-test",
    name: "SpringBootTest",
    category: "testing",
    usedInProduction: true,
    order: 3,
  },
  {
    id: "mockmvc",
    name: "MockMvc",
    category: "testing",
    description: "Controller-layer tests without starting a server.",
    usedInProduction: true,
    order: 4,
  },
  {
    id: "testcontainers",
    name: "Testcontainers",
    category: "testing",
    description: "Integration tests for the re-architected data layer.",
    usedInProduction: true,
    order: 5,
  },

  /* ----- Observability & Tools --------------------------------------- */
  {
    id: "elastic-apm",
    name: "Elastic APM",
    category: "tooling",
    description: "Tracing across 4 environments.",
    usedInProduction: true,
    order: 1,
  },
  {
    id: "prometheus",
    name: "Prometheus",
    category: "tooling",
    description: "Latency, throughput and error metrics.",
    usedInProduction: true,
    order: 2,
  },
  { id: "sonarqube", name: "SonarQube", category: "tooling", order: 3 },
  { id: "git", name: "Git", category: "tooling", order: 4 },
  { id: "gitlab-ci", name: "GitLab CI (SAST)", category: "tooling", order: 5 },

  /* ----- DevOps ----------------------------------------------------
     Basic exposure only. The services are deployed on AWS EKS, which the
     platform team manages — these are context, not hands-on strengths, so
     neither carries the production marker. */
  {
    id: "docker",
    name: "Docker",
    category: "devops",
    description: "Basic exposure, working alongside the platform team.",
    order: 1,
  },
  {
    id: "kubernetes",
    name: "Kubernetes (AWS EKS)",
    category: "devops",
    description: "Deployed on: EKS is managed by the platform team.",
    order: 2,
  },

  /* ----- AI Tools --------------------------------------------------- */
  {
    id: "claude-code",
    name: "Claude Code",
    category: "ai",
    description: "Daily, for refactoring, tests and code review; this site was built with it.",
    order: 1,
  },
  { id: "claude", name: "Claude", category: "ai", order: 2 },
  { id: "chatgpt", name: "ChatGPT", category: "ai", order: 3 },

  /* ----- Domain ------------------------------------------------------ */
  {
    id: "account-aggregator",
    name: "Account Aggregator (RBI Master Direction)",
    category: "domain",
    usedInProduction: true,
    order: 1,
  },
  { id: "consent-management", name: "Consent Management", category: "domain", usedInProduction: true, order: 2 },
  { id: "fiu-fip", name: "FIU / FIP Data Flows", category: "domain", usedInProduction: true, order: 3 },
  {
    id: "data-privacy",
    name: "Data Privacy & Encryption",
    category: "domain",
    usedInProduction: true,
    order: 4,
  },
];
