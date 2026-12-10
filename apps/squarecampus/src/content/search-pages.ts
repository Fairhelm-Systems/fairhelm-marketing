export type SearchPage = {
  path: string;
  title: string;
  description: string;
  heading: string;
  answer: string;
  sections: [heading: string, body: string][];
  links: [label: string, href: string][];
  faqs: [question: string, answer: string][];
  sources?: [label: string, href: string][];
  lang?: "hi-IN" | "kn-IN";
  englishPath?: string;
  sample?: string;
  proposal?: string;
};

export const pilotFaqs: SearchPage["faqs"] = [
  [
    "Who approves a proposed change?",
    "An authorised member of staff reviews the evidence and decides whether to accept, edit or dismiss the proposal. The pilot agent watches records, sends approved notifications and proposes follow-up.",
  ],
  [
    "Which records can an agent use?",
    "The workflow runs within its assigned role and pilot scope. Ask to see which data is included, who receives the notification and how to trace an alert back to its source.",
  ],
  [
    "Does pilot access include AEGIS?",
    "AEGIS is live in your pilot. The pilot scope sets the workflows and usage allowances, and the pricing page explains how AI Credits work.",
  ],
];

const agents = [
  {
    slug: "attendance-watcher",
    proposal: "Prepare an attendance follow-up for an authorised person to review.",
    title: "Attendance Watcher for Schools | AEGIS",
    heading: "Catch repeated absences while there is time to follow up",
    description:
      "See how the AEGIS attendance watcher flags absence patterns and prepares a follow-up for staff to review. Live in your pilot.",
    answer:
      "The AEGIS attendance watcher is live in your pilot. It watches attendance records for patterns that merit a closer look, such as several absences in the same fortnight or a class-wide dip. It notifies the assigned staff member and proposes follow-up for review, with the underlying attendance record available.",
    sections: [
      [
        "Check the register before escalating",
        "Use the periods or days your school has already marked. A class that has yet to submit its register needs a different response from a class whose attendance has fallen. Ask the pilot team to show both cases.",
      ],
      [
        "Give the follow-up an owner",
        "The school names the attendance lead who reviews an alert. They can check an approved absence, correct a missing entry through the school workflow, or review the drafted follow-up before contacting a guardian.",
      ],
    ],
    sample:
      "Class 7B recorded four absences across the last ten marked school days. Verify the approved-leave record before deciding whether to contact the guardian.",
    workflow: ["School attendance management", "/school-attendance-management-system/"],
    specificFaq: [
      "Does a watcher alert alter the register?",
      "The watcher proposes follow-up from the recorded pattern. Staff use their existing permissions and attendance workflow to amend a mark after checking the register.",
    ],
  },
  {
    slug: "principal-briefing",
    title: "7:45 a.m. Principal Briefing | AEGIS",
    heading: "The principal’s 7:45 a.m. briefing",
    description:
      "Review attendance trends, pending approvals and expiring offers in one daily AEGIS briefing. Live in your pilot.",
    answer:
      "The AEGIS principal briefing is live in your pilot. The 7:45 a.m. summary brings yesterday’s attendance, open follow-ups, offers nearing expiry and pending approvals into one view. It shows what merits a decision and who owns the next step, so the principal can start with the records that need attention.",
    sections: [
      [
        "Start with yesterday’s evidence",
        "Compare attendance with the recent trend and flag incomplete registers separately. Review the exact dates and campus scope when interpreting a change.",
      ],
      [
        "Send the right people to the right queue",
        "The briefing points leaders to outstanding approvals and offers nearing expiry. Review each item in its workflow and assign the next action using normal school permissions.",
      ],
    ],
    sample:
      "Yesterday’s attendance was 91% against 94% across the previous five marked days. Two admission offers expire tomorrow. One fee concession awaits review.",
    workflow: ["School management system", "/school-management-system/"],
    specificFaq: [
      "Can a trust see one briefing for multiple campuses?",
      "Review campus and role scope in the pilot. Confirm which records a given principal or trust administrator can access before selecting recipients.",
    ],
  },
  {
    slug: "admission-follow-up",
    proposal: "Prepare an admission reminder for an authorised person to review.",
    title: "Admission Offer Follow-up for Schools | AEGIS",
    heading: "Follow up on admission offers before they lapse",
    description:
      "See which admission offers are nearing expiry and review a proposed reminder. AEGIS admission follow-up is live in your pilot.",
    answer:
      "The AEGIS admission follow-up agent is live in your pilot. It checks issued offers for an approaching expiry and missing acceptance, then alerts the admissions team and prepares a reminder for review. An authorised staff member checks the application and approves any guardian message through the school’s workflow.",
    sections: [
      [
        "Decide which offers should surface",
        "Start with an issued offer, its expiry and the current acceptance status. Ask the pilot team to show how an accepted offer drops out of the review queue.",
      ],
      [
        "Approve a reminder through admissions",
        "Use the school’s approved wording and channel. Have staff check extensions or missing documents before they send anything. The original expiry remains in the offer record until an authorised action changes it.",
      ],
    ],
    sample:
      "Three issued offers expire tomorrow and still show no acceptance. Review the offer records and confirm any extensions before approving reminders.",
    workflow: ["School admission management", "/school-admission-management-software/"],
    specificFaq: [
      "Does the agent send a family reminder without approval?",
      "The admissions team reviews the proposed reminder and approves any family communication. Internal alerts use the recipients agreed for the pilot.",
    ],
  },
] satisfies {
  slug: string;
  title: string;
  heading: string;
  description: string;
  answer: string;
  sections: SearchPage["sections"];
  sample: string;
  proposal?: string;
  workflow: SearchPage["links"][number];
  specificFaq: SearchPage["faqs"][number];
}[];

export const agentLinks: SearchPage["links"] = agents.map(({ slug, title }) => [
  title.split(" | ")[0],
  `/aegis/agents/${slug}/`,
]);

const agentPages: SearchPage[] = agents.map(({ slug, workflow, specificFaq, ...agent }) => ({
  ...agent,
  path: `/aegis/agents/${slug}/`,
  links: [["All school AI workflows", "/ai-for-schools/"], workflow],
  faqs: [specificFaq, ...pilotFaqs],
}));

const schoolAi: SearchPage = {
  path: "/ai-for-schools/",
  title: "AI for Schools in India: Agents for School Operations",
  description:
    "Explore AEGIS AI agents for attendance, principal briefings and admission follow-up, with staff approvals and audit trails in your pilot.",
  heading: "AI for schools that helps principals run daily operations",
  answer:
    "AI for school operations helps staff see what needs their attention across attendance, admissions and approvals. AEGIS is live in your pilot. Its always-on agents watch school records, notify the right person and propose a next step, while school staff review evidence and approve any change.",
  sections: [
    [
      "Choose the workflow before choosing the AI",
      "Start with one question your team already asks every morning. Identify its source records, the person who needs the answer and the action that follows. Test what happens when a register or offer status is incomplete.",
    ],
    [
      "Decide what staff can approve",
      "During the pilot, agree the agent’s data scope and who receives alerts. Ask to see an explanation alongside the underlying records and confirm who can approve or dismiss the proposal.",
    ],
    [
      "Try guided setup",
      "Voice-guided setup in Hindi and Kannada is in pilot. Discuss which setup journeys and staff roles are in scope when you plan the evaluation.",
    ],
  ],
  links: [
    ["AEGIS product overview", "/aegis/"],
    ...agentLinks,
    ["Security and data handling", "/security/"],
  ],
  faqs: [
    ...pilotFaqs,
    [
      "Where is the standard deployment hosted?",
      "SquareCampus runs its standard managed deployment on Microsoft Azure in India. Ask for the deployment and data-handling scope in writing during evaluation.",
    ],
  ],
};

const modulePages: SearchPage[] = [
  {
    path: "/school-timetable-software/",
    title: "School Timetable Software and Substitution Planning",
    description:
      "Evaluate school timetable software with a real week of subject periods, room conflicts, cover and publication changes.",
    heading: "School timetable software for periods, rooms and substitutions",
    answer:
      "A school timetable needs to agree with the teachers, rooms and periods available in a real week. Test how it handles a section change, a teacher on leave and a room used by two classes. Ask SquareCampus to confirm timetable and substitution workflows in your evaluation scope.",
    sections: [
      [
        "Use one difficult week in your demo",
        "Bring the period grid, section roster, lab schedule and teacher availability. Check a double-booked room, a part-time teacher with a fixed window and a substitution where a practical lesson needs a qualified teacher.",
      ],
      [
        "Review what happens after publication",
        "Give a change one effective date, publish it to the right staff and keep a record of the original schedule. Ask to see how a teacher verifies whether the change applies once or to each remaining week.",
      ],
      [
        "Check the link to attendance",
        "A teacher needs an accurate class and period roster before marking attendance. Confirm how the school records attendance on assembly days, exam weeks or days with exceptional schedules.",
      ],
    ],
    links: [
      ["School management system", "/school-management-system/"],
      ["Attendance", "/school-attendance-management-system/"],
      ["Report cards", "/report-card-software/"],
    ],
    faqs: [
      [
        "Can I ask for an automatic timetable generator?",
        "Ask to see the exact generation and conflict-resolution workflow before purchase. Confirm automatic generation, substitutions and publishing individually in scope.",
      ],
      [
        "How should we test substitutions?",
        "Ask the vendor to cover one absent teacher, check the replacement’s workload, notify affected staff and preserve what changed in the published schedule.",
      ],
      [
        "Should a timetable import replace all the school’s records?",
        "Start with a sample section and one week. Compare teacher, room, subject and period identifiers before approving a wider migration.",
      ],
      [
        "How is SquareCampus priced?",
        "Every plan includes every generally available module. Confirm timetable availability for your rollout and use the pricing calculator for the annual institution estimate.",
      ],
    ],
  },
  {
    path: "/school-transport-management-software/",
    title: "School Transport Management Software in India",
    description:
      "Evaluate route, stop, transport billing and guardian communication workflows. Use this checklist before buying school transport software.",
    heading: "School transport software for routes, stops and fee records",
    answer:
      "School transport software should connect a student’s stop and effective route dates with transport charges and messages to the right guardians. Use a mid-term stop change as a test. SquareCampus can discuss scope with your team. Live school bus GPS tracking is outside the current pilot.",
    sections: [
      [
        "Reconcile the route list with the fee register",
        "Check that stop names and route identifiers are the same in the transport roster and billing. Use a student who changes stops halfway through a billing period and ask who approves any fee adjustment.",
      ],
      [
        "Test a delayed trip with the right recipient group",
        "Take a late bus and confirm staff know which families need the message. Review who picks the recipients and how the school checks that the alert did not reach unrelated routes.",
      ],
      [
        "Separate physical tracking from administrative records",
        "Ask who owns hardware installation, GPS coverage and device support. For SquareCampus, confirm which administrative transport workflows fit the agreed evaluation and use a separate provider if live GPS is essential.",
      ],
    ],
    links: [
      ["School management system", "/school-management-system/"],
      ["Fees", "/fee-management-software-for-schools/"],
      ["Parent communication", "/parent-communication-app-for-schools/"],
      ["School transport buying guide", "/blog/school-transport-management-india/"],
    ],
    faqs: [
      [
        "Does the SquareCampus pilot include live GPS?",
        "Live school bus GPS tracking is outside the current pilot. Bring tracking requirements separately so your school can assess the right device and service provider.",
      ],
      [
        "How can we test transport fee rules?",
        "Bring a stop change, a withdrawal and your fee schedule. Ask how the effective date and approval record carry through to billing and reconciliation.",
      ],
      [
        "What should a guardian see?",
        "Agree what a family can see about its own stop and alerts and who can send a message. Validate the workflow before rollout.",
      ],
      [
        "What records should we bring?",
        "Bring a de-identified route list, transport fee rules and sample stop changes. Avoid sharing identifiable student records during an initial demo.",
      ],
    ],
  },
  {
    path: "/report-card-software/",
    title: "School Report Card Software for CBSE, ICSE and State Boards",
    description:
      "Evaluate marks entry, moderation and report card publication. Confirm your school’s board-specific layout and correction process.",
    heading: "School report card software for marks, moderation and publication",
    answer:
      "Report card software takes approved marks through grading, moderation, publication and correction. Bring one real board layout and a sample result with a missing or disputed mark. SquareCampus can demonstrate the exam and results workflow and confirm which report card layouts are available for your school.",
    sections: [
      [
        "Use your own assessment scheme",
        "Bring subject weightings, grade bands and how the school records absences. Check one assessment carried forward into the term and one subject with a practical component.",
      ],
      [
        "Test the correction route",
        "Pick a mark that needs to change after moderation. Ask who can reopen it, whether the published version is recorded and how affected families get the corrected result.",
      ],
      [
        "Inspect the final output",
        "Ask to see the board layout and the accessible print or download format with a sample class. Confirm template coverage in writing before promising the format to staff.",
      ],
    ],
    links: [
      ["School management system", "/school-management-system/"],
      ["Exam management", "/school-exam-management-software/"],
      ["Timetable", "/school-timetable-software/"],
    ],
    faqs: [
      [
        "Are all board layouts available?",
        "Bring the exact layout you use and confirm support in the agreed deployment scope. Board names alone do not identify a school’s grading or report card requirements.",
      ],
      [
        "Who can approve a corrected mark?",
        "Confirm the permitted staff roles, required reason and approval route before publication. Review the before-and-after record in the demo.",
      ],
      [
        "Can families see draft results?",
        "Ask to test permissions with a staff reviewer and a family account before publication. Confirm when the approved result becomes available.",
      ],
      [
        "What should we migrate?",
        "Agree whether the start needs past marks, final results or just current-year records. Confirm source, format and ownership of the reconciliation.",
      ],
    ],
  },
  {
    path: "/school-parent-app/",
    title: "Parent App for Schools: Fees, Attendance and Circulars",
    description:
      "Plan a parent app around attendance, fee updates, circulars and results. Confirm supported workflows, languages and branding before rollout.",
    heading: "A parent app for school updates families can act on",
    answer:
      "A school parent app should help a guardian see the right child’s attendance, fee updates, notices and results without searching through unrelated messages. Start with one family’s common tasks. Confirm mobile workflows, language coverage, fees and store branding for your SquareCampus rollout before announcing them to families.",
    sections: [
      [
        "Check a family with two children",
        "Test the guardian’s access to two children in different grades. Verify the account can distinguish fee balances and class-specific notices while keeping other students’ information private.",
      ],
      [
        "Test the action a notice asks for",
        "Use a change in school hours or a consent request. Ask who sends it, how staff see acknowledgement and what the office does if a family cannot use the app.",
      ],
      [
        "Check language and branding together",
        "Have guardians review terminology on a real phone. Voice-guided setup in Hindi and Kannada is in pilot. Confirm supported parent-facing languages, distribution and any white-label service before rollout.",
      ],
    ],
    links: [
      ["School management system", "/school-management-system/"],
      ["Parent communication", "/parent-communication-app-for-schools/"],
      ["Attendance", "/school-attendance-management-system/"],
      ["Report cards", "/report-card-software/"],
    ],
    faqs: [
      [
        "Which parent workflows are available?",
        "Ask to see fee status, attendance, circulars and results on a real parent account. Confirm which workflows and channels are included in your rollout.",
      ],
      [
        "Can parents use Hindi or Kannada?",
        "Voice-guided setup in Hindi and Kannada is in pilot. Confirm parent app language coverage and test the school’s own notices during evaluation.",
      ],
      [
        "Can our school use its own app branding?",
        "The pricing page lists white-label app setup by plan and the conditions that apply. Confirm store publishing and ongoing maintenance in the order scope.",
      ],
      [
        "Should families receive every alert?",
        "Agree which alerts need acknowledgement, who receives them and what happens when a contact record changes. Test the recipient rules before activating messages.",
      ],
    ],
  },
];

const categoryPages: SearchPage[] = [
  {
    path: "/school-erp-software-india/",
    title: "Looking for a School ERP? Meet the Enterprise School OS",
    description:
      "Looking for a school ERP in India? Meet the Enterprise School OS. Compare board needs, annual INR pricing and a school pilot.",
    heading: "Looking for a school ERP? Meet the Enterprise School OS",
    answer:
      "SquareCampus connects admissions, attendance, fees, examinations and communication for Indian schools and trusts using one governed record. Use board requirements, named workflow owners and a transparent licence calculation to compare products. Test one workflow during evaluation with the staff responsible for each hand-off.",
    sections: [
      [
        "Compare on an Indian academic calendar",
        "Bring term dates, final examinations and a real fee cycle. Set one parallel-run window when school staff can check results from both systems.",
      ],
      [
        "See the same workflow through",
        "Ask a vendor to take an application from offer to enrolment, then show the finance team where the fee record came from and what happens when a guardian disputes it.",
      ],
    ],
    links: [
      ["What is SquareCampus?", "/what-is-squarecampus/"],
      ["Buyer comparison table", "/compare/best-school-management-software-india/"],
    ],
    faqs: [
      [
        "How is annual pricing calculated?",
        "SquareCampus publishes INR rates across progressive student slabs. The calculator shows GST and optional services separately.",
      ],
      [
        "What happens before rollout?",
        "The school and SquareCampus agree which records, staff, dates and acceptance checks the deployment covers before activation.",
      ],
    ],
  },
  {
    path: "/educational-erp/",
    title: "Educational ERP? Meet the Enterprise School OS",
    description:
      "Looking for an educational ERP? Meet the Enterprise School OS for schools and trusts. Review shared governance and campus workflows.",
    heading: "Looking for an educational ERP? Meet the Enterprise School OS",
    answer:
      "Educational institutions need common records, access rules and a clear trail of decisions. SquareCampus connects these for schools and trusts while campuses keep responsibility for daily work. Universities can request a separate assessment of integration, workflow and deployment needs before agreeing any scope.",
    sections: [
      [
        "Separate trust decisions from campus work",
        "Use one campus exception to test who can raise a request, who approves it and which other campuses can see it.",
      ],
      [
        "Map university scope before choosing a platform",
        "List which existing records need to remain authoritative and what data should move. Confirm the boundaries of any university pilot in a written scope.",
      ],
    ],
    links: [
      ["Multi-campus school software", "/multi-campus-school-management-software/"],
      ["Higher education enquiries", "/launch-partners/higher-education/"],
    ],
    faqs: [
      [
        "Can we evaluate one campus first?",
        "Discuss a bounded evaluation with named people, workflows and success criteria.",
      ],
      [
        "Does a school pilot include university deployment?",
        "Higher-education requirements are assessed separately. Share the workflows and existing systems as part of the enquiry.",
      ],
    ],
  },
  {
    path: "/school-management-software-india/",
    title: "School Management Software in India | SquareCampus",
    description:
      "Evaluate school management software for India with a repeatable demo, public INR student pricing and an agreed pilot scope.",
    heading: "School management software for Indian schools and trusts",
    answer:
      "Choosing school management software for India starts with the records your office handles every day and the approvals staff need to complete that work. Compare admissions, fees, attendance and exams with one prototype case. Ask vendors to show the scope and annual cost for your actual student count.",
    sections: [
      [
        "Write the test script first",
        "Ask every vendor to run the same example, including a data correction after approval and an export sample.",
      ],
      [
        "Agree the institution’s exit route",
        "Confirm data formats, who can request an export, how the vendor verifies it, and which commercial terms apply.",
      ],
    ],
    links: [
      ["School management system", "/school-management-system/"],
      ["Compare school systems", "/compare/best-school-management-software-india/"],
    ],
    faqs: [
      [
        "Should we choose by number of modules?",
        "Start with the work you need to run each day. Check how a change in one workflow is visible to the next person, alongside module coverage.",
      ],
      [
        "Can we see the price first?",
        "SquareCampus publishes annual rates, student slabs, allowances and separately priced services. Use the calculator for your school’s student count.",
      ],
    ],
  },
  {
    path: "/school-attendance-app/",
    title: "School Attendance App for Teachers | SquareCampus",
    description:
      "Evaluate an attendance app with a real class register, late arrivals, corrections and parent follow-up.",
    heading: "School attendance app for a teacher’s real class register",
    answer:
      "A school attendance app should let a teacher mark the class they are assigned and hand off exceptions without losing the reasons behind them. In a demo, use a late arrival, an absent pupil and a mistaken mark. Confirm which devices and notification channels fit your rollout.",
    sections: [
      [
        "Run a classroom-sized trial",
        "Ask teachers to use an ordinary class roster and switch between two periods without touching another teacher’s records.",
      ],
      [
        "Pause before contacting families",
        "Check approved leave and incomplete registers first. Ask to see what triggers a staff follow-up and who approves a message to guardians.",
      ],
    ],
    links: [
      ["Attendance management system", "/school-attendance-management-system/"],
      ["AEGIS attendance watcher", "/aegis/agents/attendance-watcher/"],
    ],
    faqs: [
      [
        "Can a teacher correct a submitted mark?",
        "Ask to see the role, reason and audit trail for a correction after the register is submitted.",
      ],
      [
        "What devices work?",
        "Confirm device, browser and connectivity requirements with the team using the school’s normal classroom setup.",
      ],
    ],
  },
];

export const searchPages = [schoolAi, ...agentPages, ...modulePages, ...categoryPages];
