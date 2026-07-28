import { FaGithub, FaLinkedinIn, FaFacebook, FaInstagram } from "react-icons/fa";
import { siteConfig } from "@/lib/site-config";
import type { SocialLink } from "@/types";

export const socialLinks: SocialLink[] = [
  { name: "GitHub", icon: <FaGithub />, href: siteConfig.links.github },
  { name: "LinkedIn", icon: <FaLinkedinIn />, href: siteConfig.links.linkedin },
  { name: "Facebook", icon: <FaFacebook />, href: siteConfig.links.facebook },
  { name: "Instagram", icon: <FaInstagram />, href: siteConfig.links.instagram },
];
