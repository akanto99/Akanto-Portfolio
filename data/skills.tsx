import {
  SiC,
  SiCplusplus,
  SiDart,
  SiFirebase,
  SiFlutter,
  SiMysql,
  SiPostman,
  SiAdobexd,
  SiJson,
  SiSocketdotio,
  SiTypescript,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSqlite,
  SiSupabase,
  SiWebrtc,
  SiNetlify,
  SiVercel,
  SiGithubactions,
  SiClaude,
} from "react-icons/si";
import { FaAndroid, FaApple, FaFigma, FaGit, FaJava, FaJs, FaLaravel } from "react-icons/fa";
import { Boxes, Layers, Workflow, Database, UploadCloud } from "lucide-react";
import type { SkillCategory } from "@/types";

export const skills: { title: string; description: string; categories: SkillCategory[] } = {
  title: "Skills",
  description:
    "The languages, frameworks, and tools I use to design, build, and ship production Flutter apps and the web backends behind them.",
  categories: [
    {
      category: "Languages",
      skills: [
        { icon: <SiDart />, name: "Dart" },
        { icon: <FaJava />, name: "Java" },
        { icon: <SiC />, name: "C" },
        { icon: <SiCplusplus />, name: "C++" },
        { icon: <FaJs />, name: "JavaScript" },
        { icon: <SiTypescript />, name: "TypeScript" },
      ],
    },
    {
      category: "Frameworks",
      skills: [
        { icon: <SiFlutter />, name: "Flutter" },
        { icon: <Boxes size={28} />, name: "BLoC" },
        { icon: <Layers size={28} />, name: "Provider" },
        { icon: <Layers size={28} />, name: "Riverpod" },
        { icon: <SiNextdotjs />, name: "Next.js" },
        { icon: <FaLaravel />, name: "Laravel" },
      ],
    },
    {
      category: "Backend",
      skills: [
        { icon: <SiNodedotjs />, name: "Node.js" },
        { icon: <SiExpress />, name: "Express" },
        { icon: <SiFirebase />, name: "Firebase" },
        { icon: <Workflow size={28} />, name: "REST API" },
        { icon: <SiSocketdotio />, name: "Socket.io" },
        { icon: <SiWebrtc />, name: "WebRTC" },
        { icon: <SiJson />, name: "JSON" },
      ],
    },
    {
      category: "Databases",
      skills: [
        { icon: <SiMongodb />, name: "MongoDB" },
        { icon: <SiMysql />, name: "MySQL" },
        { icon: <SiSqlite />, name: "SQLite / Drift" },
        { icon: <SiSupabase />, name: "Supabase" },
        { icon: <Database size={28} />, name: "Cloud Firestore" },
      ],
    },
    {
      category: "Tools",
      skills: [
        { icon: <FaGit />, name: "Git" },
        { icon: <SiClaude />, name: "Claude Code" },
        { icon: <SiPostman />, name: "Postman" },
        { icon: <FaFigma />, name: "Figma" },
        { icon: <SiAdobexd />, name: "Adobe XD" },
      ],
    },
    {
      category: "Deployment",
      skills: [
        { icon: <FaAndroid />, name: "Play Store" },
        { icon: <FaApple />, name: "App Store" },
        { icon: <UploadCloud size={28} />, name: "Firebase Distribution" },
        { icon: <SiNetlify />, name: "Netlify" },
        { icon: <SiVercel />, name: "Vercel" },
        { icon: <SiGithubactions />, name: "GitHub Actions" },
      ],
    },
  ],
};
