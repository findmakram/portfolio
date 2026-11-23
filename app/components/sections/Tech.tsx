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

      <div className="mt-10 grid w-full max-w-6xl gap-6 md:grid-cols-2">
        {technologies.map((group, index) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-2xl bg-black-100 p-6"
          >
            <h3 className="text-lg font-semibold text-white">{group.category}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill} className="rounded-full bg-tertiary px-3 py-1.5 text-sm text-secondary">
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SectionWrapper(Tech, "tech");
