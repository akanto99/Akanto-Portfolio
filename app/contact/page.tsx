"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import React, { FormEvent, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { FaPhoneAlt, FaEnvelope, FaMapMarkedAlt } from 'react-icons/fa';

const info = [
    {
        icon: <FaPhoneAlt />,
        title: "Phone",
        description: "(+880) 192 8387003"
    },
    {
        icon: <FaEnvelope />,
        title: "Email",
        description: "akanto.appdev@gmail.com"
    },
    {
        icon: <FaMapMarkedAlt />,
        title: "Address",
        description: "Uttara Sector-10, Dhaka, Bangladesh"
    },
];

import { motion } from "framer-motion";

const Contact = () => {
    // Ref for form
    const form = useRef<HTMLFormElement | null>(null);

    const sendEmail = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (form.current) {
            emailjs
                .sendForm('service_8i14s8p', 'template_0mkn25c', form.current, {
                    publicKey: 'WecQs11ZjqEyFBb0G', // Replace with your actual public key
                })
                .then(
                    () => {
                        console.log('SUCCESS!');
                        alert('Message sent successfully!');
                    },
                    (error) => {
                        console.log('FAILED...', error.text);
                        alert('Error sending message');
                    }
                );
        }
    };

    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{
                opacity: 1,
                transition: {
                    delay: 2.4, duration: 0.4, ease: "easeIn"
                },
            }}
            className="py-6"
        >
            <div className="container mx-auto">
                <div className="flex flex-col xl:flex-row gap-[30px]">
                    {/* Form */}
                    <div className="xl:h-[54%] order-2 xl:order-none">
                        <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-6 p-10 bg-[#27272c] rounded-xl">
                            <h3 className="text-4xl text-accent">Lets work together</h3>
                            <p className="text-white/60">
                            I'm always open to new opportunities and collaborations. Whether you have a project in mind, need assistance with Flutter development, UI/UX design, or just want to connect—feel free to reach out. Let's create something amazing together!
                             </p>

                            {/* Input Fields */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input type="text" name="firstname" placeholder="First name" />
                                <Input type="text" name="lastname" placeholder="Last name" />
                                <Input type="email" name="email" placeholder="Email address" />
                                <Input type="phone" name="phone" placeholder="Phone number" />
                                <Input type="text" name="service" placeholder="Which service do you want?" />
                            </div>

                            {/* Textarea */}
                            <Textarea className="h-[200px]" name="message" placeholder="Type your message here" />

                            {/* Submit Button */}
                            <Button size="md" className="max-w-40">Send message</Button>
                        </form>
                    </div>

                    {/* Info Section */}
                    <div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
                        <ul className="flex flex-col gap-10">
                            {info.map((item, index) => {
                                return (
                                    <li key={index} className="flex items-center gap-6">
                                        <div className="w-[52px] h-[52px] xl:w-[72px] xl:w-[72px] bg-[#27272c] text-accent rounded-md flex items-center justify-center">
                                            <div className="text-[28px]">{item.icon}</div>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-white/60">{item.title}</p>
                                            <h3 className="text-lg">{item.description}</h3>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </motion.section>
    );
};

export default Contact;
