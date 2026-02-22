"use client"

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import * as emailjs from "@emailjs/browser";

import { EarthCanvas } from "../canvas";
import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";

import { useEffect } from "react";

const INITIAL_STATE = Object.fromEntries(
    Object.keys(config.contact.form).map((input) => [input, ""])
);

const emailjsConfig: {
    serviceId: string | undefined;
    templateId: string | undefined;
    accessToken: string | undefined;
} = {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID as string | undefined,
    templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID as string | undefined,
    accessToken: process.env.NEXT_PUBLIC_EMAILJS_ACCESS_TOKEN as string | undefined,
};

const Contact = () => {
    const formRef = useRef<HTMLFormElement | null>(null);
    const [form, setForm] = useState(INITIAL_STATE);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (emailjsConfig.accessToken) {
            emailjs.init(emailjsConfig.accessToken);
        }
    }, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | undefined
    ) => {
        if (e === undefined) return;
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement> | undefined) => {
        if (e === undefined) return;
        e.preventDefault();
        setLoading(true);

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.email)) {
          alert('Please enter a valid email address.');
          return;
        }
        
        if (!form.name || !form.email || !form.message) {
            alert('Please fill in all required fields.');
            return;
          }

        if (!emailjsConfig.serviceId || !emailjsConfig.templateId || !emailjsConfig.accessToken) {
            console.error("Missing EmailJS environment variables");
            alert("Email service is not configured correctly.");
            setLoading(false);
            return;
        }

        emailjs
            .send(
                emailjsConfig.serviceId!,
                emailjsConfig.templateId!,
                {
                    form_name: form.name,
                    to_name: config.html.fullName,
                    from_email: form.email,
                    to_email: config.html.email,
                    message: form.message,
                },
                emailjsConfig.accessToken!
            )
            .then(
                () => {
                    setLoading(false);
                    alert("Thank you. I will get back to you as soon as possible.");

                    setForm(INITIAL_STATE);
                },
                (error) => {
                    setLoading(false);

                    console.log(error);
                    alert("Something went wrong.");
                }
            );
    };

    return (
        <div
            className={`flex flex-col-reverse gap-10 overflow-hidden xl:mt-12 xl:flex-row`}
        >
            <motion.div
                variants={slideIn("left", "tween", 0.2, 1)}
                className="bg-black-100 flex-[0.75] rounded-2xl p-8"
            >
                <Header useMotion={false} {...config.contact} />

                <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="mt-12 flex flex-col gap-8"
                >
                    {Object.keys(config.contact.form).map((input) => {
                        const { span, placeholder } =
                            config.contact.form[input as keyof typeof config.contact.form];
                        const Component = input === "message" ? "textarea" : "input";

                        return (
                            <label key={input} className="flex flex-col">
                                <span className="mb-4 font-medium text-white">{span}</span>
                                <Component
                                    type={input === "email" ? "email" : "text"}
                                    name={input}
                                    value={form[`${input}`]}
                                    onChange={handleChange}
                                    placeholder={placeholder}
                                    className="bg-tertiary placeholder:text-secondary rounded-lg border-none px-6 py-4 font-medium text-white outline-none"
                                    {...(input === "message" && { rows: 7 })}
                                />
                            </label>
                        );
                    })}
                    <button
                        type="submit"
                        className="bg-tertiary shadow-primary w-fit rounded-xl px-8 py-3 font-bold text-white shadow-md outline-none"
                    >
                        {loading ? "Sending..." : "Send"}
                    </button>
                </form>
            </motion.div>

            <motion.div
                variants={slideIn("right", "tween", 0.2, 1)}
                className="h-87.5 md:h-137.5 xl:h-auto xl:flex-1"
            >
                <EarthCanvas />
            </motion.div>
        </div>
    );
};

export default SectionWrapper(Contact, "contact");
