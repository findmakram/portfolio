import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { carePlans, pricingTiers } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { TPricingTier } from "../../types";

const PricingCard: React.FC<{ index: number } & TPricingTier> = ({
    index,
    name,
    price,
    pages,
    description,
    features,
    featured,
}) => {
    return (
        <motion.div
            variants={fadeIn("up", "spring", index * 0.2, 0.75)}
            className={`flex h-full flex-col rounded-2xl p-7 ${
                featured
                    ? "bg-tertiary border-2 border-[#F97316]"
                    : "bg-tertiary border-secondary/30 border"
            }`}
        >
            <div className="flex items-start justify-between gap-3">
                <h3 className="text-[20px] font-bold text-white">{name}</h3>
                {featured && (
                    <span className="rounded-full bg-[#F97316] px-3 py-1 text-[11px] font-semibold tracking-wide text-white uppercase">
                        Recommended
                    </span>
                )}
            </div>

            <p className="mt-4 text-[38px] leading-none font-bold text-white">{price}</p>
            <p className="text-secondary mt-2 text-[14px]">{pages}</p>
            <p className="text-secondary mt-4 text-[15px] leading-6">{description}</p>

            <ul className="mt-6 flex flex-col gap-3">
                {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                        <span className="text-white-100 text-[14px] leading-6">{feature}</span>
                    </li>
                ))}
            </ul>

            <a
                href="#contact"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
                    featured
                        ? "bg-[#F97316] text-white hover:bg-orange-600"
                        : "border-secondary hover:bg-black-100 border text-white"
                }`}
            >
                Start with {name}
            </a>
        </motion.div>
    );
};

const Pricing = () => {
    return (
        <>
            <Header useMotion={true} {...config.sections.pricing} />

            <div className="flex w-full">
                <p className="text-secondary mt-3 max-w-3xl text-[17px] leading-7.5">
                    {config.sections.pricing.content}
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
                className="mt-16 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3"
            >
                {pricingTiers.map((tier, index) => (
                    <PricingCard key={tier.name} index={index} {...tier} />
                ))}
            </motion.div>

            <div className="mt-16">
                <h3 className="text-[22px] font-bold text-white">After launch</h3>
                <p className="text-secondary mt-3 max-w-3xl text-[16px] leading-7">
                    Care plans are optional and month to month. Hosting, security updates, backups,
                    and monitoring are included in every plan, so nothing breaks quietly.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {carePlans.map((plan) => (
                        <div
                            key={plan.name}
                            className="bg-tertiary border-secondary/30 flex flex-col rounded-2xl border p-6"
                        >
                            <div className="flex items-baseline justify-between gap-3">
                                <h4 className="text-[18px] font-bold text-white">{plan.name}</h4>
                                <p className="text-[#F97316] text-[18px] font-bold">
                                    {plan.price}
                                    <span className="text-secondary text-[13px] font-normal">
                                        {" "}
                                        /mo
                                    </span>
                                </p>
                            </div>
                            <p className="text-secondary mt-3 text-[14px] leading-6">
                                {plan.includes}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="border-secondary/30 mt-12 rounded-2xl border p-6">
                <h3 className="text-[16px] font-semibold text-white">Add-ons and terms</h3>
                <ul className="text-secondary mt-3 grid grid-cols-1 gap-2 text-[14px] leading-6 md:grid-cols-2">
                    <li>Extra page: $250</li>
                    <li>E-commerce: $2,500</li>
                    <li>Booking system: $750</li>
                    <li>Advanced local SEO: $500</li>
                    <li>Copywriting: $175 per page</li>
                    <li>Logo and brand kit: $600</li>
                </ul>
                <p className="text-secondary mt-4 text-[14px] leading-6">
                    Two revision rounds are included in every package, and every build carries a
                    30-day warranty after launch. Payment is split 50 / 25 / 25 across kickoff,
                    design approval, and launch. Hourly work, when you need it, is $110.
                </p>
            </div>
        </>
    );
};

export default SectionWrapper(Pricing, "pricing");
