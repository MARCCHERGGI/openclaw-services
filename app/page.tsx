const services = [
  {
    title: "AI Chatbots & Assistants",
    desc: "Custom AI chatbots for customer support, lead qualification, booking, and sales. Integrated with your existing tools.",
    price: "From $2,000",
    time: "1-2 weeks",
  },
  {
    title: "Workflow Automation",
    desc: "End-to-end automation pipelines. Data processing, report generation, email workflows, CRM updates — all running autonomously.",
    price: "From $3,000",
    time: "1-2 weeks",
  },
  {
    title: "AI Agent Systems",
    desc: "Multi-agent systems that monitor, decide, and act. Market research agents, content engines, data analysts that work 24/7.",
    price: "From $5,000",
    time: "2-4 weeks",
  },
  {
    title: "MCP Server Development",
    desc: "Custom MCP servers that connect your data to AI assistants. Give Claude access to your database, CRM, or internal tools.",
    price: "From $1,500",
    time: "3-7 days",
  },
];

const results = [
  { metric: "18+", label: "AI systems built and deployed" },
  { metric: "24/7", label: "Autonomous operation" },
  { metric: "Days", label: "Not months to deliver" },
  { metric: "$0", label: "Ongoing cost for simple automations" },
];

const process_steps = [
  { step: "1", title: "Discovery Call", desc: "30-min call to understand your workflow, pain points, and goals. Free, no commitment." },
  { step: "2", title: "Proposal", desc: "Within 48 hours you get a detailed scope, timeline, and fixed price. No surprises." },
  { step: "3", title: "Build & Ship", desc: "We build it, you test it, we iterate. Most projects ship in 1-2 weeks." },
  { step: "4", title: "Support", desc: "30 days of free support included. Optional monthly retainer for ongoing maintenance." },
];

const s = {
  hero: { textAlign: "center" as const, padding: "80px 24px 60px", maxWidth: 800, margin: "0 auto" },
  badge: { display: "inline-block", background: "#1a1a0e", border: "1px solid #333", borderRadius: 20, padding: "6px 16px", fontSize: 13, color: "#f59e0b", marginBottom: 24 },
  h1: { fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, lineHeight: 1.1, margin: "0 0 20px", color: "#fff" },
  gradient: { background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" } as React.CSSProperties,
  sub: { fontSize: 18, color: "#999", lineHeight: 1.6, maxWidth: 600, margin: "0 auto 40px" },
  cta: { display: "inline-block", background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)", color: "#000", padding: "14px 32px", borderRadius: 8, fontSize: 16, fontWeight: 700, textDecoration: "none" },
  ctaSec: { display: "inline-block", background: "transparent", color: "#f59e0b", padding: "14px 32px", borderRadius: 8, fontSize: 16, fontWeight: 600, textDecoration: "none", border: "1px solid #333", marginLeft: 12 },
  section: { maxWidth: 900, margin: "0 auto", padding: "60px 24px" },
  h2: { fontSize: 28, fontWeight: 700, color: "#fff", marginBottom: 8, textAlign: "center" as const },
  sectionSub: { fontSize: 16, color: "#888", textAlign: "center" as const, marginBottom: 40 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 },
  card: { background: "#111", border: "1px solid #222", borderRadius: 12, padding: 24 },
  cardTitle: { fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 8 },
  cardDesc: { fontSize: 14, color: "#aaa", lineHeight: 1.6, marginBottom: 16 },
  cardMeta: { display: "flex", justifyContent: "space-between", fontSize: 13 },
  cardPrice: { color: "#f59e0b", fontWeight: 600 },
  cardTime: { color: "#666" },
  results: { display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap" as const, marginBottom: 40 },
  resultItem: { textAlign: "center" as const },
  resultNum: { fontSize: 36, fontWeight: 800, color: "#fff" },
  resultLabel: { fontSize: 13, color: "#666", marginTop: 4 },
  step: { display: "flex", gap: 20, marginBottom: 24, alignItems: "flex-start" as const },
  stepNum: { width: 40, height: 40, borderRadius: "50%", background: "#f59e0b", color: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18, flexShrink: 0 },
  stepContent: { flex: 1 },
  stepTitle: { fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 4 },
  stepDesc: { fontSize: 14, color: "#999", lineHeight: 1.5 },
  ctaSection: { textAlign: "center" as const, padding: "60px 24px 80px", maxWidth: 700, margin: "0 auto" },
  footer: { textAlign: "center" as const, padding: "40px 24px", borderTop: "1px solid #1a1a1a", color: "#555", fontSize: 14 },
};

export default function Home() {
  return (
    <main>
      <section style={s.hero}>
        <span style={s.badge}>AI Automation Agency</span>
        <h1 style={s.h1}>
          We build AI systems that{" "}
          <span style={s.gradient}>make you money</span>
        </h1>
        <p style={s.sub}>
          Custom AI agents, chatbots, and automation pipelines for your business.
          Built by engineers who run autonomous systems 24/7. Results in days, not months.
        </p>
        <div>
          <a href="mailto:aurahmview@dollicons.com?subject=AI%20Automation%20Inquiry" style={s.cta}>
            Book a Free Call
          </a>
          <a href="#services" style={s.ctaSec}>See Services</a>
        </div>
      </section>

      <section style={s.section}>
        <div style={s.results}>
          {results.map((r) => (
            <div key={r.label} style={s.resultItem}>
              <div style={s.resultNum}>{r.metric}</div>
              <div style={s.resultLabel}>{r.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="services" style={s.section}>
        <h2 style={s.h2}>What we build</h2>
        <p style={s.sectionSub}>Fixed pricing. No hourly billing. You know exactly what you pay.</p>
        <div style={s.grid}>
          {services.map((svc) => (
            <div key={svc.title} style={s.card}>
              <div style={s.cardTitle}>{svc.title}</div>
              <div style={s.cardDesc}>{svc.desc}</div>
              <div style={s.cardMeta}>
                <span style={s.cardPrice}>{svc.price}</span>
                <span style={s.cardTime}>{svc.time}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={s.section}>
        <h2 style={s.h2}>How it works</h2>
        <p style={s.sectionSub}>From idea to deployed system in under 2 weeks</p>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          {process_steps.map((p) => (
            <div key={p.step} style={s.step}>
              <div style={s.stepNum}>{p.step}</div>
              <div style={s.stepContent}>
                <div style={s.stepTitle}>{p.title}</div>
                <div style={s.stepDesc}>{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={s.section}>
        <h2 style={s.h2}>Why us</h2>
        <p style={s.sectionSub}>We don&apos;t just consult. We build and ship.</p>
        <div style={s.grid}>
          <div style={s.card}>
            <div style={s.cardTitle}>We run what we build</div>
            <div style={s.cardDesc}>
              Our own business runs on 18+ autonomous AI agents — content engines, trading systems,
              market scanners, revenue pipelines. We eat our own cooking.
            </div>
          </div>
          <div style={s.card}>
            <div style={s.cardTitle}>Speed over perfection</div>
            <div style={s.cardDesc}>
              Ship a working system in days, then iterate. No 3-month discovery phases.
              No PowerPoint decks. You get code that runs.
            </div>
          </div>
          <div style={s.card}>
            <div style={s.cardTitle}>Fixed price, no surprises</div>
            <div style={s.cardDesc}>
              Every project has a clear scope and fixed price before we write a line of code.
              If scope grows, we renegotiate transparently.
            </div>
          </div>
        </div>
      </section>

      <section style={s.ctaSection}>
        <h2 style={s.h2}>Ready to automate?</h2>
        <p style={{ ...s.sectionSub, marginBottom: 32 }}>
          Tell us what you need. We&apos;ll tell you if we can build it, how long it takes,
          and exactly what it costs. No commitment.
        </p>
        <a href="mailto:aurahmview@dollicons.com?subject=AI%20Automation%20Inquiry" style={s.cta}>
          Get a Free Quote
        </a>
      </section>

      <footer style={s.footer}>
        Built by <a href="https://github.com/MARCCHERGGI" style={{ color: "#f59e0b", textDecoration: "none" }}>OpenClaw</a>
        {" "}&middot; NYC
      </footer>
    </main>
  );
}
