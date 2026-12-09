// Generates the resume PDF at public/Tobias-Heeringa-Senior-Product-Designer-Resume.pdf.
// Edit the content below, then run: `node scripts/generate-resume.cjs`
//
// Builds a Word file with the `docx` package, then converts it to PDF with LibreOffice
// (Carlito, LibreOffice's metric-compatible stand-in for Calibri, is what the PDF uses).
// Needs: `npm i --no-save docx` and LibreOffice in /Applications.

const {
  Document, Packer, Paragraph, TextRun, AlignmentType,
  HeadingLevel, LevelFormat, BorderStyle, ExternalHyperlink,
  TabStopType, TabStopPosition, UnderlineType
} = require('docx');
const fs = require('fs');

// ── Colours & fonts ─────────────────────────────────────────────────────────
const DARK   = "1A1A1A";
const ACCENT = "1A1A1A"; // keep monochrome for ATS safety
const GRAY   = "555555";
const FONT   = "Calibri";

// ── Helper: section divider paragraph ───────────────────────────────────────
function divider() {
  return new Paragraph({
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "CCCCCC", space: 1 } },
    spacing: { before: 0, after: 120 },
    children: [],
  });
}

// ── Helper: section heading ──────────────────────────────────────────────────
function sectionHeading(text) {
  return new Paragraph({
    spacing: { before: 280, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "1A1A1A", space: 4 } },
    children: [new TextRun({ text, font: FONT, size: 26, bold: true, color: DARK, allCaps: true })],
  });
}

// ── Helper: job header (title + company/dates on same line) ─────────────────
function jobHeader(title, company, dates) {
  return new Paragraph({
    spacing: { before: 200, after: 40 },
    tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
    children: [
      new TextRun({ text: title, font: FONT, size: 24, bold: true, color: DARK }),
      new TextRun({ text: `\t${dates}`, font: FONT, size: 20, color: GRAY }),
    ],
  });
}

function jobCompany(company) {
  return new Paragraph({
    spacing: { before: 0, after: 80 },
    children: [new TextRun({ text: company, font: FONT, size: 20, italics: true, color: GRAY })],
  });
}

// ── Helper: body paragraph ───────────────────────────────────────────────────
function body(text, spacing = { before: 0, after: 100 }) {
  return new Paragraph({
    spacing,
    children: [new TextRun({ text, font: FONT, size: 20, color: DARK })],
  });
}

// ── Helper: bullet item ──────────────────────────────────────────────────────
function bullet(text) {
  return new Paragraph({
    spacing: { before: 40, after: 40 },
    numbering: { reference: "bullets", level: 0 },
    children: [new TextRun({ text, font: FONT, size: 20, color: DARK })],
  });
}

// ── Helper: skills row (label + values) ─────────────────────────────────────
function skillRow(label, items) {
  return new Paragraph({
    spacing: { before: 60, after: 60 },
    children: [
      new TextRun({ text: `${label}: `, font: FONT, size: 20, bold: true, color: DARK }),
      new TextRun({ text: items.join(" · "), font: FONT, size: 20, color: DARK }),
    ],
  });
}

// ── Helper: education entry ──────────────────────────────────────────────────
function eduEntry(qual, institution, dates) {
  return new Paragraph({
    spacing: { before: 80, after: 40 },
    tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
    children: [
      new TextRun({ text: qual, font: FONT, size: 20, bold: true, color: DARK }),
      new TextRun({ text: `\t${dates}`, font: FONT, size: 20, color: GRAY }),
    ],
  });
}
function eduInstitution(institution) {
  return new Paragraph({
    spacing: { before: 0, after: 60 },
    children: [new TextRun({ text: institution, font: FONT, size: 20, italics: true, color: GRAY })],
  });
}

// ── Document ─────────────────────────────────────────────────────────────────
const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0,
          format: LevelFormat.BULLET,
          text: "•",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 600, hanging: 300 } } },
        }],
      },
    ],
  },
  styles: {
    default: {
      document: { run: { font: FONT, size: 20, color: DARK } },
    },
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 }, // A4
        margin: { top: 1134, right: 1134, bottom: 1134, left: 1134 }, // ~2cm margins
      },
    },
    children: [

      // ── NAME & CONTACT ────────────────────────────────────────────────────
      new Paragraph({
        spacing: { before: 0, after: 60 },
        children: [new TextRun({ text: "Tobias Heeringa", font: FONT, size: 52, bold: true, color: DARK })],
      }),
      new Paragraph({
        spacing: { before: 0, after: 60 },
        children: [new TextRun({ text: "Senior Product Designer", font: FONT, size: 30, color: GRAY })],
      }),
      new Paragraph({
        spacing: { before: 0, after: 200 },
        children: [
          new TextRun({ text: "Melbourne, VIC", font: FONT, size: 20, color: GRAY }),
          new TextRun({ text: "  |  tsheeringa@gmail.com", font: FONT, size: 20, color: GRAY }),
          new TextRun({ text: "  |  0412 591 064", font: FONT, size: 20, color: GRAY }),
          new TextRun({ text: "  |  ", font: FONT, size: 20, color: GRAY }),
          new ExternalHyperlink({
            link: "https://tobiasheeringa.com",
            children: [new TextRun({ text: "tobiasheeringa.com", font: FONT, size: 20, color: "0563C1", underline: { type: UnderlineType.SINGLE } })],
          }),
          new TextRun({ text: "  |  ", font: FONT, size: 20, color: GRAY }),
          new ExternalHyperlink({
            link: "https://www.linkedin.com/in/tobias-heeringa",
            children: [new TextRun({ text: "LinkedIn", font: FONT, size: 20, color: "0563C1", underline: { type: UnderlineType.SINGLE } })],
          }),
        ],
      }),

      // ── PROFESSIONAL SUMMARY ──────────────────────────────────────────────
      sectionHeading("Professional Summary"),
      body(
        "Senior Product Designer with 6 years of product design experience delivering UX/UI solutions across agency, startup, enterprise, and freelance environments. Skilled in the full design process, from user research and wireframing to high-fidelity prototyping and stakeholder management. Experienced in mobile and desktop web products, design systems, and integrating AI tooling into design workflows.",
        { before: 80, after: 100 }
      ),

      // ── EXPERIENCE ───────────────────────────────────────────────────────
      sectionHeading("Experience"),

      // Today
      jobHeader("Senior Product Designer", "Today", "August 2026 – November 2026"),
      jobCompany("Today"),
      body(
        "Today is a design and technology studio that partners with commercial, government, and nonprofit organisations to create socially innovative products and services.",
        { before: 0, after: 60 }
      ),
      bullet("Led product design for one of Australia's largest private health insurers, helping members navigate premium increases driven by government policy changes"),
      bullet("Designed interactive web content helping members understand how policy changes affected their cover"),
      bullet("Designed internal member-facing experiences enabling users to reduce the impact of changes on their cover"),
      bullet("Defined service direction with stakeholders, mapped user journeys and wireframes for concept testing"),
      bullet("Refined concepts into production-ready designs and supported the team through delivery"),

      // Mable
      jobHeader("Product Designer", "Mable / Homemade", "October 2025 – April 2026"),
      jobCompany("Mable / Homemade"),
      body(
        "Delivered design-led, customer-centric solutions for Mable's desktop and mobile web products (Mable and Homemade). Served as design lead within a cross-functional squad, championing user needs while aligning initiatives to business objectives.",
        { before: 0, after: 60 }
      ),
      bullet("Led UX/UI design across web and mobile platforms for two distinct product lines (Mable and Homemade)"),
      bullet("Redesigned job post flow to achieve 91% diagnosis inclusion, improving match quality for care workers"),
      bullet("Increased job post completion rate by 2.8% through iterative UX improvements validated with users"),
      bullet("Achieved 4/4 positive user sentiment in usability testing, confirming design decisions before development"),
      bullet("Managed stakeholder relationships, communicated design rationale to squad, and ran usability testing sessions"),
      bullet("Integrated AI workflow tooling into the design process"),

      // Circuiti
      jobHeader("Product & Digital Designer", "Circuiti", "February 2024 – December 2025"),
      jobCompany("Circuiti"),
      body(
        "Led design and visual communication for a circular economy digital platform, driving sustainable transformation for corporate clients.",
        { before: 0, after: 60 }
      ),
      bullet("Designed and developed the company website and MVP digital product from concept to launch"),
      bullet("MVP met key grant requirements and investor presentations were well received, contributing to a successful funding round that brought additional capital into the business"),
      bullet("Created intuitive digital platforms and data-driven design strategies aligned to business goals"),
      bullet("Produced marketing collateral including pitch decks, investment memorandums, and social media assets"),
      bullet("Applied no-code tools (Webflow, Bubble.io) and CMS platforms to deliver digital experiences"),

      // Freelance
      jobHeader("Web & Product Designer", "Freelance", "September 2023 – August 2025"),
      jobCompany("Freelance"),
      body(
        "Worked on select freelance projects across UX/UI, web, and digital design, delivering solutions tailored to each client's brand and user needs.",
        { before: 0, after: 60 }
      ),
      bullet("Designed comprehensive Figma layouts and UX/UI solutions for web and digital products"),
      bullet("Built no-code web experiences using Webflow and Framer, balancing brand aesthetics with functionality"),
      bullet("Produced graphic and digital design assets spanning brand identity, web, and marketing"),
      bullet("Adapted to diverse client briefs, maintaining a focus on user experience, adaptability, and efficiency"),

      // Two Bulls / DEPT
      jobHeader("Product Designer", "Two Bulls / DEPT", "March 2022 – August 2023"),
      jobCompany("Two Bulls / DEPT"),
      body(
        "Worked in a world-class agency environment designing user-friendly digital products, websites and apps, for a diverse client portfolio.",
        { before: 0, after: 60 }
      ),
      bullet("Designed UX/UI for web and app interfaces across multiple client engagements"),
      bullet("Conducted user research to inform product strategy and design rationale"),
      bullet("Applied motion design and copywriting skills to deliver polished, production-ready interfaces"),
      bullet("Facilitated stakeholder communication to align design decisions with client and user needs"),

      // Gap year
      jobHeader("Career Break", "Gap Year", "March 2021 – March 2022"),
      jobCompany("Gap Year"),
      body("Took a planned gap year for personal travel and development.", { before: 0, after: 100 }),

      // Farmwall
      jobHeader("Digital Designer", "Farmwall", "February 2019 – March 2021"),
      jobCompany("Farmwall"),
      body(
        "Developed diverse communication and educational materials supporting Farmwall's urban farming platform and online learning community.",
        { before: 0, after: 60 }
      ),
      bullet("Created graphics, photography, video, and written copy for website, social media, and marketing campaigns"),
      bullet("Led the concept, user research and launch of Ecosystem, a new digital product and online learning community created as part of Farmwall's pivot during the pandemic"),
      bullet("Produced and edited video lessons and hosted regular live webinars"),

      // ── SKILLS ───────────────────────────────────────────────────────────
      sectionHeading("Skills"),
      skillRow("UX / Product Design", ["UX & UI Design", "Wireframing", "Prototyping", "User Research", "Design Thinking", "Human-Centred Design", "Information Architecture", "User Journey Mapping", "Usability Testing", "Responsive Design", "Mobile-first Design", "Design Systems", "Accessibility (WCAG)", "A/B Testing"]),
      skillRow("Collaboration", ["Stakeholder Management", "Design Rationale", "Workshopping", "Cross-functional Teams", "Agile", "Scrum"]),
      skillRow("Digital & Visual", ["Graphic Design", "Content Creation", "Animation", "Copywriting", "Videography", "No-code Development"]),
      skillRow("Design Tools", ["Figma", "FigJam", "Miro", "Adobe Illustrator", "Adobe Photoshop", "After Effects", "Premiere Pro"]),
      skillRow("Web & CMS", ["Webflow", "Framer", "WordPress", "Cloudflare"]),
      skillRow("AI Tooling", ["Claude", "AI workflow integration"]),

      // ── EDUCATION ────────────────────────────────────────────────────────
      sectionHeading("Education"),

      eduEntry("Sustainability & Social Impact Strategy Certificate", "RMIT Online", "2023"),
      eduInstitution("RMIT Online"),
      eduEntry("User Experience Design Certificate", "RMIT Online", "2021"),
      eduInstitution("RMIT Online"),
      eduEntry("User Interface Design Certificate", "RMIT Online", "2021"),
      eduInstitution("RMIT Online"),
      eduEntry("Bachelor of Creative Technologies", "Auckland University of Technology", "2015 – 2017"),
      eduInstitution("Auckland University of Technology"),

    ],
  }],
});

const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');
const NAME = 'Tobias-Heeringa-Senior-Product-Designer-Resume';
const SOFFICE = '/Applications/LibreOffice.app/Contents/MacOS/soffice';

Packer.toBuffer(doc).then(buffer => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'resume-'));
  const docx = path.join(tmp, NAME + '.docx');
  fs.writeFileSync(docx, buffer);
  execFileSync(SOFFICE, ['--headless', '--convert-to', 'pdf', '--outdir', tmp, docx], { stdio: 'inherit' });
  const out = path.join(__dirname, '..', 'public', NAME + '.pdf');
  fs.copyFileSync(path.join(tmp, NAME + '.pdf'), out);
  console.log('Wrote ' + path.relative(process.cwd(), out));
});
