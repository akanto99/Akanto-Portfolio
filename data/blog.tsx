import { Bell, Layers, Boxes } from "lucide-react";
import { SiDart, SiFirebase } from "react-icons/si";
import { FaApple } from "react-icons/fa";
import type { BlogPost } from "@/types";

const rawPosts: BlogPost[] = [
    {
      slug: "bloc-vs-provider",
      icon: <Boxes size={20} />,
      category: "State Management",
      title: "BLoC vs Provider: Choosing the Right State Management for Flutter",
      excerpt:
        "A practical comparison of BLoC and Provider for real-world Flutter apps — when predictable event-driven state pays off, and when Provider's simplicity wins.",
      tags: ["Flutter", "BLoC", "Provider", "State Management", "Dart"],
      readTime: "6 min read",
      date: "2026-04-02",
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
      date: "2026-04-28",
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
      date: "2026-05-20",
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
      date: "2026-06-12",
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
      date: "2026-06-30",
      content: [
        "The core idea behind Clean Architecture in Flutter is dependency direction: presentation depends on domain, data depends on domain, and domain depends on nothing. Widgets and BLoCs never talk to Firestore or a REST client directly — they talk to a repository interface defined in the domain layer.",
        "That one rule is what makes the rest of the benefits possible. Because the domain layer has no Flutter or Firebase imports, its use cases are trivially unit-testable — no widget tree, no mocked platform channels, just plain Dart.",
        "It also means swapping a data source is a data-layer-only change. Moving a feature from a REST API to GraphQL, or adding an offline cache in front of Firestore, means writing a new implementation of an existing repository interface — the domain logic and the UI don't change at all.",
        "The honest trade-off is more files and more indirection for simple features. I don't reach for the full three-layer structure on a single settings screen — it earns its keep on features with real business rules, multiple data sources, or logic that needs to be tested independently of the UI.",
      ],
    },
    {
      slug: "ios-app-store-submission-guide",
      icon: <FaApple size={18} />,
      category: "iOS Deployment",
      title: "🍎 iOS App Store Submission — Complete Guide",
      excerpt:
        "A complete A–Z walkthrough for shipping a Flutter app to the App Store — Apple Developer certificates, identifiers, provisioning profiles, test devices, and the push notification P12 setup.",
      tags: ["iOS", "Apple Developer", "Xcode", "App Store", "Push Notifications"],
      readTime: "15 min read",
      date: "2026-07-28",
      content: [
        "Apple Developer Certificate, Identifier, Profile, Device, Push Notification (P12) — সম্পূর্ণ A to Z গাইড। এটা আমি প্রতিটা client iOS release এ যে ধাপগুলো অনুসরণ করি, ঠিক সেই flow।",
      ],
      sections: [
        {
          id: "apple-id-login",
          heading: "STEP 1 — Mac এ Client Apple ID Login",
          blocks: [
            { type: "text", text: "কোথায় যাবে: Xcode → Settings → Accounts" },
            {
              type: "steps",
              items: [
                "Xcode খোলো",
                "Menu bar: Xcode → Settings → Accounts",
                "বাম নিচে + (plus) button click করো",
                '"Add Apple ID" select করো',
                "Client এর Apple ID (email) দাও → Continue",
                "Client এর iPhone এ 6-digit 2FA code যাবে",
                "সেই code Xcode এ বসাও → Sign In",
              ],
            },
            {
              type: "note",
              text: "Verify করো: Accounts list এ client এর নাম দেখা যাবে এবং Team এর নিচে Apple Developer Program দেখাবে।",
            },
          ],
        },
        {
          id: "xcode-macos-check",
          heading: "STEP 2 — Xcode ও macOS Version Check",
          blocks: [
            { type: "text", text: "Terminal খুলে run করো:" },
            { type: "code", code: "xcodebuild -version\nsw_vers -productVersion" },
            { type: "text", text: "Minimum requirement:" },
            {
              type: "steps",
              items: ["Xcode: 15 বা তার বেশি", "macOS: 13 (Ventura) বা তার বেশি"],
            },
            { type: "text", text: 'Update দরকার হলে: App Store → search "Xcode" → Update' },
            { type: "text", text: "Flutter project open করো:" },
            { type: "code", code: "cd /your/project/path\nopen ios/Runner.xcworkspace" },
            { type: "note", text: "সবসময় .xcworkspace open করবে — .xcodeproj না" },
          ],
        },
        {
          id: "csr-file",
          heading: "STEP 3 — CSR File বানাও (Keychain Access)",
          blocks: [
            {
              type: "text",
              text: "Certificate বানাতে হলে আগে CSR (Certificate Signing Request) file দরকার।",
            },
            { type: "text", text: "কোথায় যাবে: Keychain Access → Certificate Assistant" },
            {
              type: "steps",
              items: [
                'Mac এ Keychain Access app খোলো (Spotlight: Cmd + Space → "Keychain Access" লিখো)',
                "Menu bar থেকে: Keychain Access → Certificate Assistant → Request a Certificate From a Certificate Authority",
                "Form fill করো (নিচের table দেখো)",
                "Continue → Desktop এ save করো",
              ],
            },
            {
              type: "table",
              rows: [
                ["User Email Address", "তোমার/client এর email"],
                ["Common Name", "[Your Name]"],
                ["CA Email Address", "(খালি রাখো)"],
                ["Request is", "✅ Saved to disk"],
              ],
            },
            { type: "text", text: "Output: CertificateSigningRequest.certSigningRequest ফাইল তৈরি হবে" },
            {
              type: "note",
              text: "এই একটা CSR file দিয়ে Development ও Distribution দুটো certificate বানানো যাবে",
            },
          ],
        },
        {
          id: "identifier-create",
          heading: "STEP 4 — Identifier Create করো",
          blocks: [
            {
              type: "text",
              text: "কোথায় যাবে: developer.apple.com → Certificates, Identifiers & Profiles → Identifiers",
            },
            {
              type: "steps",
              items: [
                "Identifiers → + (plus) button click করো",
                "Select: App IDs → Continue",
                "Select: App → Continue",
                "Fill করো (নিচের table দেখো)",
              ],
            },
            {
              type: "table",
              rows: [
                ["Description", "Your App Name"],
                ["Bundle ID", "com.yourcompany.appname (Explicit select করো, Wildcard না)"],
              ],
            },
            { type: "text", text: "Capabilities section এ scroll করো এবং প্রয়োজন অনুযায়ী check করো:" },
            {
              type: "steps",
              items: [
                "Push Notifications (push notification লাগলে)",
                "Sign in with Apple (Apple login লাগলে)",
                "Maps (map লাগলে)",
              ],
            },
            { type: "text", text: "Continue → Register" },
            {
              type: "note",
              text: "Bundle ID টা Xcode এর Bundle Identifier এর সাথে exact match করতে হবে",
            },
          ],
        },
        {
          id: "distribution-certificate",
          heading: "STEP 5 — iOS Distribution Certificate Create",
          blocks: [
            { type: "text", text: "App Store এ submit করার জন্য Distribution Certificate দরকার।" },
            { type: "text", text: "কোথায় যাবে: developer.apple.com → Certificates → +" },
            {
              type: "steps",
              items: [
                "Certificates → + button click করো",
                "Software section থেকে: Apple Distribution → Continue",
                'CSR Upload: "Choose File" → Step 3 এ বানানো .certSigningRequest file select করো → Continue',
                "Download করো → distribution.cer file আসবে",
                "সেই .cer file এ double click করো → Keychain Access এ automatically install হবে",
              ],
            },
            {
              type: "note",
              text: 'Verify করো: Keychain Access → My Certificates → "Apple Distribution: [Your Name]" দেখা যাবে',
            },
          ],
        },
        {
          id: "development-certificate",
          heading: "STEP 6 — iOS Development Certificate Create",
          blocks: [
            { type: "text", text: "Real device এ test run করার জন্য Development Certificate দরকার।" },
            { type: "text", text: "কোথায় যাবে: developer.apple.com → Certificates → +" },
            {
              type: "steps",
              items: [
                "Certificates → + button click করো",
                "Software section থেকে: Apple Development → Continue",
                "CSR Upload: Same .certSigningRequest file আবার upload করো → Continue",
                "Download → double click → Keychain এ install",
              ],
            },
            { type: "note", text: "Development + Distribution দুটোই লাগে। একটা দিয়ে কাজ হবে না।" },
          ],
        },
        {
          id: "test-device",
          heading: "STEP 7 — Test Device Add করো",
          blocks: [
            {
              type: "text",
              text: "Development profile এ device add না থাকলে real device এ app run হবে না।",
            },
            { type: "text", text: "কোথায় যাবে: developer.apple.com → Devices → +" },
            { type: "text", text: "UDID বের করার উপায়:" },
            {
              type: "steps",
              items: [
                "iPhone টা Mac এ cable দিয়ে connect করো",
                "Finder খোলো (Cmd + Space → Finder)",
                "Sidebar এ iPhone এর নাম দেখা যাবে → click করো",
                "Serial Number এ click করো → UDID এ switch হবে",
                "Right click → Copy করো",
              ],
            },
            { type: "text", text: "Device Register করো:" },
            {
              type: "table",
              rows: [
                ["Platform", "iOS"],
                ["Device Name", "Test iPhone"],
                ["Device ID", "(copied UDID paste করো)"],
              ],
            },
            { type: "text", text: "→ Continue → Register" },
          ],
        },
        {
          id: "provisioning-profile",
          heading: "STEP 8 — Provisioning Profile Create করো",
          blocks: [
            { type: "text", text: "Profile দুই ধরনের বানাতে হবে।" },
            { type: "text", text: "কোথায় যাবে: developer.apple.com → Profiles → +" },
            { type: "text", text: "8A — Distribution Profile (App Store Submit এর জন্য)" },
            {
              type: "steps",
              items: [
                "Profiles → + click করো",
                "Distribution section: App Store Connect → Continue",
                "App ID select করো: com.yourcompany.appname → Continue",
                "Certificate select করো: iOS Distribution certificate (Step 5 এ বানানো) → Continue",
                "Profile Name দাও: [Your Name] Distribution → Generate → Download",
                ".mobileprovision file এ double click করো → Xcode এ install হবে",
              ],
            },
            { type: "text", text: "8B — Development Profile (Device Testing এর জন্য)" },
            {
              type: "steps",
              items: [
                "Profiles → + click করো",
                "Development section: iOS App Development → Continue",
                "App ID select করো: com.yourcompany.appname → Continue",
                "Certificate select করো: iOS Development certificate (Step 6 এ বানানো) → Continue",
                "Device select করো: Test iPhone (Step 7 এ add করা) → Continue",
                "Profile Name দাও: [Your Name] Development → Generate → Download → double click",
              ],
            },
            {
              type: "note",
              text: 'Profile যদি "Invalid" দেখায় তাহলে delete করে নতুন বানাও — কারণ পুরনো/expire হওয়া certificate দিয়ে profile বানানো হয়েছিল।',
            },
          ],
        },
        {
          id: "push-p12",
          heading: "STEP 9 — Push Notification P12 Certificate বানাও",
          blocks: [
            { type: "text", text: "OneSignal / FCM এ push notification এর জন্য P12 file দরকার।" },
            { type: "text", text: "9A — Apple Push Services Certificate বানাও" },
            { type: "text", text: "কোথায় যাবে: developer.apple.com → Certificates → +" },
            {
              type: "steps",
              items: [
                "Certificates → + click করো",
                "Services section থেকে: Apple Push Notification service SSL (Sandbox & Production) → Continue",
                "App ID select করো: com.yourcompany.appname → Continue",
                "CSR upload করো (.certSigningRequest file) → Continue",
                "Download করো → double click করে Keychain এ install করো",
              ],
            },
            { type: "text", text: "9B — Keychain থেকে P12 Export করো" },
            {
              type: "steps",
              items: [
                "Keychain Access খোলো",
                "বাম দিকে: My Certificates click করো",
                'খোঁজো: "Apple Push Services: com.yourcompany.appname"',
                "সেটার উপর Right click করো",
                'Export "Apple Push Services: com..." click করো',
                "Format: Personal Information Exchange (.p12) select করো",
                "Save করো → একটা password দাও (মনে রাখো!)",
                "Mac এর login password দাও → Done",
              ],
            },
            { type: "text", text: "Output: push_certificate.p12 file তৈরি হবে" },
            { type: "text", text: "9C — OneSignal এ Upload করো" },
            {
              type: "code",
              code: "OneSignal Dashboard\n→ App Settings\n→ Platforms → Apple iOS\n→ .p12 file upload করো\n→ Password দাও (9B তে যেটা দিয়েছিলে)\n→ Save",
            },
          ],
        },
        {
          id: "xcode-archive",
          heading: "STEP 10 — Xcode Final Setup ও Archive",
          blocks: [
            { type: "text", text: "কোথায় যাবে: Xcode → Runner → Signing & Capabilities" },
            {
              type: "steps",
              items: [
                "Runner.xcworkspace open করো",
                "Left sidebar → Runner → Targets → Runner",
                "Signing & Capabilities tab এ যাও",
                "Fill করো (নিচের table দেখো)",
              ],
            },
            {
              type: "table",
              rows: [
                ["Team", "[Your Name] (YOUR_TEAM_ID)"],
                ["Bundle ID", "com.yourcompany.appname"],
                ["Auto Signing", "✅ Automatically manage"],
              ],
            },
            { type: "text", text: "Xcode automatically provisioning profile নেবে" },
            { type: "text", text: "Archive ও Upload করো:" },
            {
              type: "steps",
              items: [
                'Top bar এ device dropdown → "Any iOS Device (arm64)" select করো',
                "Menu: Product → Archive",
                "Archive শেষ হলে Organizer window আসবে",
                '"Distribute App" click করো',
                '"App Store Connect" select করো → Next',
                '"Upload" select করো → Next → Next → Upload',
              ],
            },
            { type: "text", text: "App Store Connect এ:" },
            {
              type: "steps",
              items: [
                "appstoreconnect.apple.com এ যাও",
                "Apps → তোমার app → TestFlight (beta test) অথবা",
                "App Store → Submit for Review",
              ],
            },
          ],
        },
        {
          id: "status-check",
          heading: "📊 Quick Status Check",
          blocks: [
            {
              type: "table",
              rows: [
                ["Certificates — Apple Push Services", "✅ Done"],
                ["Certificates — iOS Development", "✅ Done"],
                ["Certificates — iOS Distribution", "✅ Done"],
                ["Certificates — Distribution Managed", "✅ Done"],
                ["Identifiers — App ID", "✅ Done"],
                ["Identifiers — OneSignal Extension", "✅ Done"],
                ["Devices — Test iPhone", "✅ Done"],
                ["Profiles — App Store Distribution", "⚠️ Invalid — Recreate"],
                ["Profiles — Development", "⚠️ Invalid — Recreate"],
                ["P12 Export — Push Notification", "🔄 Export needed"],
              ],
            },
          ],
        },
        {
          id: "common-errors",
          heading: "⚠️ Common Errors ও Solutions",
          blocks: [
            { type: "text", text: '"Communication with Apple failed"' },
            {
              type: "steps",
              items: [
                "Manual flow ব্যবহার করো",
                "Web এ Identifier, Certificate, Profile বানাও",
                "Xcode এ manual signing select করো",
                "Profile manually select করো",
              ],
            },
            { type: "text", text: 'Profile "Invalid" দেখাচ্ছে' },
            {
              type: "steps",
              items: [
                "Developer site এ যাও → Profiles",
                "Invalid profile delete করো",
                "নতুন profile বানাও — নতুন certificate select করো",
                "Download → double click → Xcode refresh করো",
              ],
            },
            { type: "text", text: "Archive এ error আসছে" },
            {
              type: "steps",
              items: [
                "Xcode → Product → Clean Build Folder (Cmd+Shift+K)",
                "Derived Data delete করো: Xcode → Settings → Locations → Derived Data → Arrow click",
                "সেই folder delete করো → Xcode restart",
              ],
            },
            { type: "text", text: '"No accounts with iTunes Connect access"' },
            {
              type: "steps",
              items: [
                "appstoreconnect.apple.com এ login করো",
                "App টা create করা আছে কিনা check করো",
                "Bundle ID match করছে কিনা confirm করো",
              ],
            },
          ],
        },
        {
          id: "useful-links",
          heading: "🔗 Useful Links",
          blocks: [
            {
              type: "steps",
              items: [
                "Apple Developer Portal — developer.apple.com",
                "App Store Connect — appstoreconnect.apple.com",
                "Apple Certificate Guide — developer.apple.com/help/account",
                "Flutter iOS Deployment Docs — docs.flutter.dev/deployment/ios",
              ],
            },
            {
              type: "note",
              text: "Client ও account-specific details (Team ID, bundle identifier, device names) এখানে generic placeholder দিয়ে রাখা হয়েছে — প্রতিটা real project এ নিজের actual values বসাতে হবে।",
            },
          ],
        },
      ],
    },
];

export const blog: { title: string; description: string; posts: BlogPost[] } = {
  title: "Blog",
  description:
    "Topics I write about and share knowledge on — Flutter architecture, backend integration, and mobile engineering practices.",
  posts: [...rawPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  ),
};
