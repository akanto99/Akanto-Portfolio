import { Smartphone, Apple, CloudCog, PenTool } from "lucide-react";
import type { ServiceItem } from "@/types";

export const services: { title: string; description: string; items: ServiceItem[] } = {
  title: "Services",
  description: "How I can help your team ship a better mobile product.",
  items: [
    {
      num: "01",
      icon: <Smartphone size={32} />,
      title: "Cross-Platform App Development",
      description:
        "End-to-end Flutter development for Android and iOS from a single codebase — architected for performance, scalability, and long-term maintainability. ",
    },
    {
      num: "02",
      icon: <Apple size={32} />,
      title: "iOS & Native Feel Engineering",
      description:
        "Polished, platform-aware Flutter apps that feel native on iOS — smooth animations, adaptive UI, and App Store-ready release engineering.",
    },
    {
      num: "03",
      icon: <CloudCog size={32} />,
      title: "Firebase & Backend Integration",
      description:
        "Wiring Flutter apps to real-world backends — Firebase (Auth, Firestore, Cloud Messaging), REST APIs, and real-time features like Socket.io.",
    },
    {
      num: "04",
      icon: <PenTool size={32} />,
      title: "UI/UX for Mobile",
      description:
        "Translating Figma and Adobe XD designs into pixel-accurate, responsive Flutter interfaces with thoughtful motion and interaction design.",
    },
  ],
};
