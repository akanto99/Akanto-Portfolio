import type { CertificateItem } from "@/types";

export const certificates = {
  title: "Certificates",
  description: "Continued, hands-on learning in Flutter and mobile app development.",
  items: [
    {
      title: "Flutter Development Certification",
      issuer: "ICT Division — Dot Com 23 Project",
      date: "2024",
    },
    {
      title: "Flutter & Mobile App Development Course",
      issuer: "Udemy",
      date: "2024",
    },
  ] satisfies CertificateItem[],
};
