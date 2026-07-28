import type { AboutInfoItem, AboutStat } from "@/types";

export const about = {
  title: "About Me",
  paragraphs: [
    "I'm a Senior Flutter Mobile Application Developer with 5+ years of experience designing and shipping cross-platform apps for startups and product teams. I specialize in turning complex requirements into fast, reliable Android and iOS experiences from a single Flutter codebase.",
    "My day-to-day is built around Clean Architecture and predictable state management with BLoC and Provider — code that stays maintainable as a codebase and a team grow. I integrate Firebase (Auth, Firestore, Cloud Messaging) and REST APIs to connect apps to real-world backends, and I care as much about performance, testability, and CI/CD as I do about pixel-perfect UI.",
    "I've delivered on-demand service platforms, workforce management tools, edtech apps, and healthcare utilities — often owning a feature from architecture through App Store and Play Store release.",
  ],
  info: [
    { label: "Name", value: "Md. Nahid Hassan Akanto" },
    { label: "Role", value: "Senior Flutter Developer" },
    { label: "Experience", value: "5+ Years" },
    { label: "Location", value: "Dhaka, Bangladesh" },
    { label: "Email", value: "akanto.appdev@gmail.com" },
    { label: "Availability", value: "Open to opportunities" },
  ] satisfies AboutInfoItem[],
  stats: [
    { value: 5, suffix: "+", label: "Years of experience" },
    { value: 26, label: "Projects completed" },
    { value: 5, label: "Core technologies" },
    { value: 2000, suffix: "+", label: "Code commits" },
  ] satisfies AboutStat[],
};
