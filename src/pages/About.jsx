import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";
import aboutImg from "../assets/image.png";

export default function About() {
  return (
    <PageTransition>
      <section className="pt-28 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p className="text-sm font-semibold text-purple-400 tracking-wider uppercase mb-3">
              Get to know me
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              About Me
            </h1>
            <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full mx-auto" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="w-full aspect-square rounded-3xl overflow-hidden shadow-inner">
                <img
                  src={aboutImg}
                  alt="About Me"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-white mb-6">
                Hello! I&apos;m a student passionate about web development.
              </h2>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p>
                  I&apos;m a passionate student studying web development. I enjoy
                  turning ideas into real, functional websites and applications.
                  I&apos;m always eager to learn new technologies and improve my
                  skills.
                </p>
                <p>
                  When I&apos;m not coding, you can find me exploring new tech,
                  working on personal projects, or learning about design and
                  user experience.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-sm text-slate-400 mb-1">Location</p>
                  <p className="text-sm font-semibold text-slate-200">Phnom Penh, Cambodia</p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-sm text-slate-400 mb-1">Focus</p>
                  <p className="text-sm font-semibold text-slate-200">Frontend Development</p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-sm text-slate-400 mb-1">Interests</p>
                  <p className="text-sm font-semibold text-slate-200">Web Dev & UI/UX</p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-sm text-slate-400 mb-1">Goal</p>
                  <p className="text-sm font-semibold text-slate-200">Become a Full-Stack Dev</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>
    </PageTransition>
  );
}
