import { Bell, Layers, Workflow, Smartphone, UploadCloud, Gauge, Boxes } from "lucide-react";
import { SiDart, SiFirebase, SiSocketdotio } from "react-icons/si";
import type { BlogPost } from "@/types";

export const blog: { title: string; description: string; posts: BlogPost[] } = {
  title: "Blog",
  description:
    "Topics I write about and share knowledge on — Flutter architecture, backend integration, and mobile engineering practices.",
  posts: [
    {
      icon: <Boxes size={22} />,
      tag: "State Management",
      title: "BLoC vs Provider: Choosing the Right State Management for Flutter",
      excerpt:
        "A practical comparison of BLoC and Provider for real-world Flutter apps — when predictable event-driven state pays off, and when Provider's simplicity wins.",
    },
    {
      icon: <SiDart size={20} />,
      tag: "Dart",
      title: "Writing Clean, Idiomatic Dart for Large Flutter Codebases",
      excerpt:
        "Patterns for keeping Dart code readable and maintainable as a Flutter app and its team grow — null safety, extensions, and effective typing.",
    },
    {
      icon: <SiFirebase size={20} />,
      tag: "Firebase",
      title: "Integrating Firebase Auth, Firestore & Cloud Messaging in Flutter",
      excerpt:
        "Wiring up authentication, real-time data, and push notifications with Firebase — and structuring the integration so it doesn't leak into your UI layer.",
    },
    {
      icon: <Bell size={22} />,
      tag: "Push Notifications",
      title: "Setting Up OneSignal Push Notifications in a Flutter App",
      excerpt:
        "Configuring OneSignal for Android and iOS, handling notification payloads, and routing deep links from a push into the right screen.",
    },
    {
      icon: <Layers size={22} />,
      tag: "Architecture",
      title: "Structuring Flutter Apps with Clean Architecture",
      excerpt:
        "Separating presentation, domain, and data layers in Flutter so features stay testable and swapping a data source doesn't ripple through the app.",
    },
    {
      icon: <Workflow size={22} />,
      tag: "REST API",
      title: "Consuming REST APIs in Flutter with a Repository Pattern",
      excerpt:
        "A repository-based approach to API integration that keeps network code, error handling, and caching out of your widgets and BLoCs.",
    },
    {
      icon: <SiSocketdotio size={20} />,
      tag: "Real-Time",
      title: "Building Real-Time Features in Flutter with Socket.io",
      excerpt:
        "Handling live location tracking and order updates over WebSockets — connection lifecycle, reconnection, and syncing socket events into app state.",
    },
    {
      icon: <Smartphone size={22} />,
      tag: "Platform Channels",
      title: "Bridging Flutter with Native Android & iOS Code",
      excerpt:
        "When and how to reach for platform channels — exposing native APIs to Dart without compromising Flutter's cross-platform advantage.",
    },
    {
      icon: <UploadCloud size={22} />,
      tag: "Release",
      title: "Shipping Flutter Apps to the Play Store and App Store",
      excerpt:
        "A release checklist covering build flavors, signing, store listings, and the review-process gotchas that catch teams off guard.",
    },
    {
      icon: <Gauge size={22} />,
      tag: "Performance",
      title: "Practical Flutter Performance Optimization Techniques",
      excerpt:
        "Finding and fixing jank with DevTools — widget rebuild scoping, image caching, and list virtualization for smooth 60fps screens.",
    },
  ],
};
