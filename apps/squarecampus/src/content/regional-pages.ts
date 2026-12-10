import { company } from "./company";
import type { SearchPage } from "./search-pages";

const sats: [string, string] = [
  "Karnataka Student Achievement Tracking System",
  "https://sts.karnataka.gov.in/SATS",
];
const udise: [string, string] = ["Ministry of Education UDISE+", "https://www.udiseplus.gov.in/"];
const stateBoard: [string, string] = [
  "State Board school workflows",
  "/school-management-software-for-state-board-schools/",
];
const base = "/in/karnataka";

const cities = [
  {
    slug: "bengaluru",
    name: "Bengaluru",
    source: ["Bengaluru Urban district", "https://bengaluruurban.nic.in/en/"],
    answer:
      "Bengaluru school groups can use one evaluation to test how different campuses handle fees, admissions and trust approvals. Pick two campuses with different board or fee requirements, and see whether records and permissions stay clear when a decision moves from the school office to the trust.",
    sections: [
      [
        "Test the trust and campus hand-off",
        "Use a concession request from one campus and a fee correction from another. Check that each principal can review the right record and that the trust can see the reason and approval without a consolidated spreadsheet.",
      ],
      [
        "Discuss an evaluation with the Bengaluru team",
        `Fairhelm Systems’ registered office is at ${company.address.full}. Bring campus leads and the accounts or IT lead to the same evaluation, with one real workflow and a sample export stripped of personal data.`,
      ],
    ],
    faqs: [
      [
        "Can the Bengaluru team meet our school?",
        "Contact Fairhelm Systems to discuss where to hold the evaluation and which school and trust owners should participate.",
      ],
      [
        "Do different campuses need identical fee schedules?",
        "Compare two fee schedules in the demo and ask the team to show which policies belong at campus level and which approvals are shared.",
      ],
    ],
  },
  {
    slug: "mysuru",
    name: "Mysuru",
    source: ["Mysuru district portal", "https://mysore.nic.in/en/"],
    answer:
      "Mysuru schools comparing school management software can start with a mid-year transfer. Follow the student from admission and prior school records to section allocation and the year’s fee schedule. Check which identifiers are carried into school exports and who resolves conflicts before any submitted returns change.",
    sections: [
      [
        "Test a transfer between local schools",
        "Use a de-identified record with a transfer certificate, a name mismatch and one unpaid instalment. Ask staff to identify which records need verification and keep separate what the previous school supplied and what the new school confirmed.",
      ],
      [
        "Keep reporting identifiers traceable",
        "Compare your source register with your school’s UDISE+ record and SATS export requirements. Identify the owner who reconciles a missing student identifier before a submission date. Confirm any integration scope in writing.",
      ],
    ],
    faqs: [
      [
        "Can transfer records update a government portal automatically?",
        "Use the official portal for submissions and ask about available exports. Confirm any integration separately before depending on it.",
      ],
      [
        "Who should attend a Mysuru transfer workflow demo?",
        "Invite the admissions lead, the employee who validates prior records and the administrator who owns the government return.",
      ],
    ],
  },
  {
    slug: "mangaluru",
    name: "Mangaluru",
    source: ["Dakshina Kannada district portal", "https://dk.nic.in/en/"],
    answer:
      "Mangaluru schools can compare software by testing how a timetable change reaches families in the right language and through the right channel. Bring an example with a rescheduled class or a changed pickup time. Confirm acknowledgements and a fallback for families who cannot receive the first message.",
    sections: [
      [
        "Plan a time-sensitive message in Dakshina Kannada",
        "Use a shortened school day for one campus. Test how the office selects families, asks for acknowledgement and follows up if a contact number goes unanswered. Keep an ordinary circular as a second example to check the escalation rule.",
      ],
      [
        "Review guardian language and contact records",
        "Have staff proofread the school’s own messages with the guardians who will receive them. Confirm which channels handle each script and who owns re-sends. Voice-guided Hindi and Kannada setup is in pilot.",
      ],
    ],
    faqs: [
      [
        "Which channels should we test?",
        "Start with the channels the school already uses. Ask staff to verify delivery and acknowledgement rather than relying on the sender’s dispatch count.",
      ],
      [
        "Can we test a multilingual notice?",
        "Bring your own draft notices and agree the supported scripts and channel scope. Check readability, sign-off and fallback on a typical family phone.",
      ],
    ],
  },
  {
    slug: "hubballi-dharwad",
    name: "Hubballi–Dharwad",
    source: ["Dharwad district portal", "https://dharwad.nic.in/en/"],
    answer:
      "A Hubballi–Dharwad school group can test whether staff keep separate campus calendars and attendance registers while leadership gets a useful consolidated view. Use a scenario where one campus has an assessment day and the other follows its normal timetable. Check how absences and incomplete registers are labelled.",
    sections: [
      [
        "Keep campus calendars distinct",
        "Set one school day when schedules differ across the two cities. Compare the expected attendance denominator and make sure the view separates a cancelled period from a missing class register.",
      ],
      [
        "Review a leadership hand-off",
        "Use a principal from each campus and a trust reviewer. Give each campus one unresolved attendance issue and confirm that the briefing gives leaders enough context to route the issue without giving unrelated staff access.",
      ],
    ],
    faqs: [
      [
        "Can we use a different academic calendar at each campus?",
        "Demonstrate your two calendars and confirm which policies are shared by the group. Verify attendance and approval exceptions on a day the calendars differ.",
      ],
      [
        "What should trust leaders see?",
        "Ask to see counts, exceptions and their owners by campus, with access restricted according to your trust’s policy.",
      ],
    ],
  },
  {
    slug: "belagavi",
    name: "Belagavi",
    source: ["Belagavi district education page", "https://belagavi.nic.in/en/education/"],
    answer:
      "Belagavi schools comparing fee management can test a partial payment, a concession and a correction before month end. Use examples where the office and central accounts team have different roles. Check which receipts and explanations reach families, and whether the finance lead can reconcile the same entries in an export.",
    sections: [
      [
        "Walk a fee correction end to end",
        "Give the accounts office a part-payment and a late concession on the same invoice. Ask it to show the original entry, the effective date of the approved adjustment and what the family’s revised balance shows.",
      ],
      [
        "Test handover at the end of the month",
        "Have the administrator reconcile the collection summary against the export used by the accountant. Ask who reviews timing differences and how a receipt is traced back if payment is recorded against the wrong child.",
      ],
    ],
    faqs: [
      [
        "Can we evaluate our own concession approvals?",
        "Use de-identified fee rules and a real timing example. Agree which employee requests a concession and which employee approves it.",
      ],
      [
        "Can the finance team inspect an export?",
        "Bring the format your accountant needs and ask to compare transaction totals during the evaluation. Confirm any separately scoped setup or integration in writing.",
      ],
    ],
  },
] satisfies {
  slug: string;
  name: string;
  source: [string, string];
  answer: string;
  sections: SearchPage["sections"];
  faqs: SearchPage["faqs"];
}[];

export const regionalPages: SearchPage[] = [
  {
    path: `${base}/`,
    title: "School Management Software for Karnataka Schools",
    description:
      "Plan a school software evaluation around Karnataka State Board, SATS records, fee approvals and Kannada support in your pilot.",
    heading: "School management software for Karnataka schools",
    answer:
      "Karnataka schools can evaluate SquareCampus using their own admissions, attendance, fee and report card requirements. Bring the identifiers and fields your school uses for Karnataka’s official education records and check exports during the demo. Voice-guided setup in Kannada and Hindi is in pilot, with scope agreed for each institution.",
    sections: [
      [
        "Start with SATS and the school’s registers",
        "Use Karnataka’s Student Achievement Tracking System as the reference for fields required by your school. Compare identifiers and effective dates on sample records before assuming any export or integration fits.",
      ],
      [
        "Plan board and language checks",
        "Bring a de-identified State Board result or a different board layout your school actually uses. Involve office staff who work in Kannada and check the school’s wording for family notices.",
      ],
      [
        "Bring the same evaluation to each campus",
        "If your group spans districts, use one representative case for the trust and one local exception from each campus. Assign the owner for reconciling the result.",
      ],
    ],
    links: [
      stateBoard,
      ...cities.map(({ slug, name }): [string, string] => [name, `${base}/${slug}/`]),
    ],
    faqs: [
      [
        "Does SquareCampus submit SATS records?",
        "SATS is Karnataka’s official system. Confirm supported exports and any separately agreed integration before relying on the platform for a government submission.",
      ],
      [
        "Can we evaluate Kannada setup?",
        "Voice-guided setup in Kannada and Hindi is in pilot. Confirm the relevant staff journeys during evaluation.",
      ],
      [
        "Can a CBSE or ICSE school in Karnataka use the same evaluation?",
        "Bring your actual assessment scheme and reporting requirements, then check shared school workflows and board-specific differences in the trial.",
      ],
      [
        "Where is the managed deployment hosted?",
        "SquareCampus runs the standard managed deployment on Microsoft Azure in India. Hosting and data arrangements can be shared in writing.",
      ],
    ],
    sources: [sats, udise],
  },
  ...cities.map(
    ({ slug, name, source, ...copy }): SearchPage => ({
      ...copy,
      path: `${base}/${slug}/`,
      title: `School Management Software in ${name}`,
      heading: `School management software for ${name} schools`,
      description: copy.answer.split(". ")[0] + ".",
      links: [
        ["Karnataka school management software", `${base}/`],
        stateBoard,
        ["Fees", "/fee-management-software-for-schools/"],
        ["Admissions", "/school-admission-management-software/"],
        ["Attendance", "/school-attendance-management-system/"],
        ["Timetable", "/school-timetable-software/"],
        ["Report cards", "/report-card-software/"],
        ["Transport", "/school-transport-management-software/"],
        ["Parent app", "/school-parent-app/"],
      ],
      sources: [source, sats, udise],
    })
  ),
];
