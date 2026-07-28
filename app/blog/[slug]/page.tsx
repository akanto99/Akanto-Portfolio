import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/shared/Container";
import { Badge } from "@/components/ui/badge";
import { TableOfContents, BlogSectionBlock } from "@/components/shared/BlogBlocks";
import { blog } from "@/data/blog";
import { siteConfig } from "@/lib/site-config";
import { formatDate } from "@/lib/utils";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blog.posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blog.posts.find((item) => item.slug === slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${siteConfig.url}/blog/${post.slug}`,
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blog.posts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="py-16 xl:py-24">
      <Container className="max-w-3xl">
        <Link
          href="/#blog"
          className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        <div className="mt-8 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent">
            {post.icon}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
            {post.category}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-4xl">
          {post.title}
        </h1>

        <p className="mt-4 text-sm text-white/40">
          {siteConfig.name} · {formatDate(post.date)} · {post.readTime}
        </p>

        {post.content && post.content.length > 0 && (
          <div className="mt-10 flex flex-col gap-5 border-t border-white/10 pt-10">
            {post.content.map((paragraph, index) => (
              <p key={index} className="leading-relaxed text-white/70">
                {paragraph}
              </p>
            ))}
          </div>
        )}

        {post.sections && post.sections.length > 0 && (
          <div className="mt-10 flex flex-col gap-10 border-t border-white/10 pt-10">
            <TableOfContents sections={post.sections} />
            {post.sections.map((section) => (
              <BlogSectionBlock key={section.id} section={section} />
            ))}
          </div>
        )}

        <ul className="mt-10 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </ul>

        <div className="mt-14 flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/60">
            Have a Flutter project that needs this kind of thinking applied to it?
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-accent-hover"
          >
            Get in touch
          </Link>
        </div>
      </Container>
    </article>
  );
}
