import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, User, Briefcase, MessageSquare, CheckCircle } from "lucide-react";

const inputBase =
  "w-full bg-slate-800/60 border border-slate-700/80 rounded-lg text-sm text-white " +
  "placeholder:text-slate-600 font-mono transition-all duration-200 " +
  "focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/60 " +
  "hover:border-slate-600";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Replace with your actual form handler (Formspree, EmailJS, etc.)
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-indigo-600/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-2xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="font-mono text-xs text-indigo-400 tracking-[0.2em] uppercase">
            // Let's Build Together
          </span>
          <h2 className="mt-3 text-4xl font-extrabold text-white tracking-tight">
            Start a Conversation
          </h2>
          <p className="mt-4 text-slate-400 max-w-sm mx-auto leading-relaxed">
            Have a project in mind? Drop me a message — I respond within 24 hours.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 shadow-2xl shadow-black/30"
        >
          {sent ? (
            /* ─ Success State ─ */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-5">
                <CheckCircle size={28} className="text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-mono">
                Message received!
              </h3>
              <p className="text-slate-400 text-sm">
                I'll review your project and get back to you within 24 hours.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-6 text-xs font-mono text-slate-500 hover:text-indigo-400 transition-colors underline underline-offset-4"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            /* ─ Form ─ */
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-2 uppercase tracking-widest">
                  Full Name
                </label>
                <div className="relative">
                  <User
                    size={14}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
                  />
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Jane Kamau"
                    className={`${inputBase} pl-10 pr-4 py-3`}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-2 uppercase tracking-widest">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={14}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
                  />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="jane@company.co.ke"
                    className={`${inputBase} pl-10 pr-4 py-3`}
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-2 uppercase tracking-widest">
                  Service Needed
                </label>
                <div className="relative">
                  <Briefcase
                    size={14}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none z-10"
                  />
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    className={`${inputBase} pl-10 pr-4 py-3 appearance-none cursor-pointer`}
                  >
                    <option value="" className="bg-slate-900 text-slate-500">
                      Select a service…
                    </option>
                    <option value="web" className="bg-slate-900">
                      Website Development
                    </option>
                    <option value="api" className="bg-slate-900">
                      API Integration
                    </option>
                    <option value="payment" className="bg-slate-900">
                      Payment Integration (Daraja / Paystack)
                    </option>
                    <option value="seo" className="bg-slate-900">
                      SEO Management
                    </option>
                    <option value="maintenance" className="bg-slate-900">
                      Website Maintenance
                    </option>
                  </select>
                  {/* Custom chevron */}
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 4l4 4 4-4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-2 uppercase tracking-widest">
                  Project Details
                </label>
                <div className="relative">
                  <MessageSquare
                    size={14}
                    className="absolute left-3.5 top-3.5 text-slate-500 pointer-events-none"
                  />
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Describe your project, timeline, and any technical requirements…"
                    className={`${inputBase} pl-10 pr-4 py-3 resize-none`}
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5
                  bg-indigo-500 hover:bg-indigo-400 disabled:bg-indigo-500/60
                  text-white font-mono font-bold rounded-lg
                  transition-all duration-200 shadow-xl shadow-indigo-500/20
                  hover:shadow-indigo-500/35 hover:-translate-y-px
                  disabled:cursor-not-allowed disabled:translate-y-0 group"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin h-4 w-4 text-white/70"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>
                    Sending…
                  </>
                ) : (
                  <>
                    Send Message
                    <Send
                      size={15}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                    />
                  </>
                )}
              </button>

              <p className="text-center text-xs font-mono text-slate-600">
                Or email directly:{" "}
                <a
                  href="mailto:hello@websitedeveloper.ke"
                  className="text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  hello@websitedeveloper.ke
                </a>
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}