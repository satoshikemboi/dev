import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const terminalLines = [
  {
    prompt: "~",
    command: "python --version",
    output: "Python 3.12.4",
    delay: 0.9,
  },
  {
    prompt: "~",
    command: "django-admin startproject portfolio .",
    output: "✓ Project scaffolded successfully",
    delay: 1.4,
  },
  {
    prompt: "~",
    command: "npm run build",
    output: "✓ Build complete in 843ms",
    delay: 1.9,
  },
  {
    prompt: "~",
    command: "curl -X POST /api/mpesa/stkpush",
    output: '{ "ResponseCode": "0", "status": "Success" }',
    delay: 2.4,
    highlight: true,
  },
  {
    prompt: "~",
    command: "./health-check --all-systems",
    output: "● ALL SYSTEMS ONLINE",
    delay: 2.9,
    online: true,
  },
];

function TerminalLine({ line }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: line.delay, duration: 0.35 }}
      className="flex flex-col gap-0.5"
    >
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-indigo-400 font-mono text-xs select-none">
          websitedeveloper.ke {line.prompt}
        </span>
        <span className="text-slate-200 font-mono text-xs">{line.command}</span>
      </div>
      <p
        className={`font-mono text-xs pl-2 border-l-2 border-slate-800 ml-1 ${
          line.online
            ? "text-emerald-400 font-bold"
            : line.highlight
            ? "text-cyan-400"
            : "text-slate-500"
        }`}
      >
        {line.output}
      </p>
    </motion.div>
  );
}

export default function Hero() {
  const scrollToContact = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  const scrollToServices = () =>
    document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.07) 1px, transparent 1px)`,
          backgroundSize: "52px 52px",
        }}
      />

      {/* Soft glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center py-20">
        {/* ─── Left: Copy ─── */}
        <div>
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-xs text-emerald-400 font-semibold tracking-wider uppercase">
              System Status: Online
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white"
          >
            Full-Stack{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-300 to-cyan-400">
              Systems
            </span>
            {" "}&amp;{" "}
            <br className="hidden lg:block" />
            Integrations
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-6 text-slate-400 text-lg leading-relaxed max-w-md"
          >
            High-performance web applications, seamless API integrations, and
            production-grade Django backends — built for{" "}
            <span className="text-indigo-300 font-medium">
              Kenyan businesses
            </span>{" "}
            that demand reliability.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button
              onClick={scrollToContact}
              className="group flex items-center gap-2 px-6 py-3 bg-indigo-500 hover:bg-indigo-400 text-white font-mono font-semibold rounded-lg transition-all duration-200 shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-px"
            >
              Start a Project
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </button>
            <button
              onClick={scrollToServices}
              className="px-6 py-3 border border-slate-700 hover:border-indigo-500/50 text-slate-300 hover:text-white font-mono font-semibold rounded-lg transition-all duration-200 hover:-translate-y-px"
            >
              View Services
            </button>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2"
          >
            {[
              "Daraja Certified",
              "REST & GraphQL APIs",
              "Production Ready",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-1.5 text-slate-500 text-xs font-mono"
              >
                <CheckCircle2 size={12} className="text-indigo-400" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>

        {/* ─── Right: Terminal ─── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25 }}
          className="relative"
        >
          {/* Outer glow */}
          <div className="absolute -inset-2 bg-gradient-to-tr from-indigo-500/15 to-cyan-500/8 rounded-2xl blur-xl -z-10" />

          <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700/60 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-800 bg-slate-950/60">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
              <span className="flex-1 text-center font-mono text-xs text-slate-600 select-none">
                zsh — websitedeveloper.ke
              </span>
            </div>

            {/* Terminal body */}
            <div className="p-6 flex flex-col gap-4">
              {terminalLines.map((line, i) => (
                <TerminalLine key={i} line={line} />
              ))}

              {/* Blinking cursor */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.3 }}
                className="flex items-center gap-2 mt-1"
              >
                <span className="text-indigo-400 font-mono text-xs">
                  websitedeveloper.ke ~
                </span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1.1, repeat: Infinity }}
                  className="inline-block w-1.5 h-3.5 bg-indigo-400 rounded-sm"
                />
              </motion.div>
            </div>
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
            className="absolute -top-4 -right-4 bg-slate-900 border border-indigo-500/40 rounded-xl px-4 py-2.5 shadow-xl"
          >
            <p className="font-mono text-xs text-slate-400">
              Django &amp; Node.js
            </p>
            <p className="font-mono text-sm font-bold text-indigo-300 mt-0.5">
              Backend Expert
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}