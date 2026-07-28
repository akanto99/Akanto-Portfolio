import { GraduationCap } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { education } from "@/data/education";

const Education = () => {
  return (
    <section id="education" className="scroll-mt-20 py-24 xl:py-32">
      <Container>
        <SectionHeading eyebrow="Education" title={education.title} description={education.description} />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {education.items.map((item, index) => (
            <Reveal key={item.institution} delay={(index % 3) * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <GraduationCap className="h-7 w-7 text-accent" />
                <span className="mt-4 block font-mono text-xs uppercase tracking-[0.15em] text-white/40">
                  {item.duration}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-white">{item.degree}</h3>
                <p className="mt-1 text-sm text-white/55">{item.institution}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Education;
