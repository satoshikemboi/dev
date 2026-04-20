import { motion } from "framer-motion";
import { Globe, Puzzle, CreditCard, Search, Wrench, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Full-stack web applications built with React and Django. Architected for scale, optimised for speed, and hardened for production from day one.",
    tags: ["React", "Django", "PostgreSQL"],
    accent: "indigo",
  },
  {
    icon: Puzzle,
    title: "API Integration",
    description:
      "Connect third-party services, build custom REST & GraphQL APIs, and architect microservices that communicate flawlessly across your stack.",
    tags: ["REST", "GraphQL", "Node.js"],
    accent: "violet",
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    description:
      "End-to-end payment solutions tailored for East Africa and beyond. M-Pesa STK Push & C2B via the Daraja API, plus multi-currency card processing with Paystack.",
    tags: ["Daraja / M-Pesa", "Paystack", "Webhooks"],
    accent: "emerald",
    featured: true,
  },
  {
    icon: Search,
    title: "SEO Management",
    description:
      "Technical SEO audits, structured data implementation, Core Web Vitals tuning, and ongoing analytics — make your site visible and lightning-fast.",
    tags: ["Core Web Vitals", "Schema.org", "Analytics"],
    accent: "cyan",
  },
  {
    icon: Wrench,
    title: "Website Maintenance",
    description:
      "Proactive security patches, dependency upgrades, uptime monitoring, and on-demand support — your digital infrastructure stays healthy around the clock.",
    tags: ["Security", "99.9% Uptime", "Updates"],
    accent: "orange",
  },
];

const palette = {
  indigo: {
    iconWrap: "text-indigo-400 bg-indigo-500/10 border border-indigo-500/20",
    ring: "hover:ring-indigo-500/30",
    tag: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20",
    glow: "group-hover:opacity-100 from-indigo-500/8",
  },
  violet: {
    iconWrap: "text-violet-400 bg-violet-500/10 border border-violet-500/20",
    ring: "hover:ring-violet-500/30",
    tag: "bg-violet-500/10 text-violet-300 border border-violet-500/20",
    glow: "group-hover:opacity-100 from-violet-500/8",
  },
  emerald: {
    iconWrap: "text-emerald-400 bg-emerald-500/10 border border-emerald-500/20",
    ring: "hover:ring-emerald-500/40",
    tag: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20",
    glow: "group-hover:opacity-100 from-emerald-500/8",
  },
  cyan: {
    iconWrap: "text-cyan-400 bg-cyan-500/10 border border-cyan-500/20",
    ring: "hover:ring-cyan-500/30",
    tag: "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20",
    glow: "group-hover:opacity-100 from-cyan-500/8",
  },
  orange: {
    iconWrap: "text-orange-400 bg-orange-500/10 border border-orange-500/20",
    ring: "hover:ring-orange-500/30",
    tag: "bg-orange-500/10 text-orange-300 border border-orange-500/20",
    glow: "group-hover:opacity-100 from-orange-500/8",
  },
};

function ServiceCard({ service, index }) {
  const Icon = service.icon;
  const p = palette[service.accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.09 }}
      className={`relative group p-6 rounded-xl bg-slate-900/60 backdrop-blur-sm
        border border-slate-800 ring-1 ring-transparent transition-all duration-300
        hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/30 hover:border-slate-700
        ${p.ring}
        ${service.featured ? "ring-emerald-500/25 border-emerald-800/60" : ""}
      `}
    >
      {/* Featured badge */}
      {service.featured && (
        <div className="absolute -top-3.5 left-5">
          <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-emerald-500 text-white rounded-md shadow-lg shadow-emerald-500/20 tracking-wide">
            Most Requested
          </span>
        </div>
      )}

      {/* Icon */}
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center mb-5 ${p.iconWrap}`}
      >
        <Icon size={18} strokeWidth={1.75} />
      </div>

      {/* Title */}
      <h3 className="text-white font-bold text-lg mb-2.5 flex items-center gap-1.5">
        {service.title}
        <ArrowUpRight
          size={14}
          className="text-slate-600 opacity-0 group-hover:opacity-100 group-hover:text-slate-400 transition-all duration-200 -translate-y-0.5"
        />
      </h3>

      {/* Description */}
      <p className="text-slate-400 text-sm leading-relaxed mb-5">
        {service.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className={`px-2.5 py-1 text-xs font-mono rounded-md ${p.tag}`}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Hover glow */}
      <div
        className={`absolute inset-0 rounded-xl bg-gradient-to-br ${p.glow} to-transparent opacity-0 transition-opacity duration-300 pointer-events-none`}
      />
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-28 relative">
      {/* Section separator lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-indigo-500/30" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs text-indigo-400 tracking-[0.2em] uppercase">
            // What I Build
          </span>
          <h2 className="mt-3 text-4xl font-extrabold text-white tracking-tight">
            Services
          </h2>
          <p className="mt-4 text-slate-400 max-w-lg leading-relaxed">
            End-to-end digital solutions — from system architecture to live
            deployment. No templates, no corners cut.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}