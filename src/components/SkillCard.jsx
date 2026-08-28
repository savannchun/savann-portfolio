export default function SkillCard({ skill }) {
  return (
    <div className="group relative overflow-hidden bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-7 border border-white/10 hover:border-purple-400/40 hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-300">
      {/* Subtle glow */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
              {skill.name}
            </h3>

            <p className="text-slate-400 leading-relaxed">
              {skill.description}
            </p>
          </div>

          {/* Accent */}
          <div className="w-3 h-3 mt-2 rounded-full bg-gradient-to-r from-purple-400 to-indigo-400 shadow-lg shadow-purple-500/40 flex-shrink-0" />
        </div>
      </div>
    </div>
  );
}
