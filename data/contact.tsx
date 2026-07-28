import { FaPhoneAlt, FaEnvelope, FaMapMarkedAlt } from "react-icons/fa";
import { siteConfig } from "@/lib/site-config";
import type { ContactInfoItem } from "@/types";

export const contact = {
  title: "Let's work together",
  description:
    "I'm always open to new opportunities and collaborations. Whether you have a role in mind, a Flutter project that needs an owner, or just want to connect — feel free to reach out.",
  info: [
    {
      icon: <FaPhoneAlt />,
      title: "Phone",
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
    },
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: <FaMapMarkedAlt />,
      title: "Address",
      value: siteConfig.location,
    },
  ] satisfies ContactInfoItem[],
};
