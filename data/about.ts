import type { AboutInfoItem, AboutStat } from "@/types";

export const about = {
  title: "About Me",
     paragraphs: [
    "Flutter Mobile Application Developer with 4+ years of experience building and maintaining production-grade Android and iOS applications across POS, self-service kiosks, kitchen display systems, on-demand services, workforce management, payroll, education, and multi-tenant SaaS platforms.",
    "Strong expertise in Flutter and Dart, with hands-on experience in REST API integration, WebSocket-based real-time communication, offline-first architecture, data synchronization, payment integrations, background processing, location-based services and also familiar with backend development.",
    "Experienced in handling complex business workflows and involved throughout the development lifecycle, with a focus on building reliable, scalable, and maintainable software.",
  ],
  info: [
    { label: "Name", value: "Md. Nahid Hassan Akanto" },
    { label: "Role", value: "Flutter & Full-Stack Developer" },
    { label: "Experience", value: "4+ Years" },
    { label: "Location", value: "Dhaka, Bangladesh" },
    { label: "Email", value: "akanto.appdev@gmail.com" },
    { label: "Availability", value: "Open to opportunities" },
  ] satisfies AboutInfoItem[],
  // TODO: confirm "Projects completed", "Core technologies" and "Code commits"; they predate this update and were not re-checked.
  stats: [
    { value: 4, suffix: "+", label: "Years of experience" },
    { value: 26, label: "Projects completed" },
    { value: 5, label: "Core technologies" },
    { value: 2000, suffix: "+", label: "Code commits" },
  ] satisfies AboutStat[],
};
