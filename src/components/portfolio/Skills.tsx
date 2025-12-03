import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/data/portfolio";

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-sm text-muted-foreground mono-text">{level}%</span>
      </div>
      <div className="h-2 bg-surface rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary via-primary to-secondary"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

const SkillCategory = ({
  title,
  skillList,
  delay,
}: {
  title: string;
  skillList: { name: string; level: number }[];
  delay: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="glass-card p-6"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      <h3 className="text-lg font-semibold mb-6 text-gradient">{title}</h3>
      {skillList.map((skill, index) => (
        <SkillBar
          key={skill.name}
          name={skill.name}
          level={skill.level}
          delay={delay + 0.1 + index * 0.1}
        />
      ))}
    </motion.div>
  );
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 bg-radial-gradient opacity-50" />
      
      <div className="section-container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="mono-text text-primary text-sm mb-4">02. My Skills</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Technical <span className="text-gradient">Expertise</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkillCategory title="Backend" skillList={skills.backend} delay={0} />
          <SkillCategory title="Mobile" skillList={skills.mobile} delay={0.1} />
          <SkillCategory title="Frontend" skillList={skills.frontend} delay={0.2} />
          <SkillCategory title="Other" skillList={skills.other} delay={0.3} />
        </div>
      </div>
    </section>
  );
};

export default Skills;
