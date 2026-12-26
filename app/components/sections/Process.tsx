import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { processSteps } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";

const Process = () => {
    return (
        <>
            <Header useMotion={true} {...config.sections.process} />

            <div className="flex w-full">
                <p className="text-secondary mt-3 max-w-3xl text-[17px] leading-7.5">
                    {config.sections.process.content}
                </p>
            </div>

            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                variants={{
                    hidden: { opacity: 0 },
                    show: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1, delayChildren: 0.05 },
                    },
                }}
                className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3"
            >
                {processSteps.map((step, index) => (
                    <motion.div
                        key={step.step}
                        variants={fadeIn("up", "spring", index * 0.15, 0.75)}
                        className="border-secondary/30 flex flex-col border-t pt-6"
                    >
                        <p className="text-[#F97316] text-[32px] leading-none font-bold">
                            {step.step}
                        </p>
                        <h3 className="mt-4 text-[20px] font-bold text-white">{step.title}</h3>
                        <p className="text-secondary mt-3 text-[15px] leading-7">
                            {step.description}
                        </p>
                    </motion.div>
                ))}
            </motion.div>

            <div className="border-secondary/30 mt-14 rounded-2xl border p-7">
                <h3 className="text-[18px] font-bold text-white">What I need from you</h3>
                <p className="text-secondary mt-3 text-[15px] leading-7">
                    A kickoff call, your logo and any brand assets, the content you already have,
                    and one decision-maker who can approve design. That is it. If you do not have
                    content ready, I will tell you exactly what to write and edit what you send.
                </p>
                <a
                    href="#contact"
                    data-audit-open
                    className="mt-6 inline-flex w-fit rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                >
                    Run the free audit
                </a>
            </div>
        </>
    );
};

export default SectionWrapper(Process, "process");
