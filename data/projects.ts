import type { Project } from "@/types";

export const projectsData: { title: string; description: string; items: Project[] } = {
  title: "Featured Projects",
  description: "A selection of production Flutter apps I've architected and shipped.",
  items: [
    {
      num: "01",
      category: "On-Demand Service Platform",
      title: "Dinmajur",
      description:
        "An instant on-demand service platform connecting customers with local service professionals — home cleaning, beauty & salon, and more — through a 3-panel structure of Customer, Task (Freelancer), and Partner (Retailer) apps.",
      features: [
        "Three-panel architecture: Customer, Freelancer, and Retailer apps",
        "Real-time order tracking with live maps and Socket.io",
        "Instant push notifications via OneSignal",
        "SSL payment gateway with instant freelancer withdrawals",
        "QR-based freelancer-to-shop connection flow",
      ],
      stack: ["Flutter", "Dart", "REST API", "Socket.io", "OneSignal", "Firebase", "Payment Gateway"],
      image: "/dinmajur.png",
    },
    {
      num: "02",
      category: "Workforce Management Platform",
      title: "Attendly by C9",
      description:
        "A transport and logistics workforce management suite with an Admin, Client, and Staff three-panel structure — task assignment, payroll automation, and real-time location tracking in one app.",
      features: [
        "Admin, Client, and Staff three-panel structure",
        "Automated payroll across regular, weekend, and holiday rates",
        "Real-time GPS location tracking and route monitoring",
        "Break-aware timer tracking for accurate time logs",
      ],
      stack: ["Flutter", "Dart", "JSON API"],
      image: "/attendly1.png",
    },
  
    {
  num: "03",
  category: "Learning & Rewards Platform",
  title: "Shikho Earn",
  description:
    "A Flutter-based learning and rewards platform combining interactive quizzes, task-based activities, user engagement, and reward management into a single scalable mobile experience.",
  features: [
    "Interactive quizzes and learning activities",
    "Task-based earning and reward system",
    "Points, rewards, and withdrawal management",
    "Leaderboard and user engagement system",
    "Modern dashboard with personalized activity insights",
  ],
  stack: ["Flutter", "Dart", "BLoC", "Firebase", "REST API", "AdMob"],
  image: "/shikho.jpg",
},
    {
      num: "04",
      category: "Multi-Tenant Education SaaS",
      title: "Seliven School",
      description:
        "A multi-tenant school management SaaS for Bangladesh that I designed and built solo with AI-assisted development: a Next.js web portal and API for super admin, headmaster and accountant, plus a Flutter app for teachers, students and guardians.",
      features: [
        "Strict tenant isolation in every database query, with cross-tenant security tests",
        "argon2id passwords, JWT with rotating refresh tokens, TOTP 2FA and Brevo email OTP",
        "Attendance, routines with clash detection, fees and receipts, salaries, exams and results",
        "Branded Bengali PDF marksheets, receipts and ID cards; question bank with print-ready papers",
        "Offline-first Flutter attendance (Drift sync queue) and FCM push notifications",
        "Serial DB round trips on the dashboard cut from 15 to 4–5, guarded by a query-budget test",
      ],
      stack: ["Next.js 16", "TypeScript", "MongoDB Atlas", "Flutter", "Provider", "Drift", "FCM", "Supabase Storage", "Netlify", "GitHub Actions"],
      image: "/square-1080.png",
      live: "https://edu.seliven.com",
    },
    {
      num: "05",
      category: "Healthcare Utility App",
      title: "Smart Doctor",
      description:
        "An instant medical companion app for Bangladesh — disease and symptom lookup, hospital and specialist discovery, emergency ambulance location, and an instant blood-donor connection network.",
      features: [
        "Disease, symptom, and treatment lookup",
        "Hospital and specialist discovery",
        "Nearest-ambulance locator for emergencies",
        "Instant blood-donor connection network",
      ],
      stack: ["Flutter", "Dart", "Firebase"],
      image: "/smdoc.png",
    },
      {
      num: "06",
      category: "EdTech Learning Platform",
      title: "Chaya",
      description:
        "An education guidance app built to give Bangladeshi students and parents structured access to curated resources, expert tutorials, and interactive learning tools across all academic levels.",
      features: [
        "Curated academic resources and expert video tutorials",
        "Hybrid Android/iOS support from a single Flutter codebase",
        "Instant Q&A tooling connecting students with guidance",
        "Firebase-backed content delivery and progress tracking",
      ],
      stack: ["Flutter", "Dart", "Firebase"],
      image: "/chaya.png",
    },
    
  ],
};
