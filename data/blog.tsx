import { Bell, Layers, Boxes } from "lucide-react";
import { SiDart, SiFirebase } from "react-icons/si";
import type { BlogPost } from "@/types";

export const blog: { title: string; description: string; posts: BlogPost[] } = {
  title: "Blog",
  description:
    "Topics I write about and share knowledge on — Flutter architecture, backend integration, and mobile engineering practices.",
  posts: [
    {
      icon: <Boxes size={20} />,
      category: "State Management",
      title: "BLoC vs Provider: Choosing the Right State Management for Flutter",
      excerpt:
        "A practical comparison of BLoC and Provider for real-world Flutter apps — when predictable event-driven state pays off, and when Provider's simplicity wins.",
      tags: ["Flutter", "BLoC", "Provider", "State Management", "Dart"],
      readTime: "6 min read",
    },
    {
      icon: <SiDart size={18} />,
      category: "Dart",
      title: "Writing Clean, Idiomatic Dart for Large Flutter Codebases",
      excerpt:
        "Patterns for keeping Dart code readable and maintainable as a Flutter app and its team grow — null safety, extensions, and effective typing.",
      tags: ["Dart", "Null Safety", "Clean Code", "Flutter"],
      readTime: "5 min read",
    },
    {
      icon: <SiFirebase size={18} />,
      category: "Backend",
      title: "Integrating Firebase Auth, Firestore & Cloud Messaging in Flutter",
      excerpt:
        "Wiring up authentication, real-time data, and push notifications with Firebase — and structuring the integration so it doesn't leak into your UI layer.",
      tags: ["Firebase", "Firestore", "Auth", "Cloud Messaging", "Flutter"],
      readTime: "7 min read",
    },
    {
      icon: <Bell size={20} />,
      category: "Push Notifications",
      title: "Setting Up OneSignal Push Notifications in a Flutter App",
      excerpt:
        "Configuring OneSignal for Android and iOS, handling notification payloads, and routing deep links from a push into the right screen.",
      tags: ["OneSignal", "Push Notifications", "Android", "iOS", "Flutter"],
      readTime: "5 min read",
    },
    {
      icon: <Layers size={20} />,
      category: "Architecture",
      title: "Structuring Flutter Apps with Clean Architecture",
      excerpt:
        "Separating presentation, domain, and data layers in Flutter so features stay testable and swapping a data source doesn't ripple through the app.",
      tags: ["Clean Architecture", "Flutter", "Testing", "Scalability"],
      readTime: "8 min read",
    },
  ],
};
