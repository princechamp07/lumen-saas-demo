"use client";
import { motion } from "framer-motion";

const logos = ["VERCEL", "LINEAR", "STRIPE", "NOTION", "FIGMA", "RAYCAST", "FRAMER"];

export function LogoCloud() {
  return (
    <section className="py-20">
      <div className="container-x">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center font-mono text-xs uppercase tracking-widest text-foreground/40"
        >
          Trusted by 10,000+ teams worldwide
        </motion.p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60">
          {logos.map((logo) => (
            <div key={logo} className="font-mono text-lg font-bold tracking-tight text-foreground/70">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
