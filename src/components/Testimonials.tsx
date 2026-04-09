"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Lumen replaced 3 different tools we were using. Cheaper, faster, and our PMs actually use it. Game changer.",
    author: "Sarah Chen",
    role: "VP Product, Stripe",
  },
  {
    quote: "We migrated 50M events in 4 hours. The query performance is genuinely impressive — sub-second on every dashboard.",
    author: "Marcus Rivera",
    role: "Eng Lead, Linear",
  },
  {
    quote: "Finally an analytics tool that doesn't require a data team to operate. Our designers ship dashboards now.",
    author: "Emma Thompson",
    role: "Head of Design, Notion",
  },
  {
    quote: "The real-time alerts caught a checkout bug 4 minutes after deploy. Saved us thousands in lost revenue.",
    author: "David Park",
    role: "CTO, Vercel",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="font-mono text-xs uppercase tracking-widest text-accent">Loved by teams</div>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Don&apos;t take our <span className="gradient-text">word for it</span>.
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-8"
            >
              <p className="text-lg leading-relaxed text-foreground/80">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 font-mono text-sm font-bold text-white">
                  {t.author.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-medium">{t.author}</div>
                  <div className="text-xs text-foreground/50">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
