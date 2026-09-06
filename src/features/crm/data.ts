export type ContactStatus = "Lead" | "Qualified" | "Customer" | "Inactive";

export interface Contact {
  id: string;
  no: number;
  name: string;
  company: string;
  role: string;
  status: ContactStatus;
  modified: string;
  email: string;
  phone: string;
}

export const contactStatusVariant: Record<ContactStatus, "info" | "brand" | "success" | "neutral"> = {
  Lead: "info",
  Qualified: "brand",
  Customer: "success",
  Inactive: "neutral",
};

export const initialContacts: Contact[] = [
  { id: "c1", no: 1, name: "Melissa Smith", company: "Acme Corp", role: "CTO", status: "Customer", modified: "18 Feb, 2024", email: "melissa@acme.com", phone: "+1 555 0100" },
  { id: "c2", no: 2, name: "Jason Momoa", company: "Globex", role: "Founder", status: "Qualified", modified: "13 Jan, 2024", email: "jason@globex.com", phone: "+1 555 0101" },
  { id: "c3", no: 3, name: "Kamala Hars", company: "Initech", role: "VP Sales", status: "Lead", modified: "13 Jan, 2024", email: "kamala@initech.com", phone: "+1 555 0102" },
  { id: "c4", no: 4, name: "Diego Sanch", company: "Umbrella", role: "PM", status: "Customer", modified: "25 Jan, 2024", email: "diego@umbrella.com", phone: "+1 555 0103" },
  { id: "c5", no: 5, name: "Jake Sully", company: "Stark Industries", role: "Designer", status: "Inactive", modified: "25 Jan, 2024", email: "jake@stark.com", phone: "+1 555 0104" },
  { id: "c6", no: 6, name: "Ava Thompson", company: "Wayne Enterprises", role: "Director", status: "Qualified", modified: "02 Feb, 2024", email: "ava@wayne.com", phone: "+1 555 0105" },
  { id: "c7", no: 7, name: "Liam Chen", company: "Cyberdyne", role: "Engineer", status: "Lead", modified: "05 Feb, 2024", email: "liam@cyberdyne.com", phone: "+1 555 0106" },
  { id: "c8", no: 8, name: "Sofia Reyes", company: "Tyrell", role: "COO", status: "Customer", modified: "08 Feb, 2024", email: "sofia@tyrell.com", phone: "+1 555 0107" },
  { id: "c9", no: 9, name: "Noah Kim", company: "Hooli", role: "CTO", status: "Qualified", modified: "11 Feb, 2024", email: "noah@hooli.com", phone: "+1 555 0108" },
  { id: "c10", no: 10, name: "Emma Wilson", company: "Pied Piper", role: "Founder", status: "Lead", modified: "14 Feb, 2024", email: "emma@piedpiper.com", phone: "+1 555 0109" },
  { id: "c11", no: 11, name: "Oliver Brown", company: "Vandelay", role: "Sales", status: "Customer", modified: "15 Feb, 2024", email: "oliver@vandelay.com", phone: "+1 555 0110" },
  { id: "c12", no: 12, name: "Mia Garcia", company: "Dunder Mifflin", role: "Manager", status: "Inactive", modified: "17 Feb, 2024", email: "mia@dunder.com", phone: "+1 555 0111" },
];

export type DealStage = "Lead" | "Qualified" | "Proposal" | "Won" | "Lost";

export interface Deal {
  id: string;
  no: number;
  title: string;
  company: string;
  value: string;
  stage: DealStage;
  close: string;
}

export const dealStageVariant: Record<DealStage, "info" | "brand" | "warning" | "success" | "danger"> = {
  Lead: "info",
  Qualified: "brand",
  Proposal: "warning",
  Won: "success",
  Lost: "danger",
};

export const initialDeals: Deal[] = [
  { id: "d1", no: 1, title: "Enterprise Plan", company: "Acme Corp", value: "$24,000", stage: "Proposal", close: "14 Apr, 2024" },
  { id: "d2", no: 2, title: "Team Plan", company: "Globex", value: "$9,600", stage: "Qualified", close: "20 Apr, 2024" },
  { id: "d3", no: 3, title: "Onboarding", company: "Initech", value: "$4,200", stage: "Lead", close: "29 Apr, 2024" },
  { id: "d4", no: 4, title: "Annual License", company: "Umbrella", value: "$31,000", stage: "Won", close: "11 Apr, 2024" },
  { id: "d5", no: 5, title: "Add-ons", company: "Stark Industries", value: "$2,800", stage: "Lost", close: "18 Apr, 2024" },
  { id: "d6", no: 6, title: "Premium Support", company: "Wayne Enterprises", value: "$7,500", stage: "Qualified", close: "22 Apr, 2024" },
];