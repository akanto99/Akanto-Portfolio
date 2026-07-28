import type { ExperienceItem } from "@/types";

export const experience = {
  title: "Experience",
  description:
    "A focused track record of building production Flutter apps and leading mobile architecture decisions.",
  items: [
    {
      company: "Labfry Technology",
      position: "Senior Flutter Mobile Application Developer",
      duration: "May 2025 — Present",
      achievements: [
        "Lead Flutter architecture and delivery across client products, applying Clean Architecture and BLoC for long-term maintainability.",
        "Own the mobile codebase end-to-end — technical decisions, code review, and mentoring on Flutter best practices.",
        "Partner directly with backend and product teams to integrate REST APIs and Firebase services into production apps.",
        "Drive adoption of scalable state management and a CI-friendly project structure across the mobile team.",
      ],
    },
    {
      company: "Prospect Engine LLC",
      position: "Flutter Developer",
      duration: "Nov 2023 — Mar 2025",
      achievements: [
        "Built and shipped cross-platform Android and iOS apps from design handoff through App Store and Play Store release.",
        "Integrated real-time features — live location tracking, Socket.io, OneSignal push notifications, and payment gateways.",
        "Refactored legacy screens onto Clean Architecture with BLoC, improving testability and reducing regressions.",
        "Designed and consumed REST APIs powering multi-role platforms spanning customer, staff, and admin panels.",
      ],
    },
    {
      company: "ZoroSys IT",
      position: "Advanced Flutter Trainer",
      duration: "2023",
      achievements: [
        "Delivered advanced Flutter training covering BLoC/Provider state management, Clean Architecture, and Firebase integration.",
        "Designed a hands-on curriculum bridging core Dart concepts to production-ready app architecture.",
        "Reviewed trainee projects and provided code-quality feedback, raising the cohort's overall engineering standard.",
      ],
    },
  ] satisfies ExperienceItem[],
};
