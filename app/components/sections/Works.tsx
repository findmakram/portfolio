import { useState, useMemo } from "react";
import Tilt from "react-parallax-tilt";
import { motion, AnimatePresence } from "framer-motion";

import { github } from "../../assets";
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
                <div className="bg-tertiary w-full rounded-2xl p-5 sm:w-75">
                    <div className="relative h-57.5 w-full">
                        <img
                            src={image}
                            alt={name}
                            className="h-full w-full rounded-2xl object-cover"
                        />
                        <div className="card-img_hover absolute inset-0 m-3 flex justify-end">
                            <div
                                onClick={() => window.open(sourceCodeLink, "_blank")}
                                className="black-gradient flex h-10 w-10 cursor-pointer items-center justify-center rounded-full"
                            >
                                <img
                                    src={github.src}
                                    alt="github"
                                    className="h-1/2 w-1/2 object-contain"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-5">
                        <h3 className="text-[24px] font-bold text-white">{name}</h3>
                        <p className="text-secondary mt-2 text-[14px]">{description}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <p key={tag.name} className={`text-[14px] ${tag.color}`}>
                                #{tag.name}
                            </p>
                        ))}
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

    const goToPage = (nextPage: number) => {
        setPage(Math.max(0, Math.min(nextPage, totalPages - 1)));
    };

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
                        className="flex flex-wrap justify-center gap-7"
                    >
                        {paginatedProjects.map((project, index) => (
                            <ProjectCard
                                key={`project-${page}-${index}-${project.name}`}
                                index={index}
                                {...project}
                            />
                        ))}
                    </motion.div>
                </AnimatePresence>

                {totalPages > 1 && (
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => goToPage(page - 1)}
                            disabled={page === 0}
                            className="border-secondary text-secondary hover:bg-tertiary disabled:opacity-40 rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed"
                            aria-label="Previous page"
                        >
                            Previous
                        </button>
                        <span className="text-secondary text-sm">
                            Page {page + 1} of {totalPages}
                        </span>
                        <button
                            type="button"
                            onClick={() => goToPage(page + 1)}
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
