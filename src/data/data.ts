import { Usage } from "./schema"

export const roles: { value: string; label: string }[] = [
  {
    value: "admin",
    label: "Admin",
  },
  {
    value: "member",
    label: "Member",
  },
  {
    value: "viewer",
    label: "Viewer",
  },
  {
    value: "contributor",
    label: "Contributor",
  },
]

export const statuses: { value: string; label: string; variant: string }[] = [
  {
    value: "live",
    label: "Live",
    variant: "success",
  },
  {
    value: "inactive",
    label: "Inactive",
    variant: "neutral",
  },
  {
    value: "archived",
    label: "Archived",
    variant: "warning",
  },
]

export const regions: { value: string; label: string }[] = [
  {
    value: "US-West 1",
    label: "US-West 1",
  },
  {
    value: "US-West 2",
    label: "US-West 2",
  },
  {
    value: "US-East 1",
    label: "US-East 1",
  },
  {
    value: "US-East 2",
    label: "US-East 2",
  },
  {
    value: "EU-West 1",
    label: "EU-West 1",
  },
  {
    value: "EU-North 1",
    label: "EU-North 1",
  },
  {
    value: "EU-Central 1",
    label: "EU-Central 1",
  },
]

export const conditions: { value: string; label: string }[] = [
  {
    value: "is-equal-to",
    label: "is equal to",
  },
  {
    value: "is-between",
    label: "is between",
  },
  {
    value: "is-greater-than",
    label: "is greater than",
  },
  {
    value: "is-less-than",
    label: "is less than",
  },
]

export const users: {
  name: string
  initials: string
  email: string
  role: string
}[] = [
  {
    name: "Emma Stone",
    initials: "ES",
    email: "a.stone@gmail.com",
    role: "viewer",
  },
  {
    name: "Alissia McCalister",
    initials: "AM",
    email: "a.stone@gmail.com",
    role: "viewer",
  },
  {
    name: "Emily Luisa Bernacle",
    initials: "EB",
    email: "e.luis.bernacle@gmail.com",
    role: "member",
  },
  {
    name: "Aaron Wave",
    initials: "AW",
    email: "a.flow@acme.com",
    role: "contributor",
  },
  {
    name: "Thomas Palstein",
    initials: "TP",
    email: "t.palstein@acme.com",
    role: "viewer",
  },
  {
    name: "Sarah Johnson",
    initials: "SJ",
    email: "s.johnson@gmail.com",
    role: "admin",
  },
  {
    name: "Megan Katherina Brown",
    initials: "MB",
    email: "m.lovelybrown@gmail.com",
    role: "contributor",
  },
]

export const invitedUsers: {
  initials: string
  email: string
  role: string
  expires: number
}[] = [
  {
    initials: "LP",
    email: "lydia.posh@gmail.com",
    role: "viewer",
    expires: 12,
  },
  {
    initials: "AW",
    email: "awidburg@bluewin.ch",
    role: "viewer",
    expires: 8,
  },
]

export const usage: Usage[] = [
  {
    owner: "John Doe",
    status: "live",
    costs: 5422.35,
    region: "US-West 1",
    stability: 99,
    lastEdited: "23/09/2023 13:00",
  },
  {
    owner: "Jane Smith",
    status: "live",
    costs: 6087.11,
    region: "US-East 2",
    stability: 91,
    lastEdited: "22/09/2023 10:45",
  },
  {
    owner: "Alejandro Garcia",
    status: "live",
    costs: 7234.56,
    region: "EU-West 1",
    stability: 12,
    lastEdited: "17/05/2021 08:32",
  },
  {
    owner: "Wei Zhang",
    status: "inactive",
    costs: 0,
    region: "US-West 2",
    stability: 0,
    lastEdited: "10/11/2022 15:24",
  },
  {
    owner: "Maria Rossi",
    status: "live",
    costs: 8190.77,
    region: "US-East 1",
    stability: 8,
    lastEdited: "05/06/2023 12:16",
  },
  {
    owner: "Nina Müller",
    status: "archived",
    costs: 7609.32,
    region: "EU-North 1",
    stability: 20,
    lastEdited: "23/01/2022 11:11",
  },
  {
    owner: "Liam O'Sullivan",
    status: "live",
    costs: 5204.98,
    region: "US-West 1",
    stability: 18,
    lastEdited: "14/03/2023 14:45",
  },
  {
    owner: "Amir Fleischlin",
    status: "inactive",
    costs: 0,
    region: "EU-Central 1",
    stability: 0,
    lastEdited: "12/02/2023 09:12",
  },
  {
    owner: "Yuki Tanaka",
    status: "live",
    costs: 9874.56,
    region: "US-East 1",
    stability: 6,
    lastEdited: "19/08/2022 16:03",
  },
  {
    owner: "Fatima Al-Farsi",
    status: "live",
    costs: 5486.99,
    region: "EU-West 1",
    stability: 12,
    lastEdited: "29/11/2021 17:25",
  },
  {
    owner: "Olga Ivanova",
    status: "live",
    costs: 6120.45,
    region: "US-West 2",
    stability: 9,
    lastEdited: "07/12/2023 07:14",
  },
  {
    owner: "Pierre Dubois",
    status: "live",
    costs: 4834.11,
    region: "EU-Central 1",
    stability: 15,
    lastEdited: "28/04/2023 10:45",
  },
  {
    owner: "Sara Johansson",
    status: "live",
    costs: 5302.22,
    region: "US-East 2",
    stability: 97,
    lastEdited: "03/10/2022 08:33",
  },
  {
    owner: "Ahmed Hassan",
    status: "live",
    costs: 6221.54,
    region: "US-West 1",
    stability: 11,
    lastEdited: "22/07/2022 14:16",
  },
  {
    owner: "Emily Brown",
    status: "archived",
    costs: 6129.99,
    region: "EU-North 1",
    stability: 22,
    lastEdited: "18/01/2022 12:45",
  },
  {
    owner: "Carlos Sanchez",
    status: "live",
    costs: 4850.33,
    region: "US-East 1",
    stability: 13,
    lastEdited: "05/06/2021 18:33",
  },
  {
    owner: "Hannah Kim",
    status: "live",
    costs: 7902.11,
    region: "EU-West 1",
    stability: 91,
    lastEdited: "11/05/2023 11:00",
  },
  {
    owner: "David Johnson",
    status: "live",
    costs: 6789.77,
    region: "US-West 2",
    stability: 10,
    lastEdited: "19/09/2023 17:17",
  },
  {
    owner: "Linda Anderson",
    status: "live",
    costs: 7434.22,
    region: "US-East 2",
    stability: 9,
    lastEdited: "27/03/2023 14:28",
  },
  {
    owner: "Michael Lee",
    status: "archived",
    costs: 7290.01,
    region: "EU-Central 1",
    stability: 12,
    lastEdited: "23/11/2022 15:13",
  },
  {
    owner: "Sophia Lopez",
    status: "live",
    costs: 8921.34,
    region: "EU-North 1",
    stability: 16,
    lastEdited: "08/05/2023 08:56",
  },
  {
    owner: "Robert White",
    status: "live",
    costs: 6834.23,
    region: "US-West 1",
    stability: 8,
    lastEdited: "29/04/2022 19:27",
  },
  {
    owner: "Mia Wang",
    status: "inactive",
    costs: 0,
    region: "US-West 2",
    stability: 14,
    lastEdited: "30/12/2023 13:01",
  },
  {
    owner: "James Taylor",
    status: "live",
    costs: 4321.56,
    region: "EU-West 1",
    stability: 5,
    lastEdited: "18/06/2021 10:49",
  },
  {
    owner: "Victoria Martinez",
    status: "archived",
    costs: 5120.33,
    region: "US-East 1",
    stability: 19,
    lastEdited: "24/02/2022 14:02",
  },
  {
    owner: "William Harris",
    status: "live",
    costs: 9211.42,
    region: "EU-North 1",
    stability: 11,
    lastEdited: "22/07/2021 12:33",
  },
  {
    owner: "Isabella Clark",
    status: "inactive",
    costs: 0,
    region: "US-East 2",
    stability: 6,
    lastEdited: "13/09/2022 16:22",
  },
  {
    owner: "Alexander Young",
    status: "live",
    costs: 4534.88,
    region: "US-West 1",
    stability: 17,
    lastEdited: "09/10/2023 17:44",
  },
  {
    owner: "Grace Patel",
    status: "live",
    costs: 8245.99,
    region: "EU-Central 1",
    stability: 9,
    lastEdited: "29/07/2022 11:56",
  },
  {
    owner: "Daniel Wilson",
    status: "archived",
    costs: 7890.77,
    region: "EU-West 1",
    stability: 14,
    lastEdited: "10/11/2021 15:08",
  },
  {
    owner: "Charlotte Thompson",
    status: "live",
    costs: 8911.44,
    region: "US-East 1",
    stability: 10,
    lastEdited: "06/08/2021 09:17",
  },
  {
    owner: "Olivia Anderson",
    status: "inactive",
    costs: 0,
    region: "EU-West 1",
    stability: 12,
    lastEdited: "25/05/2022 10:05",
  },
  {
    owner: "Henry Brown",
    status: "live",
    costs: 5500.12,
    region: "US-West 2",
    stability: 15,
    lastEdited: "07/01/2023 08:33",
  },
  {
    owner: "Ethan Davis",
    status: "live",
    costs: 7200.98,
    region: "EU-Central 1",
    stability: 8,
    lastEdited: "21/09/2023 13:00",
  },
  {
    owner: "Amelia Wilson",
    status: "live",
    costs: 8321.56,
    region: "US-East 2",
    stability: 18,
    lastEdited: "12/06/2021 11:45",
  },
  {
    owner: "Lucas Martin",
    status: "live",
    costs: 4534.99,
    region: "US-West 1",
    stability: 11,
    lastEdited: "30/03/2022 14:14",
  },
  {
    owner: "Mason Clark",
    status: "live",
    costs: 6890.11,
    region: "EU-North 1",
    stability: 7,
    lastEdited: "14/05/2023 12:36",
  },
  {
    owner: "Emma Robinson",
    status: "live",
    costs: 7990.01,
    region: "US-East 1",
    stability: 13,
    lastEdited: "18/10/2022 09:25",
  },
  {
    owner: "Benjamin Lewis",
    status: "archived",
    costs: 5412.23,
    region: "EU-Central 1",
    stability: 20,
    lastEdited: "22/02/2022 15:55",
  },
  {
    owner: "Ava Walker",
    status: "live",
    costs: 7123.98,
    region: "US-West 2",
    stability: 9,
    lastEdited: "27/08/2023 18:33",
  },
  {
    owner: "Elijah Young",
    status: "live",
    costs: 6445.33,
    region: "EU-West 1",
    stability: 8,
    lastEdited: "02/07/2021 17:14",
  },
  {
    owner: "Sophia Hall",
    status: "inactive",
    costs: 0,
    region: "US-East 1",
    stability: 10,
    lastEdited: "15/04/2023 10:45",
  },
  {
    owner: "Matthew Harris",
    status: "live",
    costs: 7634.67,
    region: "EU-North 1",
    stability: 11,
    lastEdited: "06/09/2023 11:23",
  },
  {
    owner: "Aiden Thompson",
    status: "archived",
    costs: 4900.88,
    region: "US-West 1",
    stability: 14,
    lastEdited: "20/10/2021 16:05",
  },
  {
    owner: "Chloe Martinez",
    status: "live",
    costs: 5234.44,
    region: "US-East 2",
    stability: 17,
    lastEdited: "11/11/2023 08:55",
  },
  {
    owner: "Oliver Davis",
    status: "inactive",
    costs: 0,
    region: "EU-West 1",
    stability: 12,
    lastEdited: "18/08/2022 14:34",
  },
  {
    owner: "Emily Clark",
    status: "live",
    costs: 7688.55,
    region: "EU-Central 1",
    stability: 9,
    lastEdited: "22/04/2023 12:11",
  },
  {
    owner: "Jack Lewis",
    status: "archived",
    costs: 6344.89,
    region: "US-West 2",
    stability: 19,
    lastEdited: "10/02/2021 11:45",
  },
  {
    owner: "Lily Walker",
    status: "live",
    costs: 5003.78,
    region: "EU-West 1",
    stability: 8,
    lastEdited: "23/07/2022 14:33",
  },
  {
    owner: "Jackson Martinez",
    status: "inactive",
    costs: 0,
    region: "US-East 1",
    stability: 7,
    lastEdited: "07/05/2023 09:27",
  },
  {
    owner: "Avery Hall",
    status: "live",
    costs: 8432.45,
    region: "EU-Central 1",
    stability: 11,
    lastEdited: "16/03/2022 15:44",
  },
  {
    owner: "Logan Harris",
    status: "archived",
    costs: 7120.39,
    region: "EU-North 1",
    stability: 21,
    lastEdited: "01/01/2022 16:18",
  },
]

export type Quote = {
  region: string
  project: {
    company: string
    size: string
    probability: string
    duration: string
    assigned: { initials: string }[]
    status: string
  }[]
}

export const quotes: Quote[] = [
  {
    region: "North America",
    project: [
      {
        company: "Acme Corp",
        size: "$125,000",
        probability: "85%",
        duration: "6 months",
        assigned: [{ initials: "ES" }, { initials: "JD" }],
        status: "Sent",
      },
      {
        company: "Tech Solutions",
        size: "$89,000",
        probability: "70%",
        duration: "4 months",
        assigned: [{ initials: "HG" }],
        status: "Drafted",
      },
      {
        company: "Global Industries",
        size: "$250,000",
        probability: "95%",
        duration: "12 months",
        assigned: [{ initials: "AM" }, { initials: "JD" }, { initials: "ES" }],
        status: "Closed",
      },
    ],
  },
  {
    region: "Europe",
    project: [
      {
        company: "Nordic Systems",
        size: "$180,000",
        probability: "60%",
        duration: "8 months",
        assigned: [{ initials: "MW" }],
        status: "Sent",
      },
      {
        company: "Berlin Tech GmbH",
        size: "$95,000",
        probability: "75%",
        duration: "5 months",
        assigned: [{ initials: "KL" }, { initials: "RS" }],
        status: "Drafted",
      },
    ],
  },
  {
    region: "Asia Pacific",
    project: [
      {
        company: "Tokyo Digital",
        size: "$320,000",
        probability: "80%",
        duration: "10 months",
        assigned: [{ initials: "YT" }, { initials: "SK" }],
        status: "Sent",
      },
      {
        company: "Sydney Solutions",
        size: "$145,000",
        probability: "90%",
        duration: "7 months",
        assigned: [{ initials: "JB" }],
        status: "Closed",
      },
    ],
  },
]

// Chart data for monitoring page
export const dataChart = [
  { date: "Jan", "Current year": 45, "Same period last year": 38 },
  { date: "Feb", "Current year": 52, "Same period last year": 42 },
  { date: "Mar", "Current year": 48, "Same period last year": 45 },
  { date: "Apr", "Current year": 61, "Same period last year": 50 },
  { date: "May", "Current year": 55, "Same period last year": 48 },
  { date: "Jun", "Current year": 67, "Same period last year": 55 },
  { date: "Jul", "Current year": 72, "Same period last year": 60 },
  { date: "Aug", "Current year": 68, "Same period last year": 58 },
  { date: "Sep", "Current year": 75, "Same period last year": 62 },
  { date: "Oct", "Current year": 80, "Same period last year": 65 },
  { date: "Nov", "Current year": 78, "Same period last year": 68 },
  { date: "Dec", "Current year": 85, "Same period last year": 72 },
]

export const dataChart2 = [
  { date: "Jan", Quotes: 12000, "Total deal size": 45000 },
  { date: "Feb", Quotes: 15000, "Total deal size": 52000 },
  { date: "Mar", Quotes: 18000, "Total deal size": 61000 },
  { date: "Apr", Quotes: 22000, "Total deal size": 75000 },
  { date: "May", Quotes: 19000, "Total deal size": 68000 },
  { date: "Jun", Quotes: 25000, "Total deal size": 82000 },
  { date: "Jul", Quotes: 28000, "Total deal size": 95000 },
  { date: "Aug", Quotes: 24000, "Total deal size": 88000 },
  { date: "Sep", Quotes: 30000, "Total deal size": 105000 },
  { date: "Oct", Quotes: 32000, "Total deal size": 112000 },
  { date: "Nov", Quotes: 29000, "Total deal size": 98000 },
  { date: "Dec", Quotes: 35000, "Total deal size": 125000 },
]

export const dataChart3 = [
  { date: "Jan", Addressed: 65, Unrealized: 35 },
  { date: "Feb", Addressed: 68, Unrealized: 32 },
  { date: "Mar", Addressed: 72, Unrealized: 28 },
  { date: "Apr", Addressed: 70, Unrealized: 30 },
  { date: "May", Addressed: 75, Unrealized: 25 },
  { date: "Jun", Addressed: 78, Unrealized: 22 },
  { date: "Jul", Addressed: 80, Unrealized: 20 },
  { date: "Aug", Addressed: 77, Unrealized: 23 },
  { date: "Sep", Addressed: 82, Unrealized: 18 },
  { date: "Oct", Addressed: 85, Unrealized: 15 },
  { date: "Nov", Addressed: 83, Unrealized: 17 },
  { date: "Dec", Addressed: 88, Unrealized: 12 },
]

export const dataChart4 = [
  { date: "Jan", Density: 42 },
  { date: "Feb", Density: 38 },
  { date: "Mar", Density: 55 },
  { date: "Apr", Density: -12 },
  { date: "May", Density: 48 },
  { date: "Jun", Density: -25 },
  { date: "Jul", Density: 62 },
  { date: "Aug", Density: 35 },
  { date: "Sep", Density: -8 },
  { date: "Oct", Density: 72 },
  { date: "Nov", Density: 58 },
  { date: "Dec", Density: -15 },
]

// Departments for approvers
export const departments: { value: string; label: string }[] = [
  {
    value: "all-areas",
    label: "All areas",
  },
  {
    value: "sales",
    label: "Sales",
  },
  {
    value: "marketing",
    label: "Marketing",
  },
  {
    value: "it",
    label: "IT",
  },
  {
    value: "finance",
    label: "Finance",
  },
  {
    value: "hr",
    label: "HR",
  },
  {
    value: "operations",
    label: "Operations",
  },
]

// Audit sections data
export type Section = {
  id: string
  title: string
  certified: string
  status: string
  progress: { current: number; total: number }
  auditDates: { date: string; auditor: string }[]
  documents: { name: string }[]
}

export const sections: Section[] = [
  {
    id: "section-1",
    title: "CompTIA Security+",
    certified: "ISO",
    status: "complete",
    progress: { current: 46, total: 46 },
    auditDates: [
      { date: "Dec 10, 2023", auditor: "Max Duster" },
      { date: "Dec 12, 2023", auditor: "Emma Stone" },
    ],
    documents: [
      { name: "policy_overview.xlsx" },
      { name: "employee_guidelines.xlsx" },
      { name: "compliance_checklist.xlsx" },
    ],
  },
  {
    id: "section-2",
    title: "SAFe Certifications",
    certified: "IEC 2701",
    status: "incomplete",
    progress: { current: 32, total: 41 },
    auditDates: [
      { date: "Jan 15, 2024", auditor: "Sarah Johnson" },
      { date: "Jan 20, 2024", auditor: "Mike Peters" },
    ],
    documents: [
      { name: "certification_records.xlsx" },
      { name: "training_logs.xlsx" },
      { name: "assessment_results.xlsx" },
    ],
  },
  {
    id: "section-3",
    title: "PMP Certifications",
    certified: "ISO",
    status: "complete",
    progress: { current: 21, total: 21 },
    auditDates: [
      { date: "Feb 05, 2024", auditor: "Emily Watson" },
      { date: "Feb 18, 2024", auditor: "David Kim" },
    ],
    documents: [
      { name: "project_management_docs.xlsx" },
      { name: "certification_status.xlsx" },
    ],
  },
  {
    id: "section-4",
    title: "Cloud Certifications",
    certified: "SOC 2",
    status: "complete",
    progress: { current: 21, total: 21 },
    auditDates: [
      { date: "Mar 01, 2024", auditor: "James Wilson" },
      { date: "Mar 14, 2024", auditor: "Anna Martinez" },
    ],
    documents: [
      { name: "cloud_security_audit.xlsx" },
      { name: "infrastructure_review.xlsx" },
      { name: "compliance_report.xlsx" },
    ],
  },
]
