export interface TerraSolution {
  id: string;
  title: string;
  description: string;
  prompt: string;
}

export const terraSolutions: TerraSolution[] = [
  {
    id: "energy-efficiency",
    title: "Energy Efficiency & Audits",
    description: "Improve energy performance and reduce energy costs.",
    prompt:
      "Energy efficiency and energy audit services. Explain how Terra can help assess energy consumption, identify inefficiencies, and improve energy performance.",
  },
  {
    id: "clean-energy",
    title: "Clean Energy & Solar",
    description: "Explore solar energy and clean energy solutions.",
    prompt:
      "Clean energy and solar solutions. Explain Terra's clean energy capabilities and ask what kind of solar or renewable energy project the visitor is considering.",
  },
  {
    id: "automation",
    title: "Automation & IBMS",
    description: "Building management and industrial automation.",
    prompt:
      "Automation and Integrated Building Management Systems. Explain how automation and IBMS can improve building operations, monitoring, and efficiency.",
  },
  {
    id: "prefabricated",
    title: "Prefabricated Structures",
    description: "Modern prefabricated construction solutions.",
    prompt:
      "Prefabricated structures. Explain the benefits and possible applications of prefabricated structures, and ask what type of project the visitor has in mind.",
  },
  {
    id: "press-components",
    title: "Press Components",
    description: "Industrial press components and manufacturing.",
    prompt:
      "Press components and manufacturing. Explain the relevant product or manufacturing enquiry process and ask what component or requirement the visitor wants to discuss.",
  },
  {
    id: "agriculture",
    title: "TRANSFORM & Agriculture",
    description: "Agriculture partnerships and TRANSFORM initiatives.",
    prompt:
      "TRANSFORM and agriculture partnerships. Explain the agriculture partnership enquiry area and ask what kind of agricultural project or collaboration the visitor is interested in.",
  },
  {
    id: "careers",
    title: "Careers",
    description: "Explore career and professional opportunities.",
    prompt:
      "Careers at Terra. Ask what role or department the visitor is interested in and guide them toward the careers enquiry process. Do not invent current vacancies.",
  },
  {
    id: "other-enquiry",
    title: "Other Enquiries",
    description: "Discuss any other questions or requirements.",
    prompt:
      "Other enquiries. Ask the visitor what they would like help with and guide them to the appropriate Terra team.",
  },
];