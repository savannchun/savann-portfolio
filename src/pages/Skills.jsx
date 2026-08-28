import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";

const technicalSkills = [
  {
    name: "HTML",
    description:
      "Building semantic, well-structured, and accessible web pages using clean HTML markup.",
  },
  {
    name: "CSS",
    description:
      "Creating responsive layouts, styling interfaces, and using modern CSS techniques.",
  },
  {
    name: "JavaScript",
    description:
      "Building interactive functionality and applying JavaScript fundamentals to web applications.",
  },
  {
    name: "React",
    description:
      "Creating reusable components and developing responsive user interfaces with React.",
  },
  {
    name: "Tailwind CSS",
    description:
      "Creating modern and responsive interfaces efficiently using utility-first CSS.",
  },
  {
    name: "Git / GitHub",
    description:
      "Managing project versions, tracking changes, and working with GitHub repositories.",
  },
];

const softSkills = [
  {
    name: "English",
    description:
      "Understanding technical information and communicating ideas in English for learning and development.",
  },
  {
    name: "Problem Solving",
    description:
      "Breaking problems into smaller steps and finding practical solutions through logical thinking.",
  },
  {
    name: "Communication",
    description:
      "Sharing ideas clearly, listening to others, and communicating effectively when working on projects.",
  },
];

function SkillTimelineCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
      className="relative sm:pl-16"
    >
      {/* Timeline dot */}
      <div className="absolute left-4 top-6 w-5 h-5 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full border-4 border-[#0f0c29] shadow-md shadow-purple-500/30 hidden sm:block" />

      {/* Card */}
      <div className="group relative overflow-hidden bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-7 border border-white/10 hover:border-purple-400/40 hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-300">
        {/* Hover glow */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative">
          <div className="flex items-start justify-between gap-6 mb-4">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {skill.name}
            </h3>

            <span className="w-2 h-2 mt-2 rounded-full bg-gradient-to-r from-purple-400 to-indigo-400 shadow-lg shadow-purple-500/40 flex-shrink-0" />
          </div>

          <p className="text-slate-400 leading-relaxed">{skill.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <PageTransition>
      <section className="min-h-screen pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p className="text-sm font-semibold text-purple-400 tracking-wider uppercase mb-3">
              What I Know
            </p>

            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Skills
            </h1>

            <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full mx-auto" />
          </motion.div>

          {/* Technical Skills */}
          <div className="relative mb-16">
            <h2 className="text-2xl font-bold text-white mb-8 sm:pl-16">
              Technical Skills
            </h2>

            {/* Timeline line */}
            <div className="absolute left-6 top-16 bottom-0 w-px bg-gradient-to-b from-purple-500 to-indigo-500 hidden sm:block" />

            <div className="space-y-8">
              {technicalSkills.map((skill, i) => (
                <SkillTimelineCard key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="relative">
            <h2 className="text-2xl font-bold text-white mb-8 sm:pl-16">
              Soft Skills
            </h2>

            {/* Timeline line */}
            <div className="absolute left-6 top-16 bottom-0 w-px bg-gradient-to-b from-purple-500 to-indigo-500 hidden sm:block" />

            <div className="space-y-8">
              {softSkills.map((skill, i) => (
                <SkillTimelineCard
                  key={skill.name}
                  skill={skill}
                  index={i + technicalSkills.length}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
