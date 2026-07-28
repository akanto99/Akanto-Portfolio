import { cn } from "@/lib/utils";
import type { BlogBlock, BlogSection } from "@/types";

export const TableOfContents = ({ sections }: { sections: BlogSection[] }) => (
  <nav className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
    <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">Table of Contents</p>
    <ol className="mt-4 flex flex-col gap-2">
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="text-sm text-white/60 transition-colors hover:text-accent"
          >
            {section.heading}
          </a>
        </li>
      ))}
    </ol>
  </nav>
);

const Block = ({ block }: { block: BlogBlock }) => {
  switch (block.type) {
    case "text":
      return <p className="leading-relaxed text-white/70">{block.text}</p>;

    case "steps":
      return (
        <ol className="flex flex-col gap-2">
          {block.items.map((item, index) => (
            <li key={index} className="flex gap-3 text-sm leading-relaxed text-white/70">
              <span className="mt-0.5 shrink-0 font-mono text-xs text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      );

    case "code":
      return (
        <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#0c0d0f] p-4 font-mono text-[13px] leading-relaxed text-white/80">
          <code>{block.code}</code>
        </pre>
      );

    case "note":
      return (
        <div className="rounded-xl border border-accent/20 bg-accent/5 p-4 text-sm leading-relaxed text-accent">
          {block.text}
        </div>
      );

    case "table":
      return (
        <div className="overflow-hidden rounded-xl border border-white/10">
          {block.rows.map(([key, value], index) => (
            <div
              key={index}
              className={cn(
                "grid grid-cols-1 gap-1 px-4 py-3 text-sm sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-4",
                index !== block.rows.length - 1 && "border-b border-white/10"
              )}
            >
              <span className="text-white/50">{key}</span>
              <span className="break-words text-white/80">{value}</span>
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
};

export const BlogSectionBlock = ({ section }: { section: BlogSection }) => (
  <div id={section.id} className="scroll-mt-24">
    <h2 className="text-xl font-semibold text-white sm:text-2xl">{section.heading}</h2>
    <div className="mt-4 flex flex-col gap-4">
      {section.blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  </div>
);
