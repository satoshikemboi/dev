import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import TechStack from "./components/TechStack";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white antialiased">
      {/*
       * Global dot-grid pattern sits behind everything.
       * The radial gradient at centre creates a soft vignette so the
       * pattern fades toward the edges and doesn't compete with content.
       */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(99,102,241,0.07) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 10%, transparent 60%, rgba(2,6,23,0.85) 100%)",
        }}
      />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <TechStack />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}