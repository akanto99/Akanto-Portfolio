import type { ExperienceItem } from "@/types";

export const experience = {
  title: "Experience",
  description:
    "A track record of building production Flutter apps, and now shipping full-stack products end-to-end as a solo developer.",
  items: [
    {
      company: "Personal Project",
      position: "Independent Software Developer",
      duration: "Aug 2026 — Present",
      achievements: [
        "Seliven School: designed and built a multi-tenant school management SaaS as a solo developer with AI-assisted development (Claude Code), live at school.seliven.com.",
        "Built the web portal and REST API with Next.js 16, TypeScript and MongoDB Atlas, with Supabase Storage for private files, Netlify hosting and GitHub Actions scheduled jobs.",
        "Built the Flutter app for teachers, students and guardians with Provider + MVVM + Repository, an offline-first Drift (SQLite) sync queue for attendance, and FCM push notifications.",
        "PS Safety / SOS: built a personal-safety platform end-to-end (Flutter app, Node.js/Express + Socket.IO backend and Next.js admin panel), now in public beta.",
      ],
    },
    {
      company: "Labfry Technology",
      position: "Senior Mobile Application Developer",
      duration: "May 2025 — Jul 2026",
      achievements: [
        "Architected and delivered production Flutter apps across the Dinmajur customer, task/freelancer and retailer ecosystem.",
        "Implemented Provider state management with MVVM and the Repository Pattern, plus offline-first SQFLite data layers with server synchronization.",
        "Built real-time features with REST APIs, Dio, JWT, Socket.IO, WebSocket and SSE for live order states and task workflows.",
        "Integrated Firebase/FCM, OneSignal, Google Maps, live location tracking, deep linking and payment gateways (SSLCommerz, bKash, Nagad, Stripe).",
        "Managed Android and iOS releases: signing, versioning, build configuration, Play Console and App Store.",
      ],
    },
    {
      company: "Prospect Engine LLC",
      position: "Core Flutter Developer (Mobile Infrastructure)",
      duration: "Nov 2023 — Mar 2025",
      achievements: [
        "Architected and developed production-ready Flutter apps for Android and iOS with scalable, maintainable architecture.",
        "Delivered REST API integrations, authentication flows, local persistence, Firebase, push notifications, Google Maps, payments and real-time communication.",
        "Owned iOS build configuration, signing, versioning, testing and production releases through App Store Connect.",
      ],
    },
    {
      company: "DevXGeo Information Technology",
      position: "Advanced Flutter Trainer (Part-time)",
      duration: "2024",
      achievements: [
        "Delivered advanced Flutter & Dart training focused on production-oriented app development: reusable components, clean code, async programming and performance.",
      ],
    },
    {
      company: "Simple Academy",
      position: "Basic Flutter Trainer",
      duration: "2022 — 2023",
      achievements: [
        "Delivered 60 Flutter & Dart training sessions totaling 120+ instructional hours across 3 batches.",
      ],
    },
  ] satisfies ExperienceItem[],
};
