export type PortalVariant =
  | "slit"
  | "plate"
  | "tunnel"
  | "frame"
  | "stone"
  | "doorway";

export interface VoidPortal {
  id: string;
  code: string;
  label: string;
  displayValue: string;
  href: string;
  external: boolean;
  actionLabel: string;
  copyValue: string;
  architectureNote: string;
  detailText: string;
  variant: PortalVariant;
  coordinate: string;
}

export const VOID_ARCHIVE = {
  titleLines: ["VOID", "ARCHIVE / 001"] as const,
  microLabel: "AN EXPERIMENT IN HUMAN CONNECTION.",
  subtitle: "A NEW DIMENSION OF CONNECTION.",
  dossierPath: "/documents/shalini-resume.pdf",
  recipientEmail: "shalini280904@gmail.com",
  opportunityTypes: [
    "Executive / Leadership Collaboration",
    "AI & Data Science Workshop / Speaking",
    "Software & Automation Project",
    "Tech Spark Academy Partnership",
    "Zentavix Business Inquiry",
    "Advisory / Research Conversation",
  ] as const,
} as const;

export const VOID_PORTALS: VoidPortal[] = [
  {
    id: "portal-email",
    code: "PORTAL 001",
    label: "EMAIL",
    displayValue: "shalini280904@gmail.com",
    href: "mailto:shalini280904@gmail.com",
    external: false,
    actionLabel: "COMPOSE TRANSMISSION",
    copyValue: "shalini280904@gmail.com",
    architectureNote: "VERTICAL METALLIC OPENING",
    detailText:
      "Direct asynchronous channel for collaborations, leadership inquiries, workshops, and project proposals.",
    variant: "slit",
    coordinate: "Z +0.40 · X -0.28",
  },
  {
    id: "portal-telephone",
    code: "PORTAL 002",
    label: "TELEPHONE",
    displayValue: "+91 96297 20033",
    href: "tel:9629720033",
    external: false,
    actionLabel: "INITIATE CALL",
    copyValue: "9629720033",
    architectureNote: "SUSPENDED CHROME PLATE",
    detailText:
      "Direct voice line for time-sensitive business discussions and executive coordination.",
    variant: "plate",
    coordinate: "Z +0.18 · X +0.34",
  },
  {
    id: "portal-linkedin",
    code: "PORTAL 003",
    label: "LINKEDIN",
    displayValue: "linkedin.com/in/shalini-b-431192314",
    href: "https://linkedin.com/in/shalini-b-431192314",
    external: true,
    actionLabel: "OPEN PROFILE",
    copyValue: "https://linkedin.com/in/shalini-b-431192314",
    architectureNote: "TUNNEL OF LIGHT",
    detailText:
      "Connect professionally for network updates, educational initiatives, and cross-industry dialogue.",
    variant: "tunnel",
    coordinate: "Z -0.12 · X -0.18",
  },
  {
    id: "portal-techspark",
    code: "PORTAL 004",
    label: "TECH SPARK ACADEMY",
    displayValue: "techsparkacademy.in",
    href: "https://techsparkacademy.in",
    external: true,
    actionLabel: "ENTER ACADEMY",
    copyValue: "https://techsparkacademy.in",
    architectureNote: "FLOATING ARCHITECTURAL FRAME",
    detailText:
      "Practical technology education initiative focused on Artificial Intelligence, Data Science, Python, and hands-on learning.",
    variant: "frame",
    coordinate: "Z +0.26 · X +0.22",
  },
  {
    id: "portal-zentavix",
    code: "PORTAL 005",
    label: "ZENTAVIX",
    displayValue: "zentavixpvtltd.com",
    href: "https://zentavixpvtltd.com",
    external: true,
    actionLabel: "ENTER VENTURE",
    copyValue: "https://zentavixpvtltd.com",
    architectureNote: "ROTATING BLACK STONE STRUCTURE",
    detailText:
      "Technology-driven organization building software, automation workflows, digital solutions, and business innovation.",
    variant: "stone",
    coordinate: "Z -0.24 · X -0.32",
  },
  {
    id: "portal-location",
    code: "PORTAL 006",
    label: "LOCATION",
    displayValue: "Arakkonam, Tamil Nadu, India.",
    href: "https://www.google.com/maps/search/?api=1&query=Arakkonam,+Tamil+Nadu,+India",
    external: true,
    actionLabel: "VIEW REGION",
    copyValue: "Arakkonam, Tamil Nadu, India.",
    architectureNote: "LUMINOUS DOORWAY",
    detailText:
      "Operating base for regional partnerships and global remote collaborations. Private residential details are intentionally omitted.",
    variant: "doorway",
    coordinate: "Z +0.08 · X +0.16",
  },
];
