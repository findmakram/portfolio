import { motion } from "framer-motion";

import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";

const Tech = () => {
  return (
    <section className="flex flex-col items-center justify-center py-20">
      <div className="flex flex-col items-center text-center">
        <p className="text-secondary text-sm uppercase tracking-wider">
          Skills
        </p>
        <h2 className="text-white text-3xl sm:text-4xl font-bold mt-2">
          Technologies I work with
        </h2>
      </div>

      <div className="mt-10 flex flex-row flex-wrap justify-center gap-8">
        {technologies.map((technology, index) => (
          <motion.div
            key={technology.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col items-center"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-black-200 shadow-card">
              <img
                src={technology.icon}
                alt={technology.name}
                className="h-14 w-14 object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm text-secondary">
              {technology.name}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SectionWrapper(Tech, "tech");
