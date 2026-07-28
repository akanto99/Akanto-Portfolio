"use client";

import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Container from "@/components/shared/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { contact } from "@/data/contact";

type Status = "idle" | "sending" | "success" | "error";

const field = (name: string, label: string, type = "text") => ({ name, label, type });

const fields = [
  field("firstname", "First name"),
  field("lastname", "Last name"),
  field("email", "Email address", "email"),
  field("phone", "Phone number", "tel"),
];

const Contact = () => {
  const form = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    emailjs.sendForm(serviceId, templateId, form.current, { publicKey }).then(
      () => {
        setStatus("success");
        form.current?.reset();
      },
      () => {
        setStatus("error");
      }
    );
  };

  return (
    <section id="contact" className="scroll-mt-20 py-16 xl:py-24">
      <Container>
        <SectionHeading eyebrow="Contact" title="Get in touch" description={contact.description} />

        <div className="mt-14 grid grid-cols-1 gap-10 xl:grid-cols-[1fr_1.2fr]">
          <Reveal className="order-2 flex flex-col justify-center gap-8 xl:order-1">
            <ul className="flex flex-col gap-8">
              {contact.info.map((item) => (
                <li key={item.title} className="flex items-center gap-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-xl text-accent">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-sm text-white/50">{item.title}</p>
                    {item.href ? (
                      <a href={item.href} className="text-lg text-white transition-colors hover:text-accent">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-lg text-white">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="order-1 xl:order-2" delay={0.1}>
            <form
              ref={form}
              onSubmit={sendEmail}
              className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-10"
            >
              <h3 className="text-2xl font-semibold text-white">{contact.title}</h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {fields.map(({ name, label, type }) => (
                  <div key={name} className="flex flex-col gap-2">
                    <label htmlFor={name} className="text-xs font-medium text-white/50">
                      {label}
                    </label>
                    <Input id={name} type={type} name={name} required={name !== "phone"} />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="service" className="text-xs font-medium text-white/50">
                  Which service do you need?
                </label>
                <Input id="service" type="text" name="service" placeholder="e.g. Flutter app development" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-medium text-white/50">
                  Message
                </label>
                <Textarea id="message" className="h-[160px]" name="message" required />
              </div>

              <div className="flex items-center gap-4">
                <Button type="submit" size="md" disabled={status === "sending"} className="max-w-48">
                  {status === "sending" ? "Sending..." : "Send message"}
                </Button>

                {status === "success" && (
                  <p className="text-sm text-accent">Message sent — I'll reply soon.</p>
                )}
                {status === "error" && (
                  <p className="text-sm text-red-400">Something went wrong. Please try again.</p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
