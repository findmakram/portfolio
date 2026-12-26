import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { caseStudies } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { TCaseStudy } from "../../types";

const CaseStudyCard: React.FC<{ index: number } & TCaseStudy> = ({
    index,
    name,
    category,
    service,
    summary,
    tags,
}) => {
    return (
        <motion.div
            variants={fadeIn("up", "spring", index * 0.15, 0.75)}
            className="bg-tertiary flex h-full w-full flex-col rounded-2xl p-6"
        >
            <div className="flex items-center justify-between gap-3">
                <p className="text-[#F97316] text-[13px] font-semibold tracking-[0.15em] uppercase">
                    {category}
                </p>
                <p className="text-secondary text-[13px]">{service}</p>
            </div>
            <h3 className="mt-4 text-[22px] leading-tight font-bold text-white">{name}</h3>
            <p className="text-secondary mt-3 text-[15px] leading-7">{summary}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {tags.map((tag) => (
                    <span
                        key={tag}
                        className="border-secondary/40 text-secondary rounded-full border px-3 py-1 text-[12px]"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </motion.div>
    );
};

const Works = () => {
    return (
        <>
            <Header useMotion={true} {...config.sections.works} />

            <div className="flex w-full">
                <p className="text-secondary mt-3 max-w-3xl text-[17px] leading-7.5">
                    {config.sections.works.content}
                </p>
            </div>

            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                variants={{
                    hidden: { opacity: 0 },
                    show: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1, delayChildren: 0.05 },
                    },
                }}
                className="mt-16 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
                {caseStudies.map((study, index) => (
                    <CaseStudyCard key={study.name} index={index} {...study} />
                ))}
            </motion.div>

            <p className="text-secondary mt-10 text-[15px]">
                More work, including in-progress builds, available on request.{" "}
                <a
                    href={`mailto:${config.html.email}`}
                    className="text-[#F97316] underline underline-offset-4 hover:no-underline"
                >
                    Ask for the full list
                </a>
                .
            </p>
        </>
    );
};

export default SectionWrapper(Works, "work");
