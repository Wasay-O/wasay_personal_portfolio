// Featured projects: the data, the category filters, and the cards with their case studies.

import { h, link, icon } from "./dom.js";
import { env, section, pendingChip } from "./kit.js";
import { flowDiagram } from "./diagrams.js";

export const categories = [
  ["all", "All"],
  ["identity", "Identity Security"],
  ["engineering", "Security Engineering"],
  ["automation", "Automation & AI"],
  ["threat", "Threat Detection"],
  ["secops", "Security Operations"],
  ["personal", "Personal Projects"],
];

// Fields: type (Professional / Personal / Academic), status, cats (filter ids), summary, tags,
// problem, solution, contribution, concepts, optional `more` (extra case-study sections, each
// { heading, text?, list?, ordered? }), optional `flow` (diagram), `repo` (GitHub URL),
// `meter` / `steps` visuals.
// `points` are what the terminal prints.
export const projects = [
  {
    id: "sso-hub",
    file: "CASE-001",
    title: "SSO Discovery & Integrations Hub",
    type: "Professional",
    status: "Internship Project",
    cf: true,
    cats: ["identity", "automation"],
    summary:
      "A cloud-native way to check how ready a vendor's application is for single sign-on, and to keep that picture in one place.",
    tags: ["SSO", "SAML", "OIDC", "Cloud-Native", "Automation"],
    problem:
      "Working out whether a vendor supports SAML or OIDC means reading its public documentation, one vendor at a time, and the answers end up scattered.",
    solution:
      "Automated discovery that analyzes public vendor documentation for SAML and OIDC support and produces a structured readiness report, giving centralized visibility into integrations.",
    contribution:
      "I designed the system, defined the requirements and workflows, directed AI coding agents on the implementation, and handled integration and testing.",
    concepts: ["Vendor Authentication Readiness", "SAML / OIDC Discovery", "Documentation Analysis", "Centralized Visibility", "Cloud-Native Automation"],
    flow: { nodes: ["Public Vendor\nDocumentation", "Discovery\nService", "Protocol\nAnalysis", "Structured\nReadiness Report"] },
    points: [
      "Cloud-native automation that reviews public vendor documentation for SAML and OIDC support and produces a structured readiness report.",
      "Built during my Cloudflare EIAM internship: I designed the system and directed AI coding agents on the implementation.",
    ],
  },
  {
    id: "access-troubleshooting-tool",
    file: "CASE-002",
    title: "Access Troubleshooting Tool",
    type: "Professional",
    status: "Internal Tool",
    cf: true,
    cats: ["identity", "automation"],
    summary:
      "An internal tool that explains, in plain English, why an employee was blocked from a company app and what to do next.",
    tags: ["Cloudflare Access", "Zero Trust", "Access Logs"],
    problem:
      "When an employee is blocked from an internal app, the reason is buried in raw access logs and policies, and finding it takes manual digging.",
    solution:
      "A tool that reads the sign-in logs and the app's policies, then explains each block in plain English with next steps. It only reads data and changes nothing.",
    contribution:
      "I'm the project lead. I work with the team on the design, code, and reviews.",
    concepts: ["Access Log Analysis", "Policy Explanation", "Read-Only Design", "Plain-English Reporting"],
    points: [
      "Project lead on an internal tool that explains, in plain English, why an employee was blocked from a company app and what to do next.",
      "Read-only by design: it reads access logs and policies and changes nothing.",
    ],
  },
  {
    id: "eml-phish-triage",
    file: "CASE-003",
    title: "EML Phishing Triage Analyzer",
    type: "Personal",
    status: "Implemented",
    cats: ["threat", "secops", "engineering", "personal"],
    summary:
      "A small, explainable command-line tool that reads a .eml file and reports why an email looks suspicious, with a low, medium, or high verdict.",
    tags: ["Python", "Email Security", "CLI", "pytest"],
    problem: "Triage of a suspicious email is repetitive: the same headers, links, and attachments get checked by hand every time.",
    solution:
      "The tool checks the email against a set of weighted rules and adds them into a score. Every point in the score comes with a reason, so you can see why an email was flagged.",
    contribution: "A personal project, published on my GitHub with synthetic sample emails and a test suite.",
    concepts: ["SPF / DKIM / DMARC Results", "Reply-To & Return-Path Mismatch", "Lookalike Domains", "Link Analysis", "Risky Attachments", "Explainable Scoring"],
    more: [
      {
        heading: "What It Checks",
        list: [
          "Whether SPF, DKIM, or DMARC checks failed.",
          "Sender, Reply-To, and Return-Path mismatches.",
          "Lookalike or brand-impersonating sender domains.",
          "Link tricks: display text versus real destination, raw IP links, punycode, URL shorteners.",
          "Risky attachment types: executables, scripts, macro-enabled Office files.",
          "Urgency or account-threat wording.",
        ],
      },
      {
        heading: "Safety & Limitations",
        list: [
          "Read-only: it never opens attachments, follows links, or makes network requests.",
          "Heuristics, not a verdict oracle: false positives and false negatives are expected.",
          "No sandboxing or live URL reputation lookups.",
        ],
      },
    ],
    flow: { nodes: [".eml File", "Parser", "Rule Checks", "Weighted Score", "Verdict +\nReasons"] },
    repo: "https://github.com/Wasay-O/eml-phish-triage",
    points: [
      "Command-line tool that triages a .eml file with weighted, explainable rules and a low / medium / high verdict.",
      "Read-only by design: no link following, no attachment opening, no network requests.",
    ],
  },
  {
    id: "detection-lab",
    file: "CASE-004",
    title: "Detection Engineering Lab",
    type: "Personal",
    status: "Implemented",
    cats: ["threat", "engineering", "personal"],
    summary: "Three Sigma rules for Windows endpoints, mapped to MITRE ATT&CK and tested against 30 synthetic events.",
    tags: ["Sigma", "MITRE ATT&CK", "Windows Telemetry"],
    problem: "A detection rule needs to catch suspicious events without alerting on routine activity that looks similar.",
    solution:
      "The lab tests rules for encoded PowerShell commands, scheduled task creation, and Office apps spawning shells or script hosts. Each rule has events that should and should not alert, and the tests run in GitHub Actions. The sample telemetry is synthetic; the rules are not tuned for production.",
    contribution: "An AI-assisted personal practice project using synthetic data. It contains no employer code or data.",
    concepts: ["Sigma Rules", "Sysmon Process Creation", "Windows Security Events", "False Positives", "Regression Testing"],
    flow: { nodes: ["Synthetic\nWindows Events", "Sigma\nRules", "Expected vs.\nActual Matches", "CI\nChecks"] },
    repo: "https://github.com/wasay-bit/detection-engineering-lab",
    points: ["Three Windows endpoint detections tested against 30 synthetic events, including benign look-alikes."],
  },
  {
    id: "password-generator",
    file: "CASE-005",
    title: "Secure Password Generator",
    type: "Personal",
    status: "Implemented",
    cats: ["engineering", "personal"],
    summary: "A browser password generator with configurable length and character sets, cryptographic randomness, and a min-entropy estimate.",
    tags: ["Web Crypto", "Min-Entropy", "Browser"],
    problem: "Many simple generators use predictable randomness, or pick characters in a slightly biased way.",
    solution:
      "Characters are chosen with the browser's cryptographic random source using unbiased selection, every selected character type is guaranteed to appear, and the displayed min-entropy accounts for the required character mix.",
    contribution: "Built for this portfolio with AI-assisted development, from requirements I defined. Passwords are never logged, sent, or stored.",
    concepts: ["Cryptographic Randomness", "Rejection Sampling", "Min-Entropy", "Character Sets"],
    repo: "https://github.com/wasay-bit/password-generator",
    demo: "https://wasay-bit.github.io/password-generator/",
    points: ["Browser password generator using Web Crypto with unbiased selection and a min-entropy estimate."],
  },
  {
    id: "phisher-analysis",
    org: "Austin Industries",
    file: "CASE-006",
    title: "PhishER Ticket Analysis",
    type: "Professional",
    status: "Completed · July 2026",
    cats: ["threat", "secops"],
    tags: ["KnowBe4 PhishER", "Excel"],
    summary:
      "A review of 596 user-reported emails to separate confirmed phishing from everything else and find the patterns attackers kept reusing.",
    problem: "Turn a queue of user-reported emails into answers: how many were real threats, and what did the real ones have in common?",
    solution: "A structured review of every ticket, then trend analysis of the confirmed threats in Excel.",
    contribution: "I reviewed the tickets, separated confirmed phishing from the rest, and analyzed the confirmed threats for patterns.",
    concepts: ["Phishing Trends", "Malicious Sender Behavior", "Abuse Of Trusted Services"],
    more: [
      {
        heading: "How I Approached It",
        ordered: true,
        list: [
          "Reviewed 596 user-reported email security tickets in KnowBe4 PhishER.",
          "Separated the confirmed phishing threats from the rest of the reports.",
          "Used Excel to evaluate the confirmed threats for phishing trends, malicious sender behavior, and abuse of trusted services.",
        ],
      },
      {
        heading: "What I Found",
        list: [
          "448 of the 596 reports (about 75%) were confirmed phishing threats.",
          "The confirmed threats shared recurring attack patterns, including abuse of trusted services.",
        ],
      },
      {
        heading: "How It Was Used",
        text: "The findings supported threat detection, security awareness initiatives, and email security recommendations.",
      },
    ],
    points: [
      "Analyzed 596 user-reported email security tickets and identified 448 confirmed phishing threats and recurring attack patterns.",
      "Evaluated phishing trends, malicious sender behavior, and abuse of trusted services to support threat detection, security awareness initiatives, and email security recommendations.",
    ],
    meter: { part: 448, total: 596, label: "Of Reported Emails Were Confirmed Phishing" },
  },
  {
    id: "incident-report",
    file: "CASE-007",
    title: "Security Incident Report Simulation",
    type: "Academic",
    status: "Completed · Dec 2025 · Simulated",
    cats: ["secops"],
    tags: ["NIST Incident Response", "Ransomware", "Phishing"],
    summary:
      "A mock incident response report for a simulated ransomware and phishing attack affecting employee devices and company systems. No real incident is described.",
    problem: "A simulated attack that combines phishing and ransomware and hits both employee devices and company systems.",
    solution: "A full incident response report for the scenario, structured with the NIST incident response framework.",
    contribution: "I wrote the report: the timeline, affected systems, root cause, containment steps, and recommendations.",
    concepts: ["NIST Incident Response", "Root Cause Analysis", "Containment", "Remediation & Prevention"],
    more: [
      {
        heading: "What The Report Documents",
        list: [
          ["Incident Timeline", "what happened, in order."],
          ["Affected Systems", "which devices and systems were involved."],
          ["Root Cause", "how the attack got in."],
          ["Containment Steps", "what was done to stop it from spreading."],
          ["Remediation", "remediation and prevention recommendations."],
        ],
      },
    ],
    points: [
      "Created a mock incident response report for a ransomware and phishing attack scenario affecting employee devices and company systems, documenting the incident timeline, affected systems, root cause, and containment steps.",
      "Developed remediation and prevention recommendations using the NIST incident response framework.",
    ],
    steps: ["Timeline", "Affected Systems", "Root Cause", "Containment", "Remediation"],
  },
  {
    id: "access-risk-analyzer",
    file: "CASE-008",
    title: "Access Risk Analyzer v2",
    type: "Personal",
    status: "Implemented · Simulation",
    cats: ["identity", "automation", "personal"],
    summary: "A standalone Node.js demo that scores simulated access requests, explains the risks, and routes high-risk requests to two reviewers.",
    tags: ["RBAC", "Least Privilege", "Risk Scoring"],
    problem: "Access requests can include more permissions than someone needs, and a quick approval can miss risks like standing admin access or conflicting roles.",
    solution: "The app explains each risk score, blocks self-approval, and requires two distinct reviewers for high- and critical-risk requests. It records decisions in an audit log and reports expired or permanent access without revoking anything.",
    contribution: "An AI-assisted personal practice project built with human review and simulated data. It does not connect to real access systems.",
    concepts: ["Least-Privilege Checks", "Explainable Risk Scoring", "Two-Reviewer Approval", "Audit History", "Access Expiry"],
    more: [{ heading: "How It Was Tested", text: "The repository includes 18 labelled cases and a backtest against 60 synthetic requests. These check the policy’s behavior, not how well it would perform on real access data." }],
    repo: "https://github.com/wasay-bit/access-risk-analyzer-v2",
    points: ["Explainable access risk scoring and approval controls, tested against labelled cases and synthetic review history."],
  },
  {
    id: "secret-scanner",
    file: "CASE-009",
    title: "Secret Scanner",
    type: "Personal",
    status: "Implemented · Practice Project",
    cats: ["engineering", "secops", "personal"],
    summary: "A Node.js CLI that flags likely secrets in files and Git history without printing matched values.",
    tags: ["Git History", "Redaction", "Node.js"],
    problem: "Deleting a committed credential from the current file does not remove it from Git history.",
    solution: "The scanner checks current files or lines added by commits. Text and JSON findings show the location and type, but replace each matched value with [REDACTED].",
    contribution: "An AI-written practice project with a demo and regression tests that use synthetic credentials.",
    concepts: ["Pattern Matching", "Git History", "Redacted Reporting"],
    more: [{ heading: "Limitations", text: "The scanner can miss unfamiliar secret formats. It does not verify or revoke credentials and is not a replacement for maintained secret-scanning tools." }],
    repo: "https://github.com/wasay-bit/secret-scanner",
    points: ["Scans current files and Git history; reports locations without exposing credential values."],
  },
  {
    id: "password-hash-audit-lab",
    file: "CASE-010",
    title: "Password Hash Audit Lab",
    type: "Personal",
    status: "Implemented · Practice Project",
    cats: ["engineering", "personal"],
    summary: "An offline lab that uses 17 fictional accounts to show what salts protect and why they don't make weak passwords strong.",
    tags: ["Password Storage", "Salting", "Synthetic Data"],
    problem: "Salting prevents shared lookup tables, but weak passwords can still be guessed if hashes are exposed.",
    solution: "The lab compares salted and unsalted hashes using a short bundled word list and shows how password reuse affects the results. It reads only the bundled fictional data and has no network access.",
    contribution: "An AI-written educational project using fictional identities and credentials.",
    concepts: ["Password Salting", "Password Reuse", "Slow Password Hashing"],
    more: [{ heading: "Limitations", text: "The lab deliberately uses SHA-256 for a quick demonstration. Real systems should use a dedicated password hashing function such as Argon2id. A miss in this small lab is not proof of password strength." }],
    repo: "https://github.com/wasay-bit/password-hash-audit-lab",
    points: ["Compares salted and unsalted password storage on a bundled fictional dataset."],
  },
];

// Keep the cards in case-number order (CASE-001, CASE-002, ...) so "All" lists them that way.
projects.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));

function viz(project) {
  if (project.meter) {
    const { part, total, label } = project.meter;
    const pct = Math.round((part / total) * 100);
    return h(
      "div",
      { class: "viz" },
      h("div", { class: "meter-num" }, h("b", {}, "≈" + pct + "%"), label),
      h("div", { class: "meter", role: "img", "aria-label": `${part} confirmed phishing out of ${total} reported; ${total - part} other` }, h("i", { style: { "--pct": pct + "%" } })),
      h("div", { class: "meter-legend" }, h("span", {}, `${part} Confirmed Phishing`), h("span", {}, `${total - part} Other Reports`)),
    );
  }
  if (project.steps) {
    return h("div", { class: "viz" }, h("div", { class: "steps" }, project.steps.flatMap((step, i) => [i ? h("em", {}, "→") : null, h("span", {}, step)])));
  }
  return null;
}

function caseStudy(project) {
  const item = (entry) => (Array.isArray(entry) ? h("li", {}, h("b", {}, entry[0] + ": "), entry[1]) : h("li", {}, entry));
  const part = (heading, body) => h("section", { class: "wu-sec" }, h("h4", {}, heading), body);
  return h(
    "details",
    { class: "writeup", open: env.pdf },
    h("summary", {}, h("span", { class: "wu-closed" }, "Read The Case Study"), h("span", { class: "wu-open" }, "Hide The Case Study")),
    h(
      "div",
      { class: "wu-body" },
      part("The Problem", h("p", {}, project.problem)),
      part("The Solution", h("p", {}, project.solution)),
      part("My Contribution", h("p", {}, project.contribution)),
      part(project.conceptsHeading || "Technical Concepts", h("ul", {}, project.concepts.map(item))),
      (project.more || []).map((sec) =>
        part(sec.heading, [sec.text ? h("p", {}, sec.text) : null, sec.list ? h(sec.ordered ? "ol" : "ul", {}, sec.list.map(item)) : null]),
      ),
      project.flow ? h("div", { class: "wu-wide" }, flowDiagram(project.flow, project.title)) : null,
    ),
  );
}

function card(project) {
  const actions = [
    project.demo ? link(project.demo, { class: "mini" }, "Try Live Demo") : null,
    project.repo ? link(project.repo, { class: "mini" }, icon("code"), "View On GitHub") : null,
  ].filter(Boolean);
  return h(
    "article",
    { class: "card proj reveal" + (project.planned ? " planned" : "") + (project.cf ? " cf" : ""), "data-cats": project.cats.join(" ") },
    h("div", { class: "proj-top" }, h("span", {}, project.file), h("span", {}, project.type + " Project")),
    h(
      "div",
      { class: "proj-body" },
      h(
        "div",
        {},
        h("h3", {}, project.title),
        h(
          "div",
          { class: "proj-state" },
          h("span", { class: project.planned ? "wip" : "pill hi" }, project.status),
          project.cf ? h("span", { class: "cf-chip" }, "Cloudflare") : null,
          project.org ? h("span", { class: "pill" }, project.org) : null,
          project.pending ? pendingChip() : null,
        ),
        h("p", { class: "proj-sum" }, project.summary),
        h("div", { class: "tags" }, project.tags.map((t) => h("span", { class: "tag" }, t))),
        actions.length ? h("div", { class: "proj-actions" }, actions) : null,
      ),
      viz(project),
    ),
    caseStudy(project),
  );
}

export function projectsSection(list) {
  const cards = list.map(card);
  const empty = h("p", { class: "muted", hidden: true }, "No projects in this category yet.");
  const grid = h("div", { class: "projects" }, cards);
  let filters = null;
  let body = grid;
  if (!env.isExport) {
    const LIMIT = 6;
    let current = "all";
    let expanded = false;
    const buttons = categories.map(([id, label]) =>
      h("button", { type: "button", class: "filter", "aria-pressed": id === "all" ? "true" : "false", "data-cat": id }, label),
    );
    const more = h("button", { type: "button", class: "filter", hidden: true }, "Show More");
    const apply = (id) => {
      current = id;
      const matches = cards.filter((el) => id === "all" || el.dataset.cats.split(" ").includes(id));
      const shown = expanded ? matches : matches.slice(0, LIMIT);
      cards.forEach((el) => {
        el.hidden = !shown.includes(el);
      });
      shown.forEach((el) => el.classList.add("in"));
      empty.hidden = matches.length > 0;
      more.hidden = matches.length <= LIMIT;
      more.textContent = expanded ? "Show Less" : "Show More";
      buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === id ? "true" : "false"));
    };
    buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.cat)));
    more.addEventListener("click", () => {
      expanded = !expanded;
      apply(current);
    });
    filters = h("div", { class: "filters reveal", role: "group", "aria-label": "Filter projects by category" }, buttons);
    body = h("div", { class: "projects-wrap" }, grid, h("div", { style: "text-align:center;margin-top:18px" }, more));
    apply("all");
  }
  return section("projects", "Featured Projects", filters, body, empty);
}
