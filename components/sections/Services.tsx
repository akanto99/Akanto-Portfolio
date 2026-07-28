import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { services } from "@/data/services";

const Services = () => {
  return (
    <section id="services" className="scroll-mt-20 py-16 xl:py-24">
      <Container>
        <SectionHeading eyebrow="Services" title={services.title} description={services.description} />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.items.map((service, index) => (
            <Reveal key={service.title} delay={(index % 2) * 0.1}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-white/[0.04]">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent">
                    {service.icon}
                  </span>
                  <span className="font-mono text-4xl font-extrabold text-white/5 transition-colors group-hover:text-accent/20">
                    {service.num}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{service.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;
