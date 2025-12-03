import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";
import { experiences } from "@/data/portfolio";

const ExperienceCard = ({
  experience,
  index,
  isLeft,
}: {
  experience: typeof experiences[0];
  index: number;
  isLeft: boolean;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className={`flex items-center gap-8 ${isLeft ? "lg:flex-row" : "lg:flex-row-reverse"}`}
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
    >
      {/* Card */}
      <div className="flex-1 glass-card p-6 hover-lift">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Briefcase className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">{experience.title}</h3>
            <p className="text-primary">{experience.company}</p>
          </div>
        </div>
        
        <p className="mono-text text-sm text-muted-foreground mb-4">
          {experience.period}
        </p>
        
        <p className="text-muted-foreground mb-4 leading-relaxed">
          {experience.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {experience.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-md bg-surface text-xs text-muted-foreground border border-border/50"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Timeline dot - hidden on mobile */}
      <div className="hidden lg:flex w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20 flex-shrink-0 z-10" />

      {/* Empty space for alignment */}
      <div className="hidden lg:block flex-1" />
    </motion.div>
  );
};

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent" />
      
      <div className="section-container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="mono-text text-primary text-sm mb-4">03. Experience</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Work <span className="text-gradient">History</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - hidden on mobile */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/30 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                experience={exp}
                index={index}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
