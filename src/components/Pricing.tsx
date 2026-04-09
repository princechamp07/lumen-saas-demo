"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Hobby",
    price: "$0",
    period: "forever",
    description: "For solo devs and side projects.",
    features: ["Up to 10K events/month", "1 project", "30-day retention", "Community support", "Public dashboards"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    description: "For growing product teams.",
    features: ["Up to 1M events/month", "Unlimited projects", "1-year retention", "Priority support", "Slack integration", "Custom dashboards", "API access"],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For companies that need more.",
    features: ["Unlimited events", "Unlimited retention", "SSO + SAML", "Dedicated support", "SLA guarantee", "On-prem available", "Custom contracts"],
    cta: "Talk to sales",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="font-mono text-xs uppercase tracking-widest text-accent">Pricing</div>
          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Simple, <span className="gradient-text">honest pricing</span>.
          </h2>
          <p className="mt-6 text-lg text-foreground/70">
            Start free. Upgrade when you&apos;re ready. No credit card required.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass relative rounded-2xl p-8 ${
                tier.featured ? "border-accent/60 shadow-xl shadow-accent/10" : ""
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">
                  Most popular
                </div>
              )}
              <h3 className="text-lg font-semibold">{tier.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-bold">{tier.price}</span>
                <span className="text-foreground/50">{tier.period}</span>
              </div>
              <p className="mt-2 text-sm text-foreground/60">{tier.description}</p>
              <a
                href="#"
                className={`mt-6 block w-full rounded-full py-3 text-center text-sm font-medium transition-all ${
                  tier.featured
                    ? "bg-accent text-white hover:bg-accent/90"
                    : "border border-border bg-muted/40 hover:bg-muted"
                }`}
              >
                {tier.cta}
              </a>
              <ul className="mt-8 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-foreground/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
