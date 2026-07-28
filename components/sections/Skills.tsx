import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { skills } from "@/data/skills";

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-20 py-24 xl:py-32">
      <Container>
        <SectionHeading eyebrow="Skills" title={skills.title} description={skills.description} />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {skills.categories.map((group, index) => (
            <Reveal key={group.category} delay={(index % 3) * 0.08}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-accent/30 hover:bg-white/[0.04]">
                <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-accent">
                  {group.category}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/75"
                    >
                      <span className="text-base text-accent">{skill.icon}</span>
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;
