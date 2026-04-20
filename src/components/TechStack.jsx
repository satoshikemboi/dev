import { motion } from "framer-motion";

const stack = [
  { name: "React", symbol: "⚛", color: "text-cyan-400" },
  { name: "Tailwind CSS", symbol: "◈", color: "text-sky-400" },
  { name: "Python", symbol: "⬡", color: "text-yellow-400" },
  { name: "Django", symbol: "◆", color: "text-emerald-400" },
  { name: "PostgreSQL", symbol: "◉", color: "text-blue-400" },
  { name: "Node.js", symbol: "⬢", color: "text-lime-400" },
  { name: "Daraja API", symbol: "⬟", color: "text-green-400" },
  { name: "Paystack", symbol: "◎", color: "text-indigo-400" },
  { name: "REST APIs", symbol: "⇄", color: "text-violet-400" },
  { name: "Docker", symbol: "⬡", color: "text-sky-300" },
  { name: "Git", symbol: "⌥", color: "text-orange-400" },
  { name: "GraphQL", symbol: "◈", color: "text-pink-400" },
];

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "99.9%", label: "Uptime Achieved" },
  { value: "< 1s", label: "Avg Load Time" },
  { value: "5★", label: "Client Rating" },
];

export default function TechStack() {
  const doubled = [...stack, ...stack];

  return (
    <section
      id="stack"
      className="py-24 overflow-hidden relative border-y border-slate-800/50"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/0 via-indigo-950/5 to-slate-950/0 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 mb-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs text-indigo-400 tracking-[0.2em] uppercase">
            // Tech Stack
          </span>
          <h2 className="mt-3 text-4xl font-extrabold text-white tracking-tight">
            Built With Modern Tools
          </h2>
          <p className="mt-3 text-slate-400 max-w-md mx-auto">
            Production-tested technologies I reach for on every project.
          </p>
        </motion.div>
      </div>

      {/* ─── Marquee ─── */}
      <div className="relative">
        {/* Edge fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden">
          <motion.div
            className="flex gap-4"
            style={{ width: "max-content" }}
            animate={{ x: ["0px", "-50%"] }}
            transition={{
              duration: 26,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {doubled.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-5 py-3 rounded-xl
                  bg-slate-900/70 border border-slate-800
                  hover:border-slate-700 hover:bg-slate-900
                  transition-colors duration-200 shrink-0 cursor-default select-none"
              >
                <span className={`font-mono text-lg leading-none ${item.color}`}>
                  {item.symbol}
                </span>
                <span className="font-mono text-sm font-semibold text-slate-300 whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ─── Stats Row ─── */}
      <div className="max-w-6xl mx-auto px-6 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center p-6 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 font-mono">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs text-slate-500 font-mono tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}