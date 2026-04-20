import { Terminal, Github, Twitter, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { icon: Github, label: "Github", href: "https://github.com" },
  { icon: Twitter, label: "Twitter/X", href: "https://twitter.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Mail, label: "Email", href: "mailto:hello@websitedeveloper.ke" },
];

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-slate-800/60 py-10 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-indigo-500 rounded-md flex items-center justify-center">
              <Terminal size={13} className="text-white" />
            </div>
            <span className="font-mono text-sm font-bold text-slate-400">
              websitedeveloper<span className="text-indigo-400">.ke</span>
            </span>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-1">
            {footerLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="px-3 py-1.5 font-mono text-xs text-slate-500 hover:text-indigo-400 transition-colors rounded"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Copyright Desktop */}
          <p className="font-mono text-xs text-slate-700 hidden md:block">
            © {year} websitedeveloper.ke
          </p>

          {/* Social */}
          <div className="flex items-center gap-2">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-md text-slate-600
                  hover:text-indigo-400 hover:bg-indigo-500/10 transition-all duration-200"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Mobile copyright */}
        <p className="font-mono text-xs text-slate-700 text-center mt-6 md:hidden">
          © {year} websitedeveloper.ke — All rights reserved.
        </p>
      </div>
    </footer>
  );
}