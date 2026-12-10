export type Comparison = {
  slug: string;
  competitor: string;
  competitorShort: string;
  competitorUrl: string;
  verifiedAt: string;
  sources: { title: string; url: string }[];
  metaTitle: string;
  metaDescription: string;
  intentLabel: string;
  lede: string;
  competitorStrengths: string[];
  rows: { dimension: string; squarecampus: string; competitor: string }[];
  differentiators: { title: string; body: string }[];
  theyFitWhen: string[];
  weFitWhen: string[];
  faqs: { question: string; answer: string }[];
};

export const COMPARISON_AS_OF = "10 December 2026";

const profiles = [
  {
    slug: "entab-campuscare", name: "Entab CampusCare", short: "Entab",
    url: "https://www.entab.in/mobile-application.html",
    source: "CampusCare 10X mobile application",
    label: "Mobile-first workflows",
    fit: "you need parents, students and school teams to use a mobile app for updates, fees, attendance and transport tracking",
    features: ["Role-specific mobile tools for parents, teachers, students and management.", "Mobile access to circulars, homework and attendance updates.", "Mobile transport tracking and fee updates."],
    test: "Ask a parent, a teacher and an administrator to run their parts of the same daily task on a phone.",
  },
  {
    slug: "fedena", name: "Fedena", short: "Fedena",
    url: "https://fedena.com/pricing-and-plans",
    source: "Fedena pricing and plans",
    label: "Annual package pricing",
    fit: "you want published annual packages and need to assess a broad school software catalogue",
    features: ["Standard, Premium, Ultimate and Enterprise options on its pricing page.", "The pricing page advertises unlimited users.", "The published catalogue includes attendance, timetable and examination tools."],
    test: "Ask for a written quote showing the module groups, hosting, tax and support terms for the package you would buy.",
  },
  {
    slug: "teachmint", name: "Teachmint", short: "Teachmint",
    url: "https://cart.teachmint.com/collections/interactive-flat-panel-ifp",
    source: "Teachmint X interactive flat panels",
    label: "Classroom technology",
    fit: "interactive panels and classroom teaching assistance are the main goals of your purchase",
    features: ["Teachmint X interactive flat panels.", "EduAI teaching assistance on the panels.", "Interactive lesson tools described with the hardware."],
    test: "Ask a teacher to present a real lesson and check hardware installation and ongoing support in the quote.",
  },
  {
    slug: "entrar", name: "Entrar", short: "Entrar",
    url: "https://www.entrar.in/learning.html",
    source: "Entrar learning platform",
    label: "Personalised learning",
    fit: "you want curated learning content and personalised recommendations as part of the school’s learning programme",
    features: ["Curated subject content with multiple learning formats.", "Learning recommendations and assessment tools that identify gaps.", "A subject-focused study bot and assignment dashboard."],
    test: "Ask a teacher to review a learner’s assignment, recommendation and assessment result together.",
  },
  {
    slug: "myclassboard", name: "MyClassboard", short: "MyClassboard",
    url: "https://www.myclassboard.com/school-management-software/",
    source: "MyClassboard school management software",
    label: "School module breadth",
    fit: "you need to evaluate a broad school administration catalogue including admissions, fees, attendance and communication",
    features: ["School and college administration tools.", "Admissions, attendance, fee collection and communication workflows.", "Admission Plus CRM listed among its add-on modules."],
    test: "Ask for the included and optional modules in writing and test how an admission enquiry is handed to the school office.",
  },
  {
    slug: "edunext", name: "Edunext", short: "Edunext",
    url: "https://edunexttechnologies.com/",
    source: "Edunext published services",
    label: "Transport and hardware",
    fit: "you are evaluating school operations alongside GPS bus tracking, a transport app and RFID systems",
    features: ["Transport app and GPS bus tracking listed among services.", "RFID and biometric integration listed among services.", "Mobile apps for the main school roles."],
    test: "Ask to see the transport app with the devices proposed for your routes, and have the vendor document installation and support.",
  },
  {
    slug: "zoho-creator", name: "Zoho Creator", short: "Zoho Creator",
    url: "https://www.zoho.com/creator/apps/school-management-system-software.html",
    source: "Zoho Creator school management template",
    label: "Custom low-code development",
    fit: "your team wants to tailor a low-code school management app and can own changes to forms, integrations and workflows",
    features: ["A school management template with dashboards and notifications.", "Teacher, student and parent workflows described on the template page.", "Drag-and-drop forms, scripting and integration options."],
    test: "Ask your team to implement a change, show how it is tested and identify who maintains it when a school policy changes.",
  },
];

export const comparisons: Comparison[] = profiles.map((profile) => {
  const { slug, name, short, url, source, label, fit, features, test } = profile;
  return {
    slug: `squarecampus-vs-${slug}`,
    competitor: name,
    competitorShort: short,
    competitorUrl: url,
    verifiedAt: COMPARISON_AS_OF,
    sources: [{ title: source, url }],
    metaTitle: `SquareCampus vs ${name}: ${slug === "zoho-creator" ? "Build or Buy?" : "School Software Compared"}`,
    metaDescription: `Compare ${name} and SquareCampus by published scope and the workflow each is suited to. Take the same evaluation questions to both vendors.`,
    intentLabel: label,
    lede: `Choose them if ${fit}. Consider ${name} for that scenario and SquareCampus when your priority is running school operations from one governed record across campuses. Use the same written scenario in each evaluation and confirm where the quoted scope ends.`,
    competitorStrengths: features,
    rows: [
      { dimension: "Starting point", squarecampus: "A shared record for admissions, fees, attendance and examinations, with access and approvals assigned by role.", competitor: features[0] },
      { dimension: "Published workflow", squarecampus: "AEGIS watches records, notifies staff and proposes follow-up. Live in your pilot.", competitor: features[1] },
      { dimension: "Additional scope to check", squarecampus: "Annual student-volume pricing and separate schedules for usage and optional services.", competitor: features[2] },
      { dimension: "Demo to request", squarecampus: "Trace an exception from the original school record through staff approval.", competitor: test },
    ],
    differentiators: [
      { title: "Follow a decision across campuses", body: "Ask to see which campus owns a fee correction, who approves it and how a trust reviewer finds the original decision." },
      { title: "Compare a complete annual estimate", body: "Use the published rates for your student count. Check allowances, written implementation scope and recurring and one-time services." },
      { title: "Test the pilot approval boundary", body: "Review the records used by an AEGIS agent and who can accept, edit or dismiss a proposed change." },
    ],
    theyFitWhen: [`Choose this option if ${fit}.`, test],
    weFitWhen: ["Daily office workflows and leadership oversight need to share the same school record.", "You want to trial AEGIS attendance, briefing and admission follow-up under staff approvals."],
    faqs: [
      { question: `When should we choose ${short}?`, answer: `Choose them if ${fit}. Confirm the exact scope in a written proposal.` },
      { question: "What should we test in a demo?", answer: test },
      { question: "How can we compare annual cost?", answer: "Supply both vendors the same student count, modules and service requirements. Ask for tax, migration, usage charges and one-time costs as separate lines. SquareCampus publishes a pricing calculator." },
      { question: "What can we test with SquareCampus?", answer: "Bring an admission, attendance or fee workflow with a realistic exception. See who owns each step and who can approve a change. Confirm feature availability and pilot scope before activation." },
    ],
  };
});

export const comparisonChoices = profiles.map(({ slug, name, label, url, source }) => ({
  name, label, url, source, path: `/compare/squarecampus-vs-${slug}/`,
}));

export function comparisonBySlug(slug: string) {
  return comparisons.find((comparison) => comparison.slug === slug);
}
