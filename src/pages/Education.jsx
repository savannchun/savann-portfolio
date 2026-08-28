import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";

const education = [
  {
    status: "Current",
    school: "University Student",
    degree: "Year 2 Student",
    period: "Present",
    details:
      "Pursuing a degree in Information Technology, focusing deeply on front-end development and core programming fundamentals.",
  },
  {
    school: "Preah Suramarit Buddhist High School",
    degree: "Graduated in 2024",
    period: "2024",
    details:
      "Completed upper secondary education and developed strong academic and communication skills.",
  },
  {
    school: "Secondary School Graduate",
    degree: "Completed",
    period: "Completed",
    details:
      "Successfully completed secondary education with a solid foundation in mathematics and sciences.",
  },
];

export default function Education() {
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
              My Journey
            </p>

            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Education
            </h1>

            <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full mx-auto" />
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-indigo-500 to-purple-500 hidden sm:block" />

            <div className="space-y-8">
              {education.map((item, i) => (
                <motion.div
                  key={item.school}
                  initial={{ opacity: 0, x: -25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + i * 0.15,
                  }}
                  className="relative sm:pl-16"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[15px] top-7 w-7 h-7 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full border-4 border-[#0f0c29] shadow-lg shadow-purple-500/30 hidden sm:block" />

                  {/* Education Card */}
                  <div className="group relative overflow-hidden bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-7 border border-white/10 hover:border-purple-400/40 hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-300">
                    {/* Subtle glow */}
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative">
                      {/* Top row */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                        <div>
                          {item.status && (
                            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-purple-400 mb-2">
                              {item.status}
                            </span>
                          )}

                          <h3 className="text-xl font-bold text-white">
                            {item.school}
                          </h3>
                        </div>

                        <span className="text-sm font-semibold text-purple-400 whitespace-nowrap">
                          {item.period}
                        </span>
                      </div>

                      {/* Degree */}
                      <p className="text-slate-300 font-medium mb-3">
                        {item.degree}
                      </p>

                      {/* Description */}
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {item.details}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
