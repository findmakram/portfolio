import { useMemo, useState } from "react";
import Tilt from "react-parallax-tilt";
import { AnimatePresence, motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { projects } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { TProject } from "../../types";

const PROJECTS_PER_PAGE = 3;

const ProjectCard: React.FC<{ index: number } & TProject> = ({
    index,
    name,
    description,
    tags,
    image,
    sourceCodeLink,
    liveDemoLink,
}) => {
    return (
        <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
            <Tilt
                glareEnable
                tiltEnable
                tiltMaxAngleX={30}
                tiltMaxAngleY={30}
                glareColor="#aaa6c3"
            >
                <div className="bg-tertiary flex h-[570px] w-full flex-col rounded-2xl p-5 sm:w-75">
                    <div className="relative h-57.5 w-full shrink-0">
                        <img
                            src={image}
                            alt={name}
                            className="h-full w-full rounded-2xl object-cover"
                        />
                    </div>
                    <div className="mt-5 shrink-0">
                        <h3 className="text-[24px] font-bold text-white">{name}</h3>
                        <p className="text-secondary mt-2 line-clamp-3 min-h-[4.5rem] text-[14px] leading-6">{description}</p>
                    </div>
                    <div className="mt-4 flex min-h-14 max-h-14 shrink-0 flex-wrap content-start gap-2 overflow-hidden">
                        {tags.map((tag) => (
                            <p key={tag.name} className={`text-[14px] ${tag.color}`}>
                                #{tag.name}
                            </p>
                        ))}
                    </div>
                    <div className="mt-auto flex shrink-0 gap-3 pt-5">
                        <a
                            href={liveDemoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg bg-[#F97316] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                        >
                            Live Demo
                        </a>
                        <a
                            href={sourceCodeLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-secondary px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-black-100"
                        >
                            GitHub
                        </a>
                    </div>
                </div>
            </Tilt>
        </motion.div>
    );
};

const Works = () => {
    const [page, setPage] = useState(0);
    const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
    const paginatedProjects = useMemo(() => {
        const start = page * PROJECTS_PER_PAGE;
        return projects.slice(start, start + PROJECTS_PER_PAGE);
    }, [page]);

    return (
        <>
            <Header useMotion={true} {...config.sections.works} />

            <div className="flex w-full">
                <motion.p
                    className="text-secondary mt-3 max-w-3xl text-[17px] leading-7.5"
                >
                    {config.sections.works.content}
                </motion.p>
            </div>

            <div className="mt-20 flex flex-col items-center gap-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={page}
                        initial="hidden"
                        animate="show"
                        variants={{
                            hidden: { opacity: 0 },
                            show: {
                                opacity: 1,
                                transition: { staggerChildren: 0.1, delayChildren: 0.05 },
                            },
                        }}
                        className="grid grid-cols-1 justify-items-center gap-7 md:grid-cols-2 xl:grid-cols-3"
                    >
                        {paginatedProjects.map((project, index) => (
                            <ProjectCard key={project.name} index={index} {...project} />
                        ))}
                    </motion.div>
                </AnimatePresence>
                {totalPages > 1 && (
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => setPage((current) => Math.max(0, current - 1))}
                            disabled={page === 0}
                            className="border-secondary text-secondary hover:bg-tertiary disabled:opacity-40 rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed"
                            aria-label="Previous page"
                        >
                            Previous
                        </button>
                        <span className="text-secondary text-sm" aria-live="polite">
                            Page {page + 1} of {totalPages}
                        </span>
                        <button
                            type="button"
                            onClick={() => setPage((current) => Math.min(totalPages - 1, current + 1))}
                            disabled={page >= totalPages - 1}
                            className="border-secondary text-secondary hover:bg-tertiary disabled:opacity-40 rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed"
                            aria-label="Next page"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default SectionWrapper(Works, "");
