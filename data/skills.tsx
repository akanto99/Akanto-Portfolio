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
} from "react-icons/si";
import { FaAndroid, FaApple, FaFigma, FaGit, FaJava, FaJs, FaLaravel } from "react-icons/fa";
import { Boxes, Layers, Workflow, Database, UploadCloud } from "lucide-react";
import type { SkillCategory } from "@/types";

export const skills: { title: string; description: string; categories: SkillCategory[] } = {
  title: "Skills",
  description:
    "The languages, frameworks, and tools I use to design, build, and ship production Flutter applications.",
  categories: [
    {
      category: "Languages",
      skills: [
        { icon: <SiDart />, name: "Dart" },
        { icon: <FaJava />, name: "Java" },
        { icon: <SiC />, name: "C" },
        { icon: <SiCplusplus />, name: "C++" },
        { icon: <FaJs />, name: "JavaScript" },
      ],
    },
    {
      category: "Frameworks",
      skills: [
        { icon: <SiFlutter />, name: "Flutter" },
        { icon: <Boxes size={28} />, name: "BLoC" },
        { icon: <Layers size={28} />, name: "Provider" },
        { icon: <FaLaravel />, name: "Laravel" },
      ],
    },
    {
      category: "Backend",
      skills: [
        { icon: <SiFirebase />, name: "Firebase" },
        { icon: <Workflow size={28} />, name: "REST API" },
        { icon: <SiSocketdotio />, name: "Socket.io" },
        { icon: <SiJson />, name: "JSON" },
      ],
    },
    {
      category: "Databases",
      skills: [
        { icon: <SiMysql />, name: "MySQL" },
        { icon: <Database size={28} />, name: "Cloud Firestore" },
      ],
    },
    {
      category: "Tools",
      skills: [
        { icon: <FaGit />, name: "Git" },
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
      ],
    },
  ],
};
