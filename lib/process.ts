export type Phase = {
  id: string;
  short: string;
  title: string;
  duration: string;
  weeks: number;
  description: string;
  deliverables: string[];
  /** Describes the drawing shown beside this phase. */
  graphic: string;
};

export const phases: Phase[] = [
  {
    id: "audit",
    short: "Audit",
    title: "GTM Audit",
    duration: "Week 1",
    weeks: 1,
    description:
      "We map your tech stack, follow your data from tool to tool and find where leads and time are being lost.",
    deliverables: ["Tech stack inventory", "Data flow diagrams", "Gap analysis report", "Priority recommendations"],
    graphic: "Four separate tools, out of line and not connected",
  },
  {
    id: "design",
    short: "Design",
    title: "Solution Design",
    duration: "Week 2",
    weeks: 1,
    description:
      "We turn the audit into a plan for your business, with technical specs and workflow diagrams you approve before we build.",
    deliverables: ["Solution architecture", "Technical specifications", "Workflow diagrams", "Implementation roadmap"],
    graphic: "The same four tools drawn as an outline plan with planned connections",
  },
  {
    id: "build",
    short: "Build",
    title: "Implementation",
    duration: "Weeks 3–6",
    weeks: 4,
    description:
      "We build, connect and configure your systems. This is the longest phase and covers integrations, automation and data migration.",
    deliverables: ["System integrations", "Automation workflows", "Data migration", "Custom configurations"],
    graphic: "The four tools built and connected",
  },
  {
    id: "test",
    short: "Test",
    title: "Testing & Optimization",
    duration: "Week 7",
    weeks: 1,
    description:
      "We test every workflow, check the data is accurate and fix what we find before your team depends on it.",
    deliverables: ["Test results", "Performance optimization", "Data validation", "User acceptance testing"],
    graphic: "A check mark above each connected tool",
  },
  {
    id: "launch",
    short: "Launch",
    title: "Launch & Training",
    duration: "Week 8",
    weeks: 1,
    description:
      "We switch on the new system, train your team and hand over the documentation so everyone can use it with confidence.",
    deliverables: ["System launch", "Team training sessions", "Documentation", "Ongoing support plan"],
    graphic: "The finished system live, with data moving between the tools",
  },
];
