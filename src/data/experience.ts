import type { Experience } from "./types";

/**
 * Work history.
 *
 * Dates are ISO strings and the UI formats them, so you never hand-write
 * "Sep 2022 – Present" anywhere. Omitting `endDate` means the role is current:
 * the timeline renders "Present" and the duration keeps counting on its own.
 *
 * ## Adding a role
 *
 *   {
 *     id: "acme-2027",
 *     role: "Senior Software Engineer",
 *     company: "Acme",
 *     location: "Remote",
 *     startDate: "2027-01",
 *     // endDate: "2028-06",          // omit while current
 *     highlights: [{ text: "What you did." }],
 *     stack: ["Java", "Spring Boot"],
 *     order: 0,                        // lower numbers appear first
 *   }
 *
 * ## On `resumeReported`
 *
 * Setting `resumeReported: true` on a highlight makes the UI label the claim as
 * coming from the resume rather than from something measured on this site.
 * It is set on every highlight that carries a production figure from the
 * employer's systems (traffic, retries, duplicates, test counts): those are
 * reported numbers, not benchmarks anyone re-ran for this portfolio.
 */
export const experience: Experience[] = [
  {
    id: "lentra-sase",
    role: "Senior Associate – Product Engineering",
    company: "Lentra AI Pvt. Ltd.",
    companyUrl: "https://www.lentra.ai",
    location: "Pune, India",
    startDate: "2022-09",
    // endDate omitted — current role.
    employmentType: "Full-time",
    summary:
      "Promoted twice since 2022 · Spot Award for AAConnect. Co-owner of AAConnect, Lentra's " +
      "RBI-regulated Account Aggregator platform, from design and code through to production " +
      "support.",
    highlights: [
      {
        text:
          "Took over AAConnect and built it almost from scratch, co-owning it with one colleague " +
          "since Dec 2022: an RBI-regulated AA platform on Java 21 and Spring Boot handling 6M+ " +
          "requests a month at 99.99%+ success.",
        resumeReported: true,
      },
      {
        text:
          "Own the consent and FI lifecycle — consent, status check, FI request and async " +
          "callbacks — carrying ~55% of traffic.",
        resumeReported: true,
      },
      {
        text:
          "Integrated 10 Account Aggregators behind a configuration-driven abstraction for " +
          "code-free onboarding.",
      },
      {
        text:
          "Delivered 480+ merged PRs and 1,100+ commits across 560+ Java files, from design and " +
          "code to production support.",
      },
      {
        text:
          "Kept retry-exhausted partner calls to just 4 in 6.5M requests (30 days) via Spring " +
          "Retry backoff across 5 AA clients.",
        resumeReported: true,
      },
      {
        text:
          "Blocked 511 duplicate AA callbacks in 30 days with a database idempotency guard and " +
          "22 JSON-schema contracts.",
        resumeReported: true,
      },
      {
        text:
          "Instrumented Elastic APM and Prometheus across 4 environments for latency, throughput " +
          "and error visibility.",
      },
      {
        text:
          "Wrote 113 of the project's 127 test classes (JUnit 5, Mockito), including an AA " +
          "Interoperability 1.0 contract suite.",
      },
      {
        text:
          "Use Claude Code daily for AI-assisted development — refactoring, tests and code " +
          "review; built this portfolio site with it.",
      },
    ],
    // Docker and Kubernetes are deliberately absent: the services are deployed
    // on AWS EKS, which the platform team manages. See the Skills section.
    stack: [
      "Java 21",
      "Spring Boot",
      "REST APIs",
      "PostgreSQL",
      "jOOQ",
      "Spring Data JPA",
      "Flyway",
      "Redis",
      "Spring Retry",
      "JSON Schema",
      "JUnit 5",
      "Mockito",
      "Testcontainers",
      "Elastic APM",
      "Prometheus",
      "Claude Code",
    ],
    order: 1,
  },
];
