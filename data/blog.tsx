import { Bell, Layers, Boxes } from "lucide-react";
import { SiDart, SiFirebase } from "react-icons/si";
import type { BlogPost } from "@/types";

export const blog: { title: string; description: string; posts: BlogPost[] } = {
  title: "Blog",
  description:
    "Topics I write about and share knowledge on — Flutter architecture, backend integration, and mobile engineering practices.",
  posts: [
    {
      slug: "bloc-vs-provider",
      icon: <Boxes size={20} />,
      category: "State Management",
      title: "BLoC vs Provider: Choosing the Right State Management for Flutter",
      excerpt:
        "A practical comparison of BLoC and Provider for real-world Flutter apps — when predictable event-driven state pays off, and when Provider's simplicity wins.",
      tags: ["Flutter", "BLoC", "Provider", "State Management", "Dart"],
      readTime: "6 min read",
      content: [
        "Both BLoC and Provider solve the same underlying problem — keeping UI in sync with application state — but they optimize for different things. BLoC models state changes as a stream of events in, states out, which makes every transition explicit, traceable, and easy to unit test in isolation from any widget.",
        "That structure pays off on larger teams and longer-lived codebases: because every state change happens through a well-defined event, it's straightforward to log, replay, and reason about what happened and why. The trade-off is more boilerplate — events, states, and a bloc class for each feature.",
        "Provider is lighter weight. For screens with simple, mostly-local state — a form, a toggle, a filtered list — wrapping a ChangeNotifier in a Provider gets you reactive rebuilds with a fraction of the ceremony BLoC needs.",
        "In practice, I reach for BLoC on features with meaningful business logic and multiple event sources (auth flows, checkout, anything with async side effects), and Provider for straightforward, page-local UI state. Mixing both in the same app is normal — the goal is matching the tool to the complexity of the feature, not picking one pattern for the whole app.",
      ],
    },
    {
      slug: "clean-idiomatic-dart",
      icon: <SiDart size={18} />,
      category: "Dart",
      title: "Writing Clean, Idiomatic Dart for Large Flutter Codebases",
      excerpt:
        "Patterns for keeping Dart code readable and maintainable as a Flutter app and its team grow — null safety, extensions, and effective typing.",
      tags: ["Dart", "Null Safety", "Clean Code", "Flutter"],
      readTime: "5 min read",
      content: [
        "Sound null safety is Dart's biggest lever for correctness, but only if you use it deliberately. Reaching for the `!` operator to silence the compiler defeats the point — it just moves a null check from compile time to a runtime crash. Model optional values explicitly and handle the null case where it actually occurs.",
        "Extension methods are one of Dart's most underused tools for readability. Rather than a `StringUtils.capitalize(name)` static helper, an extension lets you write `name.capitalize()` — it reads naturally and keeps related behavior next to the type it operates on.",
        "Effective typing means preferring concrete, narrow types over `dynamic` or overly generic ones, and letting the compiler catch mistakes before they reach a device. Sealed classes (or the classic freezed-style union pattern) are worth adopting for state and result types — they make illegal states unrepresentable instead of relying on comments and discipline.",
        "None of this is exotic — it's the same discipline any strongly typed language rewards. The payoff in Flutter specifically is that a codebase built this way stays easy to refactor as screens and features multiply.",
      ],
    },
    {
      slug: "firebase-integration-flutter",
      icon: <SiFirebase size={18} />,
      category: "Backend",
      title: "Integrating Firebase Auth, Firestore & Cloud Messaging in Flutter",
      excerpt:
        "Wiring up authentication, real-time data, and push notifications with Firebase — and structuring the integration so it doesn't leak into your UI layer.",
      tags: ["Firebase", "Firestore", "Auth", "Cloud Messaging", "Flutter"],
      readTime: "7 min read",
      content: [
        "Firebase covers a lot of ground for a mobile app — auth, a real-time database, and push notifications — which is exactly why it's worth being disciplined about where those calls live. I wrap each Firebase product behind a repository interface (AuthRepository, FirestoreUserRepository, and so on) so the app's business logic depends on an abstraction, not on the Firebase SDK directly.",
        "For Firestore specifically, the biggest early mistake is modeling data the way you would in a relational database. Firestore rewards denormalization — structuring collections around how a screen reads data, not around normalized entities — which keeps read costs and query complexity down.",
        "Auth state is a stream, and treating it that way — rather than polling `currentUser` — keeps the UI reactive to sign-in, sign-out, and token refresh without extra plumbing. That stream typically becomes the root of the app's routing logic.",
        "Cloud Messaging is the one piece that genuinely spans both backend and platform config: Android and iOS each need their own notification permission and channel setup, and the payload contract between your backend and the app has to be agreed on explicitly so a notification tap can route to the right screen.",
      ],
    },
    {
      slug: "onesignal-push-notifications-flutter",
      icon: <Bell size={20} />,
      category: "Push Notifications",
      title: "Setting Up OneSignal Push Notifications in a Flutter App",
      excerpt:
        "Configuring OneSignal for Android and iOS, handling notification payloads, and routing deep links from a push into the right screen.",
      tags: ["OneSignal", "Push Notifications", "Android", "iOS", "Flutter"],
      readTime: "5 min read",
      content: [
        "OneSignal is a good fit when you need push notifications with segmentation, scheduling, and delivery analytics without building that infrastructure yourself. On the Flutter side, initialization is a few lines, but the setup that actually matters happens on each platform: an FCM sender key for Android, and an APNs auth key plus the right provisioning profile for iOS.",
        "The payload contract is the part worth getting right up front. I define a small, consistent JSON shape for the notification's `additionalData` — usually a `type` and an `id` — so the client can pattern-match on it instead of parsing loosely-typed strings.",
        "Handling the notification itself splits into three cases: the app in the foreground, backgrounded, and killed entirely. Each has a different OneSignal callback, and only the killed-app case requires reading the launch payload instead of listening for a live event.",
        "Once the payload is parsed, routing is just navigation — pushing the relevant screen with the id from the payload. Keeping that translation (payload to route) in one place makes it trivial to add new notification types later without touching the OneSignal wiring itself.",
      ],
    },
    {
      slug: "clean-architecture-flutter",
      icon: <Layers size={20} />,
      category: "Architecture",
      title: "Structuring Flutter Apps with Clean Architecture",
      excerpt:
        "Separating presentation, domain, and data layers in Flutter so features stay testable and swapping a data source doesn't ripple through the app.",
      tags: ["Clean Architecture", "Flutter", "Testing", "Scalability"],
      readTime: "8 min read",
      content: [
        "The core idea behind Clean Architecture in Flutter is dependency direction: presentation depends on domain, data depends on domain, and domain depends on nothing. Widgets and BLoCs never talk to Firestore or a REST client directly — they talk to a repository interface defined in the domain layer.",
        "That one rule is what makes the rest of the benefits possible. Because the domain layer has no Flutter or Firebase imports, its use cases are trivially unit-testable — no widget tree, no mocked platform channels, just plain Dart.",
        "It also means swapping a data source is a data-layer-only change. Moving a feature from a REST API to GraphQL, or adding an offline cache in front of Firestore, means writing a new implementation of an existing repository interface — the domain logic and the UI don't change at all.",
        "The honest trade-off is more files and more indirection for simple features. I don't reach for the full three-layer structure on a single settings screen — it earns its keep on features with real business rules, multiple data sources, or logic that needs to be tested independently of the UI.",
      ],
    },
  ],
};
