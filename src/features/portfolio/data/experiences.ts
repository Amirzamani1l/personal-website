import type { Experience } from "../types/experiences";

export const EXPERIENCES: Experience[] = [
  {
    id: "margin-labs",
    companyName: "MARGIN Labs · Self-employed",
    companyLogo: "/logo.jpg",
    isCurrentEmployer: true,
    positions: [
      {
        id: "intelligent-systems-developer",
        title: "Intelligent Systems & Automation Developer",
        employmentPeriod: { start: "01.2026" },
        employmentType: "Freelance",
        icon: "code",
        isExpanded: true,
        description: `- Designing and developing AI-powered systems and automation solutions for businesses, independently of full-time roles.
- Built an AI-agent-based automation platform for business workflows, task execution, and CRM integration.
- Designed and developed RESTful APIs, databases, admin dashboards, and authentication systems using Python, PHP, and JavaScript.
- Developed computer vision applications in Python, including face recognition, hand tracking, and OCR.
- Open-source contributions include two pull requests to MNE-Python ([#14833](https://github.com/mne-tools/mne-python/pull/14833), [#14834](https://github.com/mne-tools/mne-python/pull/14834)).`,
        skills: ["Python","C++","Computer Vision","OpenCV","Embedded Systems","IoT","Flask","REST APIs","Linux","AI Agents"],
      },
    ],
  },
];
