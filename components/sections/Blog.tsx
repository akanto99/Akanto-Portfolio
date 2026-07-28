"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/badge";
import { blog } from "@/data/blog";
import { siteConfig } from "@/lib/site-config";

const BlogSliderBtns = () => {
  const swiper = useSwiper();

  return (
    <div className="mt-8 flex items-center justify-center gap-3 xl:justify-end">
      <button
        type="button"
        onClick={() => swiper.slidePrev()}
        aria-label="Previous post"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-accent hover:text-accent"
      >
        <PiCaretLeftBold />
      </button>
      <button
        type="button"
        onClick={() => swiper.slideNext()}
        aria-label="Next post"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-accent hover:text-accent"
      >
        <PiCaretRightBold />
      </button>
    </div>
  );
};

const Blog = () => {
  return (
    <section id="blog" className="scroll-mt-20 py-16 xl:py-24">
      <Container>
        <SectionHeading eyebrow="Writing" title={blog.title} description={blog.description} />

        <Reveal className="mt-14">
          <Swiper
            spaceBetween={24}
            slidesPerView={1.1}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 24 },
              1200: { slidesPerView: 3, spaceBetween: 24 },
            }}
          >
            {blog.posts.map((post) => (
              <SwiperSlide key={post.slug} className="h-auto py-1">
                <article className="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-accent/30 hover:bg-white/[0.04]">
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
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      Read More
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </SwiperSlide>
            ))}
            <BlogSliderBtns />
          </Swiper>
        </Reveal>
      </Container>
    </section>
  );
};

export default Blog;
