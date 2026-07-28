import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/badge";
import { blog } from "@/data/blog";

const Blog = () => {
  return (
    <section id="blog" className="scroll-mt-20 py-24 xl:py-32">
      <Container>
        <SectionHeading eyebrow="Writing" title={blog.title} description={blog.description} />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {blog.posts.map((post, index) => (
            <Reveal key={post.title} delay={(index % 3) * 0.06}>
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-accent/30 hover:bg-white/[0.04]">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent">
                    {post.icon}
                  </span>
                  <Badge variant="outline">{post.tag}</Badge>
                </div>
                <h3 className="text-lg font-semibold leading-snug text-white">{post.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">{post.excerpt}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Blog;
