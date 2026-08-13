import { Service, TeamMember } from "./types";

export const services: Service[] = [
  {
    icon: "📧",
    title: "Inbox & Calendar",
    description:
      "Email management, scheduling, and appointment setting handled with precision.",
  },
  {
    icon: "📊",
    title: "Admin & Data",
    description: "Data entry, research, CRM updates, and document preparation.",
  },
  {
    icon: "🌍",
    title: "Customer Support",
    description:
      "Professional, friendly communication with your clients on your behalf.",
  },
];

export const team: TeamMember[] = [
  {
    name: "Jomar",
    role: "Co-Founder & Operations Lead",
    initial: "J",
    color: "#2563eb",
    bio: "Jomar keeps the wheels turning. He specializes in workflow optimization, client onboarding, and making sure nothing falls through the cracks.",
  },
  {
    name: "Kenneth",
    role: "Co-Founder & Client Success",
    initial: "K",
    color: "#059669",
    bio: "Kenneth is your frontline partner. He handles communications, research, and ensures every client feels like a priority.",
  },
];
