import { Award } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { certificates } from "@/data/certificates";

const Certificates = () => {
  return (
    <section id="certificates" className="scroll-mt-20 py-24 xl:py-32">
      <Container>
        <SectionHeading
          eyebrow="Certificates"
          title={certificates.title}
          description={certificates.description}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {certificates.items.map((item, index) => (
            <Reveal key={item.title} delay={(index % 2) * 0.08}>
              <div className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                  <Award className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-white/55">
                    {item.issuer} · {item.date}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Certificates;
