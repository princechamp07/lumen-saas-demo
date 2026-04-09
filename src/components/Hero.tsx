"use client";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20">
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div className="container-x relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex max-w-fit items-center gap-2 rounded-full border border-border bg-muted/60 px-4 py-1.5 text-xs backdrop-blur"
        >
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span>Backed by Y Combinator</span>
          <span className="text-foreground/40">·</span>
          <span>Series A · $14M raised</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-8 max-w-4xl text-center text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl"
        >
          Analytics that ship
          <br />
          <span className="gradient-text">faster than your team.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-8 max-w-2xl text-center text-lg text-foreground/70 md:text-xl"
        >
          Track every event, query in seconds, ship insights in real-time. The
          modern analytics platform built for product teams who move fast.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background hover:opacity-90"
          >
            Start free trial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#"
            className="rounded-full border border-border bg-muted/40 px-7 py-3.5 text-sm font-medium hover:bg-muted"
          >
            Book a demo
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-20 max-w-5xl"
        >
          <DashboardMock />
        </motion.div>
      </div>
    </section>
  );
}

function DashboardMock() {
  return (
    <div className="glass overflow-hidden rounded-2xl shadow-2xl shadow-accent/10">
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-500/70" />
          <div className="h-3 w-3 rounded-full bg-amber-500/70" />
          <div className="h-3 w-3 rounded-full bg-emerald-500/70" />
        </div>
        <div className="ml-4 font-mono text-xs text-foreground/40">
          app.lumen.io / dashboard
        </div>
      </div>
      <div className="grid gap-4 p-6 md:grid-cols-3">
        <MetricCard label="Active Users" value="48,392" delta="+12.4%" />
        <MetricCard label="Revenue" value="$92.4K" delta="+8.1%" />
        <MetricCard label="Conversion" value="3.42%" delta="+0.8%" />
      </div>
      <div className="px-6 pb-6">
        <div className="glass rounded-xl p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm font-medium">User Growth</div>
            <div className="font-mono text-xs text-foreground/40">Last 30 days</div>
          </div>
          <FakeChart />
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div className="glass rounded-xl p-5">
      <div className="text-xs text-foreground/50">{label}</div>
      <div className="mt-2 text-2xl font-bold">{value}</div>
      <div className="mt-1 font-mono text-xs text-emerald-400">{delta}</div>
    </div>
  );
}

function FakeChart() {
  const points = [20, 35, 28, 45, 38, 55, 48, 62, 58, 70, 65, 82, 78, 90];
  const max = Math.max(...points);
  return (
    <div className="flex h-32 items-end gap-1.5">
      {points.map((p, i) => (
        <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-indigo-500/40 to-purple-500/80" style={{ height: `${(p / max) * 100}%` }} />
      ))}
    </div>
  );
}
