"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass relative overflow-hidden rounded-3xl p-10 md:p-16"
        >
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-accent/30 blur-[100px]" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-accent-2/20 blur-[100px]" />
          <div className="relative text-center">
            <h2 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
              Ready to ship insights <span className="gradient-text">10x faster</span>?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-foreground/70">
              Join 10,000+ teams using Lumen. Free forever for hobby projects.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href="#" className="group inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background hover:opacity-90">
                Start free trial
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#" className="rounded-full border border-border bg-muted/40 px-8 py-4 text-sm font-medium hover:bg-muted">
                Book a demo
              </a>
            </div>
            <p className="mt-6 font-mono text-xs text-foreground/40">
              No credit card required · 14-day Pro trial · Cancel anytime
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
