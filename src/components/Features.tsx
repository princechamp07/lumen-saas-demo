"use client";
import { motion } from "framer-motion";
import { Zap, BarChart3, Lock, GitBranch, Globe, Bell } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Real-time everything",
    description: "Events stream in milliseconds. Dashboards update live. No delays, no batch jobs, no waiting.",
  },
  {
    icon: BarChart3,
    title: "No SQL required",
    description: "Build complex queries with our visual query builder. Power users can drop into raw SQL anytime.",
  },
  {
    icon: Lock,
    title: "SOC 2 compliant",
    description: "Enterprise-grade security from day one. End-to-end encryption, SSO, audit logs, GDPR ready.",
  },
  {
    icon: GitBranch,
    title: "Version-controlled",
    description: "Every dashboard, every metric, every change tracked in Git. Rollback anything, instantly.",
  },
  {
    icon: Globe,
    title: "Edge-deployed",
    description: "Queries run from the closest region to your users. Sub-100ms response globally.",
  },
  {
    icon: Bell,
    title: "Smart alerts",
    description: "Get notified the moment something breaks. Anomaly detection that actually works.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="font-mono text-xs uppercase tracking-widest text-accent">Features</div>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Everything you need.
            <br />
            <span className="gradient-text">Nothing you don&apos;t.</span>
          </h2>
          <p className="mt-6 text-lg text-foreground/70">
            Built by ex-engineers from Vercel and Linear who got tired of bloated analytics tools.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass group relative overflow-hidden rounded-2xl p-7 transition-all hover:border-accent/50"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/5 blur-2xl transition-all group-hover:bg-accent/20" />
              <div className="relative">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-foreground/60">{f.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
