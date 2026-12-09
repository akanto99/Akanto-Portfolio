import Image from "next/image";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import { Check } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/badge";
import { projectsData } from "@/data/projects";

const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-20 py-16 xl:py-24">
      <Container>
        <SectionHeading
          eyebrow="Featured Work"
          title={projectsData.title}
          description={projectsData.description}
        />

        <div className="mt-16 flex flex-col gap-20">
          {projectsData.items.map((project, index) => {
            const isReversed = index % 2 === 1;
            const hasLinks = project.live || project.github;

            return (
              <Reveal key={project.title}>
                <article className="grid grid-cols-1 items-center gap-10 xl:grid-cols-2 xl:gap-16">
                  <div className={isReversed ? "xl:order-2" : "xl:order-1"}>
                    <div className="group relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/10 bg-surface">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={`${project.title} application screenshot`}
                          fill
                          sizes="(max-width: 1200px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-accent/20 via-surface to-surface p-8 text-center transition-transform duration-700 ease-out group-hover:scale-105">
                          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                            {project.category}
                          </span>
                          <span className="text-3xl font-semibold text-white sm:text-4xl">
                            {project.title}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/0 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
                      <span className="absolute left-5 top-5 font-mono text-5xl font-extrabold text-white/10">
                        {project.num}
                      </span>
                    </div>
                  </div>

                  <div className={isReversed ? "xl:order-1" : "xl:order-2"}>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                      {project.category}
                    </span>
                    <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-white/60">{project.description}</p>

                    <ul className="mt-5 flex flex-col gap-2">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex gap-3 text-sm text-white/65">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <Badge key={tech} variant="accent">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-7 flex items-center gap-4">
                      {hasLinks ? (
                        <>
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View live demo of ${project.title}`}
                              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:border-accent hover:text-accent"
                            >
                              <BsArrowUpRight className="text-xl" />
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} source on GitHub`}
                              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:border-accent hover:text-accent"
                            >
                              <BsGithub className="text-xl" />
                            </a>
                          )}
                        </>
                      ) : (
                        <Badge variant="outline">Confidential Client Project</Badge>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Projects;
