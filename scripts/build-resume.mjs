#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const YAML_PATH = path.join(ROOT, "resume", "resume.yaml");
const DATA_TS_PATH = path.join(ROOT, "data", "resume.ts");
const RESUME_JSON_PATH = path.join(ROOT, "public", "resume.json");
const LLMS_TXT_PATH = path.join(ROOT, "public", "llms.txt");
const PDF_PATH = path.join(ROOT, "public", "Palash_Johri_Resume.pdf");
const RENDER_PY_PATH = path.join(ROOT, "scripts", "render_resume_pdf.py");

function loadYamlAsJson(yamlPath) {
  const out = execFileSync(
    "python3",
    [
      "-c",
      "import sys, yaml, json; print(json.dumps(yaml.safe_load(open(sys.argv[1], encoding='utf-8'))))",
      yamlPath,
    ],
    { encoding: "utf-8" }
  );
  return JSON.parse(out);
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildJsonResume(data) {
  const { basics, experience, projects, skills, education, honors } = data;
  return {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: basics.name,
      label: basics.label,
      email: basics.email,
      phone: basics.phone,
      url: basics.website,
      summary: basics.summary,
      location: {
        city: basics.location.city,
        region: basics.location.region,
        countryCode: basics.location.countryCode,
      },
      profiles: basics.profiles.map((p) => ({
        network: p.network,
        username: p.username,
        url: p.url,
      })),
    },
    work: experience.map((job) => ({
      name: job.company,
      position: job.role,
      employmentType: job.employmentType,
      url: job.url || undefined,
      location: job.location,
      startDate: job.startDate,
      endDate: job.current ? undefined : job.endDate,
      summary: job.summary,
      highlights: job.highlights,
      keywords: job.stack,
    })),
    projects: projects.map((proj) => ({
      name: proj.name,
      description: proj.tagline,
      url: proj.liveUrl || proj.url,
      highlights: proj.highlights,
      keywords: proj.stack,
    })),
    skills: skills.map((group) => ({
      name: group.category,
      keywords: group.items,
    })),
    education: education.map((edu) => ({
      institution: edu.institution,
      area: edu.degree,
      studyType: edu.status,
      startDate: edu.dateRange.split("–")[0]?.trim(),
      endDate: edu.dateRange.split("–")[1]?.trim(),
      courses: [edu.details],
    })),
    awards: honors.map((h) => ({
      title: h.title,
      awarder: h.issuer,
      date: h.year,
    })),
  };
}

function buildLlmsTxt(data) {
  const { basics, experience, projects, skills, education, honors } = data;
  const lines = [];
  lines.push(`# ${basics.name}`);
  lines.push("");
  lines.push(`> Based in ${basics.location.display}. ${basics.summary}`);
  lines.push("");
  lines.push("## Contact & Endpoints");
  lines.push(`- Website: ${basics.website}`);
  lines.push(`- Resume PDF (1-Page ATS): ${basics.website}/Palash_Johri_Resume.pdf`);
  lines.push(`- JSON Resume: ${basics.website}/resume.json`);
  lines.push(`- Email: ${basics.email}`);
  lines.push(`- Phone: ${basics.phone}`);
  for (const p of basics.profiles) {
    lines.push(`- ${p.network}: ${p.url}`);
  }
  lines.push("");
  lines.push("## Experience (Verified Chronology)");
  for (const job of experience) {
    lines.push(`### ${job.role} · ${job.company} (${job.employmentType} | ${job.dateRange})`);
    lines.push(`Location: ${job.location}`);
    for (const h of job.highlights) {
      lines.push(`- ${h}`);
    }
    lines.push(`- Stack: ${job.stack.join(", ")}`);
    lines.push("");
  }
  lines.push("## Flagship Shipped Systems");
  for (const proj of projects) {
    const links = [proj.url, proj.liveUrl].filter(Boolean).join(" | ");
    lines.push(`### ${proj.name}${links ? ` (${links})` : ""}`);
    lines.push(`- ${proj.tagline}`);
    for (const h of proj.highlights) {
      lines.push(`- ${h}`);
    }
    lines.push(`- Stack: ${proj.stack.join(", ")}`);
    lines.push("");
  }
  lines.push("## Core Technical Skills");
  for (const group of skills) {
    lines.push(`- **${group.category}**: ${group.items.join(", ")}`);
  }
  lines.push("");
  lines.push("## Education & Honors");
  for (const edu of education) {
    lines.push(`- **${edu.institution}**: ${edu.degree} (${edu.dateRange}, ${edu.status}). ${edu.details}`);
  }
  for (const h of honors) {
    lines.push(`- **${h.title}** (${h.issuer}, ${h.year})`);
  }
  lines.push("");
  return lines.join("\n");
}

function buildResumeTs(data) {
  return `// AUTO-GENERATED FROM resume/resume.yaml BY scripts/build-resume.mjs. DO NOT EDIT MANUALLY.

export interface ResumeProfile {
  network: string;
  username: string;
  url: string;
}

export interface ResumeExperience {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  dateRange: string;
  location: string;
  current: boolean;
  url?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ResumeProject {
  name: string;
  code: string;
  tagline: string;
  url?: string;
  liveUrl?: string;
  highlights: string[];
  stack: string[];
}

export interface ResumeSkillGroup {
  category: string;
  items: string[];
}

export interface ResumeEducation {
  institution: string;
  degree: string;
  dateRange: string;
  status: string;
  details: string;
}

export interface ResumeHonor {
  title: string;
  issuer: string;
  year: string;
}

export interface ResumeData {
  basics: {
    name: string;
    label: string;
    email: string;
    phone: string;
    website: string;
    location: {
      city: string;
      region: string;
      countryCode: string;
      timezone: string;
      display: string;
    };
    summary: string;
    profiles: ResumeProfile[];
  };
  experience: ResumeExperience[];
  projects: ResumeProject[];
  skills: ResumeSkillGroup[];
  education: ResumeEducation[];
  honors: ResumeHonor[];
}

export const RESUME_DATA: ResumeData = ${JSON.stringify(data, null, 2)};
`;
}

function buildPrintHtml(data) {
  const { basics, experience, projects, skills, education, honors } = data;
  const github = basics.profiles.find((p) => p.network === "GitHub");
  const linkedin = basics.profiles.find((p) => p.network === "LinkedIn");

  const expHtml = experience
    .map(
      (job) => `
      <article class="entry">
        <div class="entry-head">
          <div class="entry-title">
            <strong>${escHtml(job.role)}</strong>${" "}<span class="sep">·</span>${" "}<span class="company">${escHtml(job.company)}</span>${" "}<span class="meta-pill">${escHtml(job.employmentType)}</span>
          </div>
          <div class="entry-right">
            <span class="date">${escHtml(job.dateRange)}</span>
          </div>
        </div>
        <div class="entry-sub">
          <span>${escHtml(job.location)}</span>${" "}
          <span class="stack-inline">${escHtml(job.stack.join(" · "))}</span>
        </div>
        <ul>
          ${job.highlights.map((h) => `<li>${escHtml(h)}</li>`).join("")}
        </ul>
      </article>`
    )
    .join("");

  const projHtml = projects
    .slice(0, 3)
    .map((proj) => {
      const linkHref = proj.liveUrl || proj.url;
      const linkLabel = (proj.liveUrl || proj.url || "").replace(/^https?:\/\//, "");
      return `
      <article class="entry compact">
        <div class="entry-head">
          <div class="entry-title">
            <strong>${escHtml(proj.name)}</strong>${" "}<span class="sep">·</span>${" "}<span class="tagline">${escHtml(proj.tagline)}</span>
          </div>${" "}
          ${
            linkHref
              ? `<a class="proj-link" href="${escHtml(linkHref)}">${escHtml(linkLabel)}</a>`
              : ""
          }
        </div>
        <ul>
          ${proj.highlights.map((h) => `<li>${escHtml(h)}</li>`).join("")}
        </ul>
      </article>`;
    })
    .join("");

  const skillsHtml = skills
    .map(
      (group) => `
      <div class="skill-row">
        <span class="skill-cat">${escHtml(group.category)}:</span>
        <span class="skill-items">${escHtml(group.items.join(", "))}</span>
      </div>`
    )
    .join("");

  const eduHtml = education
    .map(
      (edu) => `
      <div class="entry compact">
        <div class="entry-head">
          <div class="entry-title">
            <strong>${escHtml(edu.institution)}</strong>${" "}<span class="sep">·</span>${" "}<span>${escHtml(edu.degree)}</span>${" "}<span class="meta-pill">${escHtml(edu.status)}</span>
          </div>${" "}
          <span class="date">${escHtml(edu.dateRange)}</span>
        </div>
        <div class="edu-detail">${escHtml(edu.details)}</div>
      </div>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escHtml(basics.name)} | Resume</title>
  <style>
    @page {
      size: A4;
      margin: 0.34in 0.42in;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
      color: #111827;
      background: #ffffff;
      font-size: 9pt;
      line-height: 1.35;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    a {
      color: #111827;
      text-decoration: none;
      border-bottom: 0.6pt solid #d1d5db;
    }
    .header {
      border-bottom: 1.5pt solid #111827;
      padding-bottom: 6pt;
      margin-bottom: 7pt;
    }
    .header-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
    }
    h1 {
      font-size: 18pt;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #0f172a;
    }
    .role-label {
      font-size: 9.5pt;
      font-weight: 700;
      color: #c23800;
      letter-spacing: 0.01em;
    }
    .contact-line {
      display: flex;
      flex-wrap: wrap;
      gap: 2pt 5pt;
      margin-top: 3pt;
      font-size: 7.4pt;
      color: #374151;
    }
    .contact-line span.dot {
      color: #9ca3af;
    }
    .summary {
      margin-top: 4.5pt;
      font-size: 8.5pt;
      color: #1f2937;
      line-height: 1.34;
    }
    section {
      margin-top: 6.5pt;
    }
    h2 {
      font-size: 8.4pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #c23800;
      border-bottom: 0.75pt solid #d1d5db;
      padding-bottom: 1.8pt;
      margin-bottom: 4.5pt;
    }
    .entry {
      margin-bottom: 5pt;
      break-inside: avoid;
    }
    .entry.compact {
      margin-bottom: 3.8pt;
    }
    .entry-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8pt;
    }
    .entry-title {
      font-size: 8.75pt;
      color: #0f172a;
    }
    .entry-title strong {
      font-weight: 700;
    }
    .company {
      font-weight: 600;
      color: #111827;
    }
    .sep {
      margin: 0 3pt;
      color: #6b7280;
    }
    .tagline {
      color: #374151;
      font-weight: 500;
    }
    .meta-pill {
      font-size: 7.4pt;
      font-weight: 600;
      color: #4b5563;
      background: #f3f4f6;
      border: 0.5pt solid #e5e7eb;
      padding: 0.5pt 3.5pt;
      margin-left: 4pt;
      border-radius: 1.5pt;
    }
    .date {
      font-size: 8.2pt;
      font-weight: 600;
      color: #1f2937;
      white-space: nowrap;
    }
    .proj-link {
      font-size: 7.8pt;
      font-weight: 600;
      color: #0f766e;
      border-bottom-color: #99f6e4;
      white-space: nowrap;
    }
    .entry-sub {
      display: flex;
      justify-content: space-between;
      gap: 8pt;
      font-size: 7.75pt;
      color: #4b5563;
      margin-top: 0.8pt;
      margin-bottom: 1.5pt;
    }
    .stack-inline {
      color: #374151;
      font-weight: 500;
      text-align: right;
    }
    ul {
      padding-left: 11pt;
      margin-top: 1.2pt;
    }
    li {
      margin-bottom: 1.4pt;
      color: #1f2937;
    }
    .skill-row {
      margin-bottom: 2.2pt;
      font-size: 8.35pt;
    }
    .skill-cat {
      font-weight: 700;
      color: #0f172a;
      margin-right: 3pt;
    }
    .skill-items {
      color: #1f2937;
    }
    .edu-detail {
      font-size: 8.1pt;
      color: #374151;
      margin-top: 1pt;
    }
    .honors-line {
      font-size: 8.2pt;
      color: #1f2937;
      margin-top: 2.5pt;
    }
  </style>
</head>
<body>
  <header class="header">
    <div class="header-top">
      <h1>${escHtml(basics.name)}</h1>
      <div class="role-label">${escHtml(basics.label)}</div>
    </div>
    <div class="contact-line">
      <span>${escHtml(basics.location.display)}</span>${" "}
      <span class="dot">•</span>${" "}
      <a href="tel:${escHtml(basics.phone.replace(/\s+/g, ""))}">${escHtml(basics.phone)}</a>${" "}
      <span class="dot">•</span>${" "}
      <a href="mailto:${escHtml(basics.email)}">${escHtml(basics.email)}</a>${" "}
      <span class="dot">•</span>${" "}
      <a href="${escHtml(
        basics.website.includes("?")
          ? `${basics.website}&ref=resume-pdf`
          : `${basics.website}?ref=resume-pdf`
      )}">holy-script.github.io</a>
      ${github ? `${" "}<span class="dot">•</span>${" "}<a href="${escHtml(github.url)}">github.com/${escHtml(github.username)}</a>` : ""}
      ${linkedin ? `${" "}<span class="dot">•</span>${" "}<a href="${escHtml(linkedin.url)}">linkedin.com/in/${escHtml(linkedin.username)}</a>` : ""}
    </div>
    <p class="summary">${escHtml(basics.summary)}</p>
  </header>

  <section>
    <h2>Experience</h2>
    ${expHtml}
  </section>

  <section>
    <h2>Flagship Systems &amp; Open Source</h2>
    ${projHtml}
  </section>

  <section>
    <h2>Technical Skills</h2>
    ${skillsHtml}
  </section>

  <section>
    <h2>Education &amp; Honors</h2>
    ${eduHtml}
    <div class="honors-line">
      <strong>Certifications &amp; Honors:</strong>
      ${honors.map((h) => `${escHtml(h.title)} (${escHtml(h.year)})`).join(" · ")}
    </div>
  </section>
</body>
</html>`;
}

function main() {
  const data = loadYamlAsJson(YAML_PATH);

  fs.mkdirSync(path.dirname(DATA_TS_PATH), { recursive: true });
  fs.mkdirSync(path.dirname(RESUME_JSON_PATH), { recursive: true });

  fs.writeFileSync(DATA_TS_PATH, buildResumeTs(data), "utf-8");
  fs.writeFileSync(RESUME_JSON_PATH, JSON.stringify(buildJsonResume(data), null, 2) + "\n", "utf-8");
  fs.writeFileSync(LLMS_TXT_PATH, buildLlmsTxt(data), "utf-8");

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "hs-resume-"));
  const tmpHtml = path.join(tmpDir, "resume.html");
  const tmpDataJson = path.join(tmpDir, "resume-raw.json");

  try {
    fs.writeFileSync(tmpHtml, buildPrintHtml(data), "utf-8");
    fs.writeFileSync(tmpDataJson, JSON.stringify(data), "utf-8");

    const output = execFileSync("python3", [RENDER_PY_PATH, tmpHtml, PDF_PATH, tmpDataJson], {
      encoding: "utf-8",
    });
    process.stdout.write(output);
    console.log("Synced: data/resume.ts, public/resume.json, public/llms.txt, public/Palash_Johri_Resume.pdf");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
