import { ArrowRight } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/badge";
import { blog } from "@/data/blog";
import { siteConfig } from "@/lib/site-config";

const Blog = () => {
  return (
    <section id="blog" className="scroll-mt-20 py-24 xl:py-32">
      <Container>
        <SectionHeading eyebrow="Writing" title={blog.title} description={blog.description} />
      </Container>

      <Reveal className="relative mt-14">
        <div className="scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 sm:px-[max(1.5rem,calc((100vw-1200px)/2+1.5rem))]">
          {blog.posts.map((post) => (
            <article
              key={post.title}
              className="flex w-[320px] shrink-0 snap-start flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-accent/30 hover:bg-white/[0.04] sm:w-[360px]"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent">
                  {post.icon}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent">
                  {post.category}
                </span>
              </div>

              <h3 className="text-lg font-semibold leading-snug text-white">{post.title}</h3>
              <p className="text-sm leading-relaxed text-white/60">{post.excerpt}</p>

              <ul className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="px-2.5 py-0.5 text-[11px]">
                    {tag}
                  </Badge>
                ))}
              </ul>

              <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/40">
                <span>
                  {siteConfig.name} · {post.readTime}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-accent">
                  Read More
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>
          ))}
          <div className="w-px shrink-0" aria-hidden="true" />
        </div>

        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-primary to-transparent" />
      </Reveal>
    </section>
  );
};

export default Blog;
