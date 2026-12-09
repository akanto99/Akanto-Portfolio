import { siteConfig } from "@/lib/site-config";

const JsonLd = () => {
  const json = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: "Flutter Mobile Application & Full-Stack Developer",
    email: siteConfig.email,
    image: `${siteConfig.url}/aka.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "BD",
    },
    sameAs: [
      siteConfig.links.github,
      siteConfig.links.linkedin,
      siteConfig.links.facebook,
      siteConfig.links.instagram,
    ],
    knowsAbout: [
      "Flutter",
      "Dart",
      "Cross-Platform Mobile Development",
      "Clean Architecture",
      "Firebase",
      "REST APIs",
      "BLoC",
      "Provider",
      "Android",
      "iOS",
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
};

export default JsonLd;
