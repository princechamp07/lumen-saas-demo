import { Sparkles } from "lucide-react";

const cols = [
  { title: "Product", links: ["Features", "Pricing", "Docs", "Changelog", "Roadmap"] },
  { title: "Company", links: ["About", "Blog", "Careers", "Press", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "GDPR", "Cookies"] },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border py-16">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <a href="#" className="flex items-center gap-2 font-semibold">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              Lumen
            </a>
            <p className="mt-4 text-sm text-foreground/60">
              Modern analytics for product teams who move fast.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/40">
                {col.title}
              </div>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-foreground/70 hover:text-foreground">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center font-mono text-xs text-foreground/40">
          © {new Date().getFullYear()} Lumen Analytics, Inc. — Designed & built by Vishal Sharma
        </div>
      </div>
    </footer>
  );
}
