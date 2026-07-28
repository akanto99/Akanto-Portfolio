import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { experience } from "@/data/experience";

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-20 py-16 xl:py-24">
      <Container>
        <SectionHeading eyebrow="Experience" title={experience.title} description={experience.description} />

        <ol className="mt-14 flex flex-col gap-10 border-l border-white/10 pl-8 sm:pl-10">
          {experience.items.map((item, index) => (
            <Reveal key={item.company} delay={index * 0.1}>
              <li className="relative">
                <span className="absolute -left-[2.6rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-primary sm:-left-[3.15rem]" />

                <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                  {item.duration}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                  {item.position}
                </h3>
                <p className="mt-1 text-sm text-white/50">{item.company}</p>

                <ul className="mt-4 flex flex-col gap-2">
                  {item.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-3 text-sm leading-relaxed text-white/65">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
};

export default Experience;
