import type { CustomerProfile, CustomerSummary } from "@/lib/customer-management/types";

export const CUSTOMER_PLACEHOLDERS: CustomerSummary[] = [
  {
    id: "customer-001",
    companyName: "Orion Retail Group",
    contactPerson: "Nadia Cohen",
    phone: "+1 555 0134",
    email: "nadia@orionretail.com",
    numberOfProjects: 8,
    lastActivity: "2026-07-21",
  },
  {
    id: "customer-002",
    companyName: "Nova Education",
    contactPerson: "Daniel Regev",
    phone: "+1 555 0188",
    email: "daniel@nova-edu.com",
    numberOfProjects: 5,
    lastActivity: "2026-07-20",
  },
  {
    id: "customer-003",
    companyName: "Axis Workspace",
    contactPerson: "Maya Levin",
    phone: "+1 555 0214",
    email: "maya@axisworkspace.com",
    numberOfProjects: 11,
    lastActivity: "2026-07-19",
  },
  {
    id: "customer-004",
    companyName: "Vertex Events",
    contactPerson: "Eli Abramov",
    phone: "+1 555 0248",
    email: "eli@vertexevents.com",
    numberOfProjects: 3,
    lastActivity: "2026-07-18",
  },
];

export const CUSTOMER_PROFILE_PLACEHOLDERS: Record<string, CustomerProfile> = {
  "customer-001": {
    id: "customer-001",
    companyName: "Orion Retail Group",
    contactPerson: "Nadia Cohen",
    phone: "+1 555 0134",
    email: "nadia@orionretail.com",
    numberOfProjects: 8,
    lastActivity: "2026-07-21",
    companyAddress: "220 Market Street, New York, NY",
    companyType: "Retail Group",
    website: "orionretail.com",
    notes: "Priority account with recurring rollouts across premium retail locations.",
    relatedProjects: [
      { id: "project-001", projectName: "City Center Mall Audio Upgrade", status: "Analyzing", lastUpdated: "2026-07-21" },
      { id: "project-004", projectName: "Arena Expansion Phase 2", status: "Draft", lastUpdated: "2026-07-19" },
      { id: "project-005", projectName: "Logistics Hub Announcement System", status: "Archived", lastUpdated: "2026-07-08" },
    ],
    timeline: [
      { id: "timeline-001", title: "New project created", description: "City Center Mall Audio Upgrade was added to the pipeline.", timestamp: "2026-07-21 09:12" },
      { id: "timeline-002", title: "Site feedback received", description: "The team shared revised ceiling height measurements.", timestamp: "2026-07-20 16:47" },
      { id: "timeline-003", title: "Draft archived", description: "Previous warehouse announcement plan moved to archive.", timestamp: "2026-07-08 10:20" },
    ],
  },
  "customer-002": {
    id: "customer-002",
    companyName: "Nova Education",
    contactPerson: "Daniel Regev",
    phone: "+1 555 0188",
    email: "daniel@nova-edu.com",
    numberOfProjects: 5,
    lastActivity: "2026-07-20",
    companyAddress: "18 Campus Way, Boston, MA",
    companyType: "Education",
    website: "nova-edu.com",
    notes: "Regular conference and classroom deployments with strong sensitivity to scheduling.",
    relatedProjects: [
      { id: "project-002", projectName: "North Campus Conference Renewal", status: "Waiting For Customer", lastUpdated: "2026-07-20" },
      { id: "project-003", projectName: "Riverside Office Paging Plan", status: "Completed", lastUpdated: "2026-07-17" },
    ],
    timeline: [
      { id: "timeline-004", title: "Specification updated", description: "New room restrictions were added to the conference renewal.", timestamp: "2026-07-20 16:47" },
      { id: "timeline-005", title: "Proposal approved", description: "The paging plan for Riverside Office was accepted.", timestamp: "2026-07-17 11:30" },
    ],
  },
  "customer-003": {
    id: "customer-003",
    companyName: "Axis Workspace",
    contactPerson: "Maya Levin",
    phone: "+1 555 0214",
    email: "maya@axisworkspace.com",
    numberOfProjects: 11,
    lastActivity: "2026-07-19",
    companyAddress: "77 Station Avenue, Chicago, IL",
    companyType: "Corporate Office",
    website: "axisworkspace.com",
    notes: "Long-term client with recurring office, paging, and meeting-room system needs.",
    relatedProjects: [
      { id: "project-003", projectName: "Riverside Office Paging Plan", status: "Completed", lastUpdated: "2026-07-17" },
      { id: "project-006", projectName: "HQ Lobby Audio Refresh", status: "Analyzing", lastUpdated: "2026-07-19" },
    ],
    timeline: [
      { id: "timeline-006", title: "Maintenance request logged", description: "Lobby audio refresh scope was confirmed.", timestamp: "2026-07-19 14:10" },
      { id: "timeline-007", title: "Project completed", description: "Riverside Office Paging Plan moved to completed status.", timestamp: "2026-07-17 09:02" },
    ],
  },
  "customer-004": {
    id: "customer-004",
    companyName: "Vertex Events",
    contactPerson: "Eli Abramov",
    phone: "+1 555 0248",
    email: "eli@vertexevents.com",
    numberOfProjects: 3,
    lastActivity: "2026-07-18",
    companyAddress: "402 Event Plaza, Las Vegas, NV",
    companyType: "Events",
    website: "vertexevents.com",
    notes: "High-visibility live-performance client with multi-zone event requirements.",
    relatedProjects: [
      { id: "project-004", projectName: "Arena Expansion Phase 2", status: "Draft", lastUpdated: "2026-07-19" },
    ],
    timeline: [
      { id: "timeline-008", title: "Kickoff call complete", description: "Scope and venue constraints were reviewed with the client.", timestamp: "2026-07-18 12:22" },
    ],
  },
};

export function getCustomerProfile(customerId: string) {
  return CUSTOMER_PROFILE_PLACEHOLDERS[customerId] ?? CUSTOMER_PROFILE_PLACEHOLDERS["customer-001"];
}