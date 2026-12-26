import { motion } from "framer-motion";

import { styles } from "../../constants/styles";
import { config } from "../../constants/config";

const SocialIcon = ({ label }: { label: string }) => {
    if (label === "LinkedIn") {
        return (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M5.2 3.5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM3.7 8.5h3v11h-3v-11Zm5 0h2.9V10h.1c.4-.8 1.5-1.8 3.2-1.8 3.4 0 4 2.2 4 5v6.3h-3v-5.6c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.7h-3v-11Z" />
            </svg>
        );
    }

    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1 .1.7 2.1 3.6 1.5.1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.4-5.5-6.1 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.7-2.8 5.8-5.5 6.1.4.4.8 1 .8 2.1v3.1c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
    );
};

const Hero = () => {
    return (
        <section className={`relative mx-auto min-h-screen w-full`}>
            <div
                className={`absolute inset-0 mx-auto flex max-w-7xl flex-row items-center gap-5 ${styles.paddingX}`}
            >
                <div className="mt-5 flex flex-col items-center justify-center">
                    <div className="h-5 w-5 rounded-full bg-[#F97316]" />
                    <div className="bg-[#F97316] h-40 w-1 sm:h-80" />
                </div>

                <div>
                    <p className="mb-4 text-sm font-medium tracking-[0.2em] text-[#F97316] uppercase">
                        {config.hero.eyebrow}
                    </p>
                    <h1 className={`${styles.heroHeadText} text-white`}>
                        {config.hero.headline}{" "}
                        <span className="text-[#F97316]">{config.hero.highlight}</span>
                    </h1>
                    <p className={`${styles.heroSubText} text-white-100 mt-4 max-w-2xl`}>
                        {config.hero.sub}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <a
                            href={config.hero.primaryCta.href}
                            data-audit-open
                            className="inline-flex w-fit rounded-lg bg-[#F97316] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                        >
                            {config.hero.primaryCta.label}
                        </a>
                        <a
                            href={config.hero.secondaryCta.href}
                            className="border-secondary hover:bg-tertiary inline-flex w-fit rounded-lg border px-6 py-3 text-sm font-semibold text-white transition-colors"
                        >
                            {config.hero.secondaryCta.label}
                        </a>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-6">
                        <nav aria-label="Social links" className="flex items-center gap-4">
                            {["LinkedIn", "GitHub"].map((label) => {
                                const link = config.socialLinks.find((item) => item.label === label);
                                if (!link) return null;
                                return (
                                    <a
                                        key={label}
                                        href={link.href}
                                        aria-label={label}
                                        title={label}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-secondary transition-colors hover:text-[#F97316]"
                                    >
                                        <SocialIcon label={label} />
                                    </a>
                                );
                            })}
                        </nav>
                        <a
                            href={`mailto:${config.html.email}`}
                            className="text-secondary text-sm transition-colors hover:text-[#F97316]"
                        >
                            {config.html.email}
                        </a>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-10 flex w-full items-center justify-center">
                <a href="#about" aria-label="Scroll to about section">
                    <div className="border-secondary flex h-16 w-8.75 items-start justify-center rounded-3xl border-4 p-2">
                        <motion.div
                            animate={{
                                y: [0, 24, 0],
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                repeatType: "loop",
                            }}
                            className="bg-secondary mb-1 h-3 w-3 rounded-full"
                        />
                    </div>
                </a>
            </div>
        </section>
    );
};

export default Hero;
