import type { AboutInfoItem, AboutStat } from "@/types";

export const about = {
  title: "About Me",
  paragraphs: [
    "I'm a Flutter Mobile Application & Full-Stack Developer with 4+ years of hands-on experience building cross-platform apps for Android and iOS, backed by a CSE degree. I turn complex requirements into fast, reliable mobile experiences from a single Flutter codebase.",
    "My work is built on Clean Architecture, MVVM and the Repository Pattern, with BLoC, Provider or Riverpod for state. I build offline-first apps, real-time features with Socket.IO and WebSocket, and integrations with Firebase/FCM, Google Maps and local payment gateways. On the web side I build with Next.js, TypeScript, Node.js/Express and MongoDB.",
    "Recently I took Seliven School, a multi-tenant school management SaaS, from idea to live production as a solo developer, and built PS Safety / SOS, a personal-safety platform now in public beta. I use AI-assisted development with Claude Code to plan, build, test and ship faster.",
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
