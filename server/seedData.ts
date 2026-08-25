import bcrypt from "bcryptjs";
import {
  ICategory,
  IOrder,
  IProject,
  IReview,
  ISiteSettings,
  IUser,
} from "./types.js";

export const initialCategories: ICategory[] = [
  {
    id: "cat-1",
    name: "Full-Stack SaaS",
    slug: "full-stack-saas",
    description:
      "Complete multi-tenant SaaS applications with authentication, billing, and role management.",
    icon: "Layers",
    createdAt: new Date("2025-01-10").toISOString(),
  },
  {
    id: "cat-2",
    name: "E-Commerce & Retail",
    slug: "ecommerce-retail",
    description:
      "Modern storefronts, cart flows, checkout systems, inventory tracking, and vendor dashboards.",
    icon: "ShoppingCart",
    createdAt: new Date("2025-01-11").toISOString(),
  },
  {
    id: "cat-3",
    name: "Business & Management",
    slug: "business-management",
    description:
      "ERP, CRM, Hospital Management, POS systems, and internal enterprise automation tools.",
    icon: "Briefcase",
    createdAt: new Date("2025-01-12").toISOString(),
  },
  {
    id: "cat-4",
    name: "API & Authentication",
    slug: "api-authentication",
    description:
      "Microservices, backend boilerplates, OAuth2 identity servers, and secure REST/GraphQL engines.",
    icon: "ShieldCheck",
    createdAt: new Date("2025-01-13").toISOString(),
  },
  {
    id: "cat-5",
    name: "Productivity & Tools",
    slug: "productivity-tools",
    description:
      "Kanban boards, real-time collaboration platforms, note-taking suites, and workflow utilities.",
    icon: "Zap",
    createdAt: new Date("2025-01-14").toISOString(),
  },
];

export const initialProjects: IProject[] = [
  {
    id: "proj-1",
    title: "MedixFlow - Hospital & Clinic Management SaaS",
    slug: "medixflow-hospital-clinic-management-saas",
    shortDescription:
      "Comprehensive healthcare portal for doctor scheduling, electronic medical records, pharmacy inventory, and automated billing.",
    description: `MedixFlow is an enterprise-grade Hospital and Clinic Management System designed to streamline everyday operations in medical centers.

Key Capabilities:
- **Doctor & Patient Portals**: Secure role-based dashboards for practitioners, nurses, receptionists, and patients.
- **Appointment Scheduling**: Smart calendar booking with slot-locking and SMS/Email reminders.
- **Electronic Health Records (EHR)**: Prescriptions, lab diagnostic reports, and medical history with PDF export.
- **Pharmacy & Stock Management**: Real-time medicine inventory tracking, expiry alerts, and supplier procurement.
- **Financial Billing & Invoicing**: Automated invoice calculation, discount codes, and multi-currency billing receipts.

Built with clean architecture, strict data isolation, and comprehensive RESTful endpoints.`,
    thumbnail:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1200&auto=format&fit=crop&q=80",
    ],
    features: [
      "Multi-Role Access: Admin, Doctor, Receptionist, Patient, Pharmacist",
      "Digital Prescriptions & Diagnostic Lab Reports with PDF generator",
      "Bed Allocation & Ward Occupancy Tracker",
      "Pharmacy POS with Barcode Scanner support",
      "Full source code with Dockerfile & automated database migration scripts",
    ],
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
    ],
    category: "business-management",
    githubUrl: "https://github.com/saydurrahman5329/medixflow-core-demo",
    liveUrl: "https://medixflow-demo.devcraft.io",
    price: 4500,
    isFree: false,
    isFeatured: true,
    status: "published",
    deliveryUrl:
      "https://github.com/saydurrahman5329/medixflow-enterprise-private",
    deliveryNotes:
      "Repository invitation sent to your GitHub account upon order completion. Full README and environment setup guide included.",
    createdAt: new Date("2025-02-01").toISOString(),
    updatedAt: new Date("2025-02-01").toISOString(),
  },
  {
    id: "proj-2",
    title: "DevMart - Digital Goods Marketplace & Licensing System",
    slug: "devmart-digital-goods-marketplace",
    shortDescription:
      "Multi-vendor digital asset marketplace with license key generator, download protection, vendor payouts, and manual payment verification.",
    description: `DevMart is a turnkey digital marketplace platform designed for creators, developers, and digital agencies selling scripts, templates, 3D assets, and UI kits.

Highlights:
- **Product Licensing Engine**: Auto-generates unique license keys with single-domain or extended commercial usage bounds.
- **Secure File Delivery**: Expiring S3 signed URLs, download bandwidth throttles, and automated version update broadcasts.
- **Manual & Automated Payment Workflows**: Built-in support for bKash, Nagad, Bank Transfer manual verification alongside Stripe readiness.
- **Vendor & Customer Portals**: Vendors can list items, track sales statistics, review customer questions, and request withdrawals.`,
    thumbnail:
      "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80",
    ],
    features: [
      "Multi-Vendor Marketplace with fee splitting",
      "Cryptographically signed license key generator",
      "Expiring download links & watermark injection",
      "Review & Rating verification with purchase validation",
      "Comprehensive Admin Moderation Panel",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "Cloudinary",
    ],
    category: "full-stack-saas",
    githubUrl: "https://github.com/saydurrahman5329/devmart-showcase",
    liveUrl: "https://devmart-showcase.devcraft.io",
    price: 6000,
    isFree: false,
    isFeatured: true,
    status: "published",
    deliveryUrl: "https://github.com/saydurrahman5329/devmart-private",
    deliveryNotes:
      "Full repository access, Next.js 15 app router setup, and Figma UI kit included.",
    createdAt: new Date("2025-02-05").toISOString(),
    updatedAt: new Date("2025-02-05").toISOString(),
  },
  {
    id: "proj-3",
    title: "NexAuth - Open-Source Identity & Biometric Auth Gateway",
    slug: "nexauth-identity-auth-gateway",
    shortDescription:
      "Production-ready authentication microservice featuring WebAuthn biometric login, OAuth2, 2FA TOTP, and token rotation.",
    description: `NexAuth is a lightweight, drop-in authentication engine created to eliminate auth boilerplate across web and mobile apps.

Features:
- **Passwordless & Biometric**: Built-in support for WebAuthn/Passkeys (TouchID, FaceID, YubiKey).
- **OAuth2 & Social Providers**: Google, GitHub, Apple, Discord out of the box with token refresh rotations.
- **Two-Factor Authentication**: TOTP QR code enrollment, backup recovery codes, and brute-force rate limit protection.
- **Session Audit Logs**: Tracks IP address, browser user-agent, geolocation, and active device revocation.`,
    thumbnail:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80",
    ],
    features: [
      "100% Free & Open-Source under MIT License",
      "WebAuthn / Passkeys (Touch ID, Face ID, Security Keys)",
      "Argon2id & Bcrypt adaptive password hashing",
      "Redis session storage with instant token revocation",
      "Full TypeScript SDK & React hooks",
    ],
    techStack: [
      "Node.js",
      "Express",
      "Redis",
      "TypeScript",
      "WebAuthn",
      "Docker",
    ],
    category: "api-authentication",
    githubUrl: "https://github.com/saydurrahman5329/nexauth-core",
    liveUrl: "https://nexauth-demo.devcraft.io",
    price: 0,
    isFree: true,
    isFeatured: true,
    status: "published",
    deliveryUrl: "https://github.com/saydurrahman5329/nexauth-core",
    deliveryNotes: "Instant download and public repository access.",
    createdAt: new Date("2025-01-20").toISOString(),
    updatedAt: new Date("2025-01-20").toISOString(),
  },
  {
    id: "proj-4",
    title: "FinTrack Pro - Real-Time Finance & Expense Intelligence",
    slug: "fintrack-pro-finance-expense-intelligence",
    shortDescription:
      "Double-entry bookkeeping, cashflow forecasting, recurring subscription detection, and automated tax expense breakdowns.",
    description: `FinTrack Pro is a high-performance financial intelligence dashboard built for freelancers, agencies, and small business owners.

Key modules:
- **Interactive Visualizations**: Dynamic cashflow burn charts, category distribution sunbursts, and profit/loss breakdowns.
- **Smart Receipt Scanner**: Upload invoice receipts to automatically parse vendor, date, tax, and line items.
- **Budgeting & Alerts**: Custom spending limits with push and email warnings before budget overruns.
- **Tax Preparation**: Export one-click CSV and PDF reports formatted for accountant filings.`,
    thumbnail:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&auto=format&fit=crop&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=80",
    ],
    features: [
      "Double-entry ledger accounting principles",
      "Automated recurring subscription tracker",
      "CSV / Excel bank statement import parser",
      "Multi-currency live exchange rate sync",
      "Clean modular React + Tailwind UI components",
    ],
    techStack: [
      "React",
      "Vite",
      "Node.js",
      "MongoDB",
      "Recharts",
      "Tailwind CSS",
    ],
    category: "business-management",
    githubUrl: "https://github.com/saydurrahman5329/fintrack-pro-demo",
    liveUrl: "https://fintrack.devcraft.io",
    price: 3500,
    isFree: false,
    isFeatured: false,
    status: "published",
    deliveryUrl: "https://github.com/saydurrahman5329/fintrack-pro-private",
    deliveryNotes:
      "Includes source code, sample financial seed data, and Docker deployment file.",
    createdAt: new Date("2025-02-10").toISOString(),
    updatedAt: new Date("2025-02-10").toISOString(),
  },
  {
    id: "proj-5",
    title: "ShopSphere - Headless E-Commerce & Inventory Hub",
    slug: "shopsphere-headless-ecommerce-hub",
    shortDescription:
      "High-speed headless e-commerce storefront with variant selectors, wishlist, coupon engine, and real-time inventory locking.",
    description: `ShopSphere is a blazing-fast e-commerce engine focused on conversion optimization, seamless checkout experiences, and inventory management.

Features:
- **Optimized Product Catalog**: Multi-variant matrix (Color, Size, Material), live stock alerts, and rich image galleries.
- **Cart & Fast Checkout**: Persistent local cart, discount promo engine, and manual payment verification (bKash/Nagad/Cards).
- **Admin Fulfillment Hub**: Print packing slips, update tracking numbers, and view order fulfillment pipelines.`,
    thumbnail:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&auto=format&fit=crop&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop&q=80",
    ],
    features: [
      "Lightning-fast client-side caching & instant page transitions",
      "Comprehensive product search with debounced filtering",
      "Manual and automated payment processing routes",
      "Customer order tracking portal with invoice downloads",
    ],
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "Lucide React",
    ],
    category: "ecommerce-retail",
    githubUrl: "https://github.com/saydurrahman5329/shopsphere-demo",
    liveUrl: "https://shopsphere-demo.devcraft.io",
    price: 5000,
    isFree: false,
    isFeatured: false,
    status: "published",
    deliveryUrl: "https://github.com/saydurrahman5329/shopsphere-private",
    deliveryNotes: "Complete codebase with full database schema and seed data.",
    createdAt: new Date("2025-02-12").toISOString(),
    updatedAt: new Date("2025-02-12").toISOString(),
  },
  {
    id: "proj-6",
    title: "TaskPulse - Real-Time Collaborative Kanban Suite",
    slug: "taskpulse-realtime-collaborative-kanban",
    shortDescription:
      "Free open-source agile workspace with drag-and-drop task lanes, subtask checklists, markdown descriptions, and sprint goals.",
    description: `TaskPulse is an open-source productivity platform built for agile development teams, startups, and solo creators.

Features:
- **Smooth Drag-and-Drop**: Reorder tasks and lanes seamlessly with optical feedback.
- **Task Rich Detail**: Markdown descriptions, attachment uploads, label tags, and due date countdowns.
- **Activity Stream**: Audit history of task movements, comments, and priority updates.`,
    thumbnail:
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800&auto=format&fit=crop&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=1200&auto=format&fit=crop&q=80",
    ],
    features: [
      "100% Free & Open-Source under MIT License",
      "Fluid Drag-and-Drop interface",
      "Custom tags, priority badges, and sprint milestones",
      "Instant local storage and cloud persistence options",
    ],
    techStack: ["React", "Tailwind CSS", "Lucide React", "Motion", "Vite"],
    category: "productivity-tools",
    githubUrl: "https://github.com/saydurrahman5329/taskpulse-open-source",
    liveUrl: "https://taskpulse.devcraft.io",
    price: 0,
    isFree: true,
    isFeatured: false,
    status: "published",
    deliveryUrl: "https://github.com/saydurrahman5329/taskpulse-open-source",
    deliveryNotes: "Direct public access on GitHub.",
    createdAt: new Date("2025-01-15").toISOString(),
    updatedAt: new Date("2025-01-15").toISOString(),
  },
];

export const initialSiteSettings: ISiteSettings = {
  developerName: "Saydur Rahman",
  title: "Senior Full-Stack Engineer & Software Architect",
  bio: "Specializing in high-performance web applications, scalable SaaS architectures, secure API development, and modern digital marketplace platforms. 5+ years of building production software.",
  avatar: "/assets/Saydur Rahman.jpeg",
  skills: [
    { name: "React / Next.js", category: "Frontend", proficiency: 95 },
    { name: "Node.js / Express", category: "Backend", proficiency: 92 },
    { name: "TypeScript / JavaScript", category: "Languages", proficiency: 96 },
    { name: "MongoDB / PostgreSQL", category: "Database", proficiency: 88 },
    { name: "Tailwind CSS & UI/UX", category: "Frontend", proficiency: 94 },
    { name: "Docker / Cloud Run", category: "DevOps", proficiency: 85 },
    { name: "REST & GraphQL APIs", category: "Architecture", proficiency: 90 },
    {
      name: "Security & Auth (JWT/OAuth)",
      category: "Security",
      proficiency: 93,
    },
  ],
  experienceYears: 5,
  completedProjects: 48,
  happyClients: 35,
  whatsappNumber: "+8801812345678",
  contactEmail: "saydur.dev@example.com",
  github: "https://github.com/saydurrahman5329",
  linkedin: "https://linkedin.com/in/saydurrahman",
  twitter: "https://twitter.com/saydur_dev",
  paymentAccounts: {
    bkash: {
      type: "Personal & Merchant",
      number: "01812-345678",
      note: "Send Money (Personal) or Make Payment (Merchant). Use your Order ID as reference.",
    },
    nagad: {
      type: "Personal",
      number: "01712-345678",
      note: "Send Money with Order Number in Reference.",
    },
    bank: {
      bankName: "City Bank Ltd.",
      accountName: "Saydur Rahman",
      accountNumber: "1102938475001",
      branch: "Gulshan Branch, Dhaka",
      routingNumber: "225272183",
      note: "Transfer via BEFTN / NPSB / Internet Banking. Include Order ID in remarks.",
    },
  },
};
