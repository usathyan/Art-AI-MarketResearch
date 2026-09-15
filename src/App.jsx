import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid, Legend } from "recharts";
import {
  META, TECHNICAL_METHODS, MEDIUM_TAXONOMY, ARTISTS, GALLERIES, MUSEUMS, FAIRS_AND_PRIZES, CURATORS,
  AUCTION_DATA, CHRISTIES_AI_SALE, TOOL_PREFERENCE, GENERATION_VOLUME, NFT_ART_VOLUME, NFT_TOTAL, AI_ADOPTION,
  PRICING_TIERS, SENTIMENT, MARKET_MACRO, LEGAL_TIMELINE, LEGAL_STATE, MODEL_RELEASES, METHODS_2026, HARDWARE,
  TIMELINE, MEDIUMS, ONTOLOGY, SUCCESS_FACTORS, SOURCES,
} from "./data.js";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "artists", label: "Artists" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "market", label: "Market" },
  { id: "tools", label: "Tools" },
  { id: "legal", label: "Legal & Policy" },
  { id: "ontology", label: "Ontology" },
  { id: "sources", label: "Sources" },
];

const MONO = "'JetBrains Mono', monospace";
const SERIF = "'Playfair Display', serif";
const GOLD = "#E8A838";

const CAT_COLORS = {
  Market: "#E8A838", Institution: "#7C9EB2", Legal: "#C08080", Tools: "#7AA87A",
  Authorship: "#C08080", Training: "#B87D4B", Litigation: "#C08080", "US Policy": "#9A8AC0", EU: "#7C9EB2", UK: "#7C9EB2", Register: "#C08080", Tooling: "#7AA87A",
};

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{ background: accent ? "rgba(124,158,178,0.06)" : "rgba(232,168,56,0.06)", border: `1px solid ${accent ? "rgba(124,158,178,0.18)" : "rgba(232,168,56,0.15)"}`, borderRadius: 8, padding: "18px 20px", flex: "1 1 160px", minWidth: 160 }}>
      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: "#7A7A6A", marginBottom: 6, fontFamily: MONO }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: accent ? "#7C9EB2" : GOLD, fontFamily: SERIF, lineHeight: 1.1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "#8A8A7A", marginTop: 4, lineHeight: 1.4 }}>{sub}</div>}
    </div>
  );
}

function TierBadge({ tier }) {
  const cfg = { 1: { bg: "rgba(232,168,56,0.15)", fg: GOLD, label: "Tier 1" }, 2: { bg: "rgba(124,158,178,0.15)", fg: "#7C9EB2", label: "Tier 2" } };
  const c = cfg[tier] || cfg[2];
  return <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 12, background: c.bg, color: c.fg, fontSize: 11, fontWeight: 600, fontFamily: MONO, letterSpacing: 0.5 }}>{c.label}</span>;
}

function CommitBadge({ level }) {
  const colors = { High: GOLD, Medium: "#7C9EB2", Emerging: "#8A8A7A" };
  return <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 12, background: `${colors[level]}22`, color: colors[level], fontSize: 11, fontWeight: 600, fontFamily: MONO }}>{level}</span>;
}

function CatBadge({ cat }) {
  const c = CAT_COLORS[cat] || "#8A8A7A";
  return <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 4, background: `${c}22`, color: c, fontSize: 10, fontWeight: 600, fontFamily: MONO, letterSpacing: 0.5, whiteSpace: "nowrap" }}>{cat}</span>;
}

function MediumTag({ text }) {
  return <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 4, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#9A9A8A", fontSize: 11, marginRight: 4, marginBottom: 4 }}>{text}</span>;
}

function TaxonomyBadge({ taxonomy }) {
  const colors = {
    "Generative (GAN-based)": { bg: "rgba(232,168,56,0.12)", fg: "#C0A060" },
    "Data Sculpture": { bg: "rgba(124,158,178,0.12)", fg: "#7C9EB2" },
    "Embodied AI": { bg: "rgba(180,120,180,0.12)", fg: "#B478B4" },
    "Critical AI": { bg: "rgba(200,100,100,0.12)", fg: "#C86464" },
    "Bio-AI": { bg: "rgba(100,180,120,0.12)", fg: "#64B478" },
    "Diffusion-era": { bg: "rgba(180,140,100,0.12)", fg: "#B48C64" },
    "Autonomous / Agentic": { bg: "rgba(120,200,200,0.12)", fg: "#78C8C8" },
    "Language Art": { bg: "rgba(220,200,120,0.12)", fg: "#DCC878" },
  };
  const c = colors[taxonomy] || { bg: "rgba(255,255,255,0.06)", fg: "#8A8A7A" };
  return <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 4, background: c.bg, color: c.fg, fontSize: 10, fontWeight: 500, marginRight: 4, marginBottom: 4 }}>{taxonomy}</span>;
}

function OpenBadge({ open }) {
  if (open === null) return <span style={{ fontSize: 10, fontFamily: MONO, color: "#8A8A7A" }}>unclear</span>;
  return <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 4, background: open ? "rgba(122,168,122,0.15)" : "rgba(255,255,255,0.05)", color: open ? "#7AA87A" : "#7A7A6A", fontSize: 10, fontWeight: 600, fontFamily: MONO }}>{open ? "OPEN" : "closed"}</span>;
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 22, fontFamily: SERIF, fontWeight: 700, color: "#F0EDE4", margin: 0, letterSpacing: -0.5 }}>{children}</h2>
      {sub && <div style={{ fontSize: 13, color: "#6A6A5A", marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function Callout({ children, tone = "gold" }) {
  const t = tone === "blue"
    ? { bg: "rgba(124,158,178,0.06)", border: "rgba(124,158,178,0.12)", fg: "#7C9EB2" }
    : { bg: "rgba(232,168,56,0.04)", border: "rgba(232,168,56,0.1)", fg: "#9A9A8A" };
  return <div style={{ padding: 20, background: t.bg, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 13, color: t.fg, lineHeight: 1.6 }}>{children}</div>;
}

function Table({ columns, rows, renderRow }) {
  return (
    <div style={{ overflowX: "auto", marginBottom: 40 }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: "1px solid rgba(232,168,56,0.15)" }}>
            {columns.map(h => (
              <th key={h} style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A", fontFamily: MONO, fontWeight: 500 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{rows.map(renderRow)}</tbody>
      </table>
    </div>
  );
}

const td = (extra = {}) => ({ padding: "10px 12px", color: "#8A8A7A", verticalAlign: "top", ...extra });

function ArtistCard({ artist, onClick }) {
  return (
    <div onClick={onClick} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 20, cursor: "pointer", transition: "all 0.2s" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(232,168,56,0.3)"; e.currentTarget.style.background = "rgba(232,168,56,0.04)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 600, color: "#F0EDE4", fontFamily: SERIF }}>{artist.name}</div>
          <div style={{ fontSize: 12, color: "#7A7A6A", marginTop: 2 }}>{artist.based}</div>
        </div>
        <TierBadge tier={artist.tier} />
      </div>
      <div style={{ fontSize: 12, color: "#8A8A7A", marginBottom: 8, fontStyle: "italic" }}>{artist.role}</div>
      <div style={{ display: "flex", flexWrap: "wrap", marginBottom: 8 }}>
        {artist.mediumTaxonomy.slice(0, 2).map(t => <TaxonomyBadge key={t} taxonomy={t} />)}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 0, marginBottom: 10 }}>
        {artist.medium.slice(0, 3).map(m => <MediumTag key={m} text={m} />)}
        {artist.medium.length > 3 && <MediumTag text={`+${artist.medium.length - 3}`} />}
      </div>
      {artist.update && <div style={{ fontSize: 11, color: "#7C9EB2", lineHeight: 1.45, marginBottom: 10, borderLeft: "2px solid rgba(124,158,178,0.3)", paddingLeft: 8 }}>{firstSentence(artist.update)}</div>}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 11, color: "#6A6A5A" }}>{artist.museums.length} venue{artist.museums.length !== 1 ? "s" : ""} · {artist.gallery.length} galler{artist.gallery.length !== 1 ? "ies" : "y"}</div>
        {artist.priceLabel && <div style={{ fontSize: 12, fontWeight: 600, color: "#B87D4B", fontFamily: MONO }}>{artist.priceLabel}</div>}
      </div>
    </div>
  );
}

function firstSentence(text) {
  const re = /\. (?=[A-Z'"‘“])/g;
  let m;
  while ((m = re.exec(text)) !== null) { if (m.index >= 40) return text.slice(0, m.index + 1); }
  return text;
}

function Label({ children }) {
  return <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A", marginBottom: 6 }}>{children}</div>;
}

function ArtistDetail({ artist, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#1A1A17", border: "1px solid rgba(232,168,56,0.2)", borderRadius: 12, padding: 32, maxWidth: 680, width: "100%", maxHeight: "85vh", overflow: "auto", position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", color: "#6A6A5A", cursor: "pointer", fontSize: 20 }}>✕</button>
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 6 }}>
          <h3 style={{ fontSize: 24, fontFamily: SERIF, color: "#F0EDE4", margin: 0 }}>{artist.name}</h3>
          <TierBadge tier={artist.tier} />
        </div>
        <div style={{ fontSize: 13, color: "#8A8A7A", fontStyle: "italic", marginBottom: 16 }}>{artist.role}</div>
        {artist.update && (
          <div style={{ marginBottom: 20, padding: 14, background: "rgba(124,158,178,0.06)", border: "1px solid rgba(124,158,178,0.15)", borderRadius: 8 }}>
            <Label>2025–26 Update</Label>
            <div style={{ fontSize: 13, color: "#B0C4D0", lineHeight: 1.55 }}>{artist.update}</div>
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20, fontSize: 13 }}>
          <div><span style={{ color: "#6A6A5A" }}>Based:</span> <span style={{ color: "#B0ADA4" }}>{artist.based}</span></div>
          <div><span style={{ color: "#6A6A5A" }}>Origin:</span> <span style={{ color: "#B0ADA4" }}>{artist.origin}</span></div>
          {artist.birth && <div><span style={{ color: "#6A6A5A" }}>{artist.birth > 2010 ? "Launched:" : "Born:"}</span> <span style={{ color: "#B0ADA4" }}>{artist.birth}</span></div>}
          {artist.website && <div><span style={{ color: "#6A6A5A" }}>Web:</span> <span style={{ color: GOLD }}>{artist.website}</span></div>}
        </div>
        <div style={{ marginBottom: 16 }}>
          <Label>Medium Taxonomy</Label>
          <div style={{ display: "flex", flexWrap: "wrap" }}>{artist.mediumTaxonomy.map(t => <TaxonomyBadge key={t} taxonomy={t} />)}</div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <Label>Technical Methods</Label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {artist.technicalMethods.map(m => (
              <span key={m} style={{ display: "inline-block", padding: "3px 10px", borderRadius: 4, background: "rgba(124,158,178,0.1)", border: "1px solid rgba(124,158,178,0.15)", color: "#7C9EB2", fontSize: 11, fontFamily: MONO }}>{m}</span>
            ))}
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <Label>Mediums</Label>
          <div style={{ display: "flex", flexWrap: "wrap" }}>{artist.medium.map(m => <MediumTag key={m} text={m} />)}</div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <Label>Gallery / Platform Representation</Label>
          {artist.gallery.map(g => <div key={g} style={{ fontSize: 13, color: "#B0ADA4", padding: "2px 0" }}>• {g}</div>)}
        </div>
        <div style={{ marginBottom: 16 }}>
          <Label>Museums & Venues ({artist.museums.length})</Label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {artist.museums.map(m => <span key={m} style={{ display: "inline-block", padding: "3px 10px", borderRadius: 4, background: "rgba(232,168,56,0.08)", border: "1px solid rgba(232,168,56,0.12)", color: "#C0B090", fontSize: 12 }}>{m}</span>)}
          </div>
        </div>
        {artist.awards.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <Label>Awards</Label>
            {artist.awards.map(a => <div key={a} style={{ fontSize: 13, color: GOLD, padding: "2px 0" }}>◆ {a}</div>)}
          </div>
        )}
        {artist.curatorial.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <Label>Curatorial Champions</Label>
            <div style={{ fontSize: 13, color: "#B0ADA4" }}>{artist.curatorial.join(" · ")}</div>
          </div>
        )}
        {artist.topPrice && (
          <div style={{ marginTop: 16, padding: 16, background: "rgba(232,168,56,0.06)", borderRadius: 8, border: "1px solid rgba(232,168,56,0.12)" }}>
            <Label>Top Public Auction Price</Label>
            <div style={{ fontSize: 24, fontWeight: 700, color: GOLD, fontFamily: MONO }}>${artist.topPrice.toLocaleString()}</div>
          </div>
        )}
      </div>
    </div>
  );
}

const selectStyle = (border) => ({ background: "#1A1A17", border: `1px solid ${border}`, borderRadius: 6, color: "#B0ADA4", padding: "6px 12px", fontSize: 12 });

// ─── MAIN APP ───────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [mediumFilter, setMediumFilter] = useState("All");
  const [tierFilter, setTierFilter] = useState("All");
  const [techMethodFilter, setTechMethodFilter] = useState("All");
  const [taxonomyFilter, setTaxonomyFilter] = useState("All");
  const [legalCat, setLegalCat] = useState("All");

  const filteredArtists = useMemo(() => ARTISTS.filter(a => {
    if (mediumFilter !== "All" && !a.medium.includes(mediumFilter)) return false;
    if (tierFilter !== "All" && a.tier !== Number(tierFilter)) return false;
    if (techMethodFilter !== "All" && !a.technicalMethods.includes(techMethodFilter)) return false;
    if (taxonomyFilter !== "All" && !a.mediumTaxonomy.includes(taxonomyFilter)) return false;
    return true;
  }), [mediumFilter, tierFilter, techMethodFilter, taxonomyFilter]);

  const legalCats = ["All", ...new Set(LEGAL_TIMELINE.map(e => e.cat))];
  const legalRows = LEGAL_TIMELINE.filter(e => legalCat === "All" || e.cat === legalCat);
  const anyFilter = tierFilter !== "All" || taxonomyFilter !== "All" || techMethodFilter !== "All" || mediumFilter !== "All";

  const tooltipStyle = { backgroundColor: "#1A1A17", border: "1px solid rgba(232,168,56,0.2)", borderRadius: 6, fontSize: 12, color: "#B0ADA4" };
  const fmtUSD = v => v >= 1000000 ? `$${(v / 1000000).toFixed(2)}M` : v >= 1000 ? `$${(v / 1000).toFixed(0)}K` : `$${v}`;

  return (
    <div style={{ minHeight: "100vh", background: "#111110", color: "#B0ADA4", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(232,168,56,0.12)", padding: "32px 32px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4, flexWrap: "wrap" }}>
            <span style={{ fontSize: 11, fontFamily: MONO, color: GOLD, letterSpacing: 3, textTransform: "uppercase" }}>Directory</span>
            <span style={{ fontSize: 11, color: "#4A4A3A" }}>·</span>
            <span style={{ fontSize: 11, fontFamily: MONO, color: "#5A5A4A", letterSpacing: 1 }}>{META.dataRange}</span>
            <span style={{ fontSize: 11, color: "#4A4A3A" }}>·</span>
            <span style={{ fontSize: 11, fontFamily: MONO, color: "#7AA87A", letterSpacing: 1 }}>Refreshed {META.refreshed}</span>
          </div>
          <h1 style={{ fontSize: 32, fontFamily: SERIF, fontWeight: 900, color: "#F0EDE4", margin: "8px 0 6px", letterSpacing: -1, lineHeight: 1.1 }}>
            Machine Learning in<br />Contemporary Art
          </h1>
          <p style={{ fontSize: 14, color: "#6A6A5A", margin: 0, maxWidth: 640 }}>
            Artists, galleries, museums, curators, market, tools & law — an ontology-driven reference, re-verified September 2026
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "0 32px", position: "sticky", top: 0, background: "#111110", zIndex: 50 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", gap: 0, overflowX: "auto" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              style={{ padding: "14px 18px", background: "none", border: "none", cursor: "pointer", fontSize: 13, fontWeight: activeTab === t.id ? 600 : 400, fontFamily: "'DM Sans', sans-serif", color: activeTab === t.id ? GOLD : "#6A6A5A", borderBottom: activeTab === t.id ? `2px solid ${GOLD}` : "2px solid transparent", transition: "all 0.2s", whiteSpace: "nowrap" }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 32px 64px" }}>

        {/* ═══ OVERVIEW ═══ */}
        {activeTab === "overview" && (
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 32 }}>
              <StatCard label="Top AI price, 2025" value="$1.87M" sub="Anadol 'Messi' charity lot, Christie's Jul 2025" />
              <StatCard label="Christie's AI Sale" value="$729K" sub="82% sold, 37% first-time bidders (Mar 2025) — no repeat sale since" />
              <StatCard label="Dataland LA" value="Open" sub="First museum of AI arts, 20 Jun 2026 — reviews mixed" />
              <StatCard label="GenAI adoption (US 18–64)" value="61.8%" sub="May 2026, up from 44.6% Aug 2024" accent />
              <StatCard label="Galleries: AI art legitimate" value="9%" sub="Artsy 2026 survey; 61% have no AI-using artists" accent />
              <StatCard label="Art-NFT volume" value="−99%" sub="$2.9B (2021) → $23.8M (Q1 2025)" accent />
            </div>

            <Callout>
              <strong style={{ color: "#D0C8B4" }}>The 2025–26 picture in one line:</strong> institutions embraced <em>critical</em> AI art (Steyerl's Golden Nica, Jeu de Paume → Schirn survey, MoMA's Full Disclosure) while the trade stayed skeptical (9% legitimacy), the auction market produced one dedicated sale and then retreated to single-lot charity records, autonomous agents (Botto) entered the fair circuit, and the legal frontier moved from <em>whether</em> AI can author (settled: no) to <em>whether</em> training is fair use (still no ruling on images — Andersen trial Apr 2027).
            </Callout>

            <div style={{ height: 32 }} />
            <SectionTitle sub="Cross-domain chronology, Jan 2025 → Sep 2026">What Changed</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 0, marginBottom: 40, borderLeft: "1px solid rgba(232,168,56,0.15)", marginLeft: 8 }}>
              {TIMELINE.map((e, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "90px 90px 1fr", gap: 12, alignItems: "start", padding: "8px 0 8px 16px", position: "relative" }}>
                  <div style={{ position: "absolute", left: -4, top: 13, width: 7, height: 7, borderRadius: 4, background: CAT_COLORS[e.cat] || GOLD }} />
                  <div style={{ fontSize: 11, fontFamily: MONO, color: "#8A8A7A", paddingTop: 2 }}>{e.date}</div>
                  <div><CatBadge cat={e.cat} /></div>
                  <div style={{ fontSize: 13, color: "#B0ADA4", lineHeight: 1.5 }}>{e.text}</div>
                </div>
              ))}
            </div>

            <SectionTitle sub="Where value concentrates in the AI art field (weights revised Sep 2026)">Success Factor Analysis</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 40 }}>
              {SUCCESS_FACTORS.map(f => (
                <div key={f.factor} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 180, fontSize: 13, fontWeight: 600, color: "#C0B8A0", flexShrink: 0 }}>{f.factor}</div>
                  <div style={{ flex: 1, position: "relative", height: 28, background: "rgba(255,255,255,0.03)", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ width: `${f.weight}%`, height: "100%", background: "linear-gradient(90deg, rgba(232,168,56,0.3), rgba(232,168,56,0.12))", borderRadius: 4, display: "flex", alignItems: "center", paddingLeft: 12, overflow: "hidden" }}>
                      <span style={{ fontSize: 11, color: "#B0A080", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{f.desc}</span>
                    </div>
                  </div>
                  <div style={{ width: 120, fontSize: 11, color: "#6A6A5A", textAlign: "right", flexShrink: 0 }}>{f.artists.split(",")[0]}</div>
                </div>
              ))}
            </div>

            <SectionTitle sub="How art, technology, and commerce interact (Sep 2026)">Ecosystem Map</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                { label: "Creation", items: ["Nano Banana 2, GPT Image 2.5 (closed)", "Midjourney V8.2 Edit Model", "FLUX.2 / klein, Qwen, Hunyuan (open)", "ComfyUI pipelines; LoRA on own work", "Custom models: LNM, EEG robots, fMRI"], icon: "◇" },
                { label: "Validation", items: ["MoMA, Whitney, SFMOMA, Serpentine", "Jeu de Paume → Schirn survey", "Ars Electronica, Lumen, ABS Prize", "Dataland (self-validation?)", "Curators: Antonelli, Paul, Somaini, Obrist"], icon: "◆" },
                { label: "Distribution", items: ["Gazelli, Pace, Marian Goodman, Sadie Coles", "Art Basel Zero 10 (new fair sector)", "Christie's, Sotheby's — single lots", "SuperRare / BottoDAO (on-chain)", "Fellowship, ARTXCODE, Onkaos"], icon: "◈" },
                { label: "Discourse & Law", items: ["Artnet, TAN, Artsy surveys", "CVPR / ECCV / NeurIPS galleries", "USCO, D.C. Cir., N.D. Cal.", "EU AI Office (Aug 2026)", "Right Click Save, Artnome"], icon: "◊" },
              ].map(col => (
                <div key={col.label} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 20 }}>
                  <div style={{ fontSize: 20, marginBottom: 8, color: GOLD }}>{col.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#F0EDE4", fontFamily: SERIF, marginBottom: 12 }}>{col.label}</div>
                  {col.items.map(i => <div key={i} style={{ fontSize: 12, color: "#8A8A7A", padding: "3px 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>{i}</div>)}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ ARTISTS ═══ */}
        {activeTab === "artists" && (
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap", alignItems: "center" }}>
              <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A" }}>Filter:</span>
              <select value={tierFilter} onChange={e => setTierFilter(e.target.value)} style={selectStyle("rgba(255,255,255,0.1)")}>
                <option value="All">All Tiers</option>
                <option value="1">Tier 1 — International</option>
                <option value="2">Tier 2 — Emerging</option>
              </select>
              <select value={taxonomyFilter} onChange={e => setTaxonomyFilter(e.target.value)} style={selectStyle("rgba(232,168,56,0.2)")}>
                <option value="All">All Taxonomy</option>
                {MEDIUM_TAXONOMY.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <select value={techMethodFilter} onChange={e => setTechMethodFilter(e.target.value)} style={selectStyle("rgba(124,158,178,0.2)")}>
                <option value="All">All Tech Methods</option>
                {TECHNICAL_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <select value={mediumFilter} onChange={e => setMediumFilter(e.target.value)} style={selectStyle("rgba(255,255,255,0.1)")}>
                <option value="All">All Mediums</option>
                {MEDIUMS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <span style={{ fontSize: 12, color: "#5A5A4A", marginLeft: 8 }}>{filteredArtists.length} artist{filteredArtists.length !== 1 ? "s" : ""}</span>
              {anyFilter && (
                <button onClick={() => { setTierFilter("All"); setTaxonomyFilter("All"); setTechMethodFilter("All"); setMediumFilter("All"); }}
                  style={{ background: "rgba(232,168,56,0.1)", border: "1px solid rgba(232,168,56,0.2)", borderRadius: 6, color: GOLD, padding: "6px 12px", fontSize: 11, cursor: "pointer" }}>
                  Clear filters
                </button>
              )}
            </div>
            <div style={{ fontSize: 12, color: "#6A6A5A", marginBottom: 16 }}>27 profiles · 12 original (fields corrected) + 15 added Sep 2026 · click a card for the 2025–26 update</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
              {filteredArtists.map(a => <ArtistCard key={a.name} artist={a} onClick={() => setSelectedArtist(a)} />)}
            </div>
            {selectedArtist && <ArtistDetail artist={selectedArtist} onClose={() => setSelectedArtist(null)} />}
          </div>
        )}

        {/* ═══ ECOSYSTEM ═══ */}
        {activeTab === "ecosystem" && (
          <div>
            <SectionTitle sub="Physical and digital spaces representing AI artists (roster verified Sep 2026)">Galleries & Platforms</SectionTitle>
            <Table columns={["Gallery", "Location", "Type", "Specialty", "Key Artists"]} rows={GALLERIES} renderRow={g => (
              <tr key={g.name} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                <td style={td({ fontWeight: 600, color: "#D0C8B4" })}>{g.name}</td>
                <td style={td()}>{g.city}{g.country && g.city !== g.country ? `, ${g.country}` : ""}</td>
                <td style={td()}><span style={{ padding: "2px 8px", borderRadius: 4, background: g.type === "Physical" ? "rgba(232,168,56,0.1)" : "rgba(124,158,178,0.1)", color: g.type === "Physical" ? "#C0A060" : "#7C9EB2", fontSize: 11 }}>{g.type}</span></td>
                <td style={td({ fontSize: 12 })}>{g.specialty}</td>
                <td style={td({ fontSize: 12, color: "#9A9A8A" })}>{g.artists.join(", ")}</td>
              </tr>
            )} />

            <SectionTitle sub="Institutional commitment and 2025–26 programming">Museums</SectionTitle>
            <Table columns={["Museum", "City", "Commitment", "Key Curator", "2025–26 Programs"]} rows={MUSEUMS} renderRow={m => (
              <tr key={m.name} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                <td style={td({ fontWeight: 600, color: "#D0C8B4" })}>{m.name}</td>
                <td style={td()}>{m.city}</td>
                <td style={td()}><CommitBadge level={m.commitment} /></td>
                <td style={td({ fontSize: 12, color: "#9A9A8A" })}>{m.curator}</td>
                <td style={td({ fontSize: 12, color: "#7A7A6A", maxWidth: 420, lineHeight: 1.45 })}>{m.programs}</td>
              </tr>
            )} />

            <SectionTitle sub="Where AI art got shown and judged, 2025–26">Fairs, Biennials & Prizes</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 12, marginBottom: 40 }}>
              {FAIRS_AND_PRIZES.map(f => (
                <div key={f.name} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#F0EDE4", fontFamily: SERIF }}>{f.name}</div>
                    <span style={{ fontSize: 10, fontFamily: MONO, color: "#7C9EB2", whiteSpace: "nowrap" }}>{f.type}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "#8A8A7A", marginTop: 8, lineHeight: 1.5 }}>{f.detail}</div>
                </div>
              ))}
            </div>

            <SectionTitle sub="Key figures shaping AI art discourse (6 added Sep 2026)">Curators & Voices</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 12 }}>
              {CURATORS.map(c => (
                <div key={c.name} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 20 }}>
                  <div style={{ fontSize: 16, fontWeight: 600, color: "#F0EDE4", fontFamily: SERIF }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: GOLD, marginTop: 2 }}>{c.institution}</div>
                  <div style={{ fontSize: 12, color: "#7A7A6A", marginTop: 2, fontStyle: "italic" }}>{c.role} · since {c.since}</div>
                  <div style={{ fontSize: 12, color: "#8A8A7A", marginTop: 10, lineHeight: 1.5 }}>{c.notable}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ MARKET ═══ */}
        {activeTab === "market" && (
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 32 }}>
              {MARKET_MACRO.map(m => <StatCard key={m.label} label={m.label} value={m.value} sub={m.sub} />)}
            </div>

            <SectionTitle sub="AI-specific lots at auction, 2018–2026 (USD incl. fees). Hover for context.">Auction Results</SectionTitle>
            <div style={{ height: 480, marginBottom: 16 }}>
              <ResponsiveContainer>
                <BarChart data={AUCTION_DATA} layout="vertical" margin={{ left: 90, right: 60, top: 10, bottom: 10 }}>
                  <XAxis type="number" scale="log" domain={[10000, 4000000]} tickFormatter={fmtUSD} stroke="#4A4A3A" tick={{ fill: "#6A6A5A", fontSize: 11 }} ticks={[10000, 100000, 1000000]} />
                  <YAxis type="category" dataKey="name" width={90} tick={{ fill: "#8A8A7A", fontSize: 11 }} stroke="transparent" interval={0} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v, n, p) => [`$${v.toLocaleString()} · ${p.payload.house} ${p.payload.year}${p.payload.note ? " — " + p.payload.note : ""}`, "Price"]} />
                  <Bar dataKey="price" radius={[0, 4, 4, 0]} isAnimationActive={false}>
                    {AUCTION_DATA.map((entry, i) => <Cell key={i} fill={entry.year >= 2025 ? GOLD : entry.price > 400000 ? "#B87D4B" : "#7C9EB2"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{ fontSize: 11, color: "#5A5A4A", marginBottom: 32, fontFamily: MONO }}>Log scale. Gold = 2025–26 results. Note: Anadol's "$5M" often quoted is a multi-lot series total; single-lot record is $2.35M (Sotheby's HK, Sep 2021).</div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, marginBottom: 40 }}>
              <div style={{ background: "rgba(232,168,56,0.04)", border: "1px solid rgba(232,168,56,0.12)", borderRadius: 8, padding: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#F0EDE4", fontFamily: SERIF, marginBottom: 10 }}>{CHRISTIES_AI_SALE.title}</div>
                <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginBottom: 10 }}>
                  {[["$728,784", "total"], [`${CHRISTIES_AI_SALE.sold}/${CHRISTIES_AI_SALE.offered}`, "lots sold (82%)"], ["37%", "first-time bidders"], ["48%", "Millennial / Gen Z"]].map(([v, l]) => (
                    <div key={l}><div style={{ fontSize: 20, fontWeight: 700, color: GOLD, fontFamily: MONO }}>{v}</div><div style={{ fontSize: 11, color: "#7A7A6A" }}>{l}</div></div>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: "#8A8A7A", lineHeight: 1.5 }}>Unsold: {CHRISTIES_AI_SALE.unsold.join(", ")}.<br />{CHRISTIES_AI_SALE.note}</div>
              </div>
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#F0EDE4", fontFamily: SERIF, marginBottom: 10 }}>Generation Volume (context for scarcity)</div>
                {GENERATION_VOLUME.map(g => (
                  <div key={g.label} style={{ display: "flex", gap: 12, alignItems: "baseline", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <div style={{ width: 70, fontSize: 16, fontWeight: 700, color: "#7C9EB2", fontFamily: MONO, flexShrink: 0 }}>{g.value}</div>
                    <div><div style={{ fontSize: 12, color: "#D0C8B4" }}>{g.label}</div><div style={{ fontSize: 11, color: "#6A6A5A" }}>{g.sub}</div></div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, marginBottom: 40 }}>
              <div>
                <SectionTitle sub="User-preference survey (SQ Magazine, early 2026) — NOT revenue share; SD ecosystem ≈80% of output volume by other estimates">Image Tool Preference</SectionTitle>
                <div style={{ height: 240 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={TOOL_PREFERENCE} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={95} innerRadius={52} paddingAngle={2} stroke="none" isAnimationActive={false}>
                        {TOOL_PREFERENCE.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} formatter={v => [`${v}%`, "Share"]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
                  {TOOL_PREFERENCE.map(m => (
                    <div key={m.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11 }}>
                      <div style={{ width: 10, height: 10, borderRadius: 2, background: m.color }} />
                      <span style={{ color: "#8A8A7A" }}>{m.name} ({m.value}%)</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <SectionTitle sub="Art-NFT trading volume, USD millions (DappRadar). 2023 not reported.">NFT Art Collapse</SectionTitle>
                <div style={{ height: 240 }}>
                  <ResponsiveContainer>
                    <BarChart data={NFT_ART_VOLUME} margin={{ left: 10, right: 10, top: 10, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="period" tick={{ fill: "#6A6A5A", fontSize: 10 }} stroke="transparent" />
                      <YAxis scale="log" domain={[10, 4000]} ticks={[10, 100, 1000]} tickFormatter={v => `$${v}M`} tick={{ fill: "#6A6A5A", fontSize: 10 }} stroke="transparent" />
                      <Tooltip contentStyle={tooltipStyle} formatter={v => [`$${v}M`, "Volume"]} />
                      <Bar dataKey="volume" fill={GOLD} radius={[4, 4, 0, 0]} isAnimationActive={false} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: 20, fontSize: 11, color: "#8A8A7A", marginTop: 4 }}>
                  {NFT_TOTAL.map(n => <span key={n.year}>All NFTs {n.year}: <span style={{ color: "#D0C8B4", fontFamily: MONO }}>${n.sales}B</span>, avg ${n.avg}</span>)}
                </div>
              </div>
            </div>

            <SectionTitle sub="Revised Sep 2026: institutional ceiling raised, NFT tier lowered">Pricing Tiers</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 40 }}>
              {PRICING_TIERS.map(p => (
                <div key={p.tier} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: "rgba(255,255,255,0.02)", borderRadius: 6, borderLeft: `3px solid ${p.color}`, flexWrap: "wrap" }}>
                  <div style={{ width: 180, fontWeight: 600, color: "#D0C8B4", fontSize: 14, flexShrink: 0 }}>{p.tier}</div>
                  <div style={{ width: 130, fontFamily: MONO, color: p.color, fontSize: 13, fontWeight: 600, flexShrink: 0 }}>{p.range}</div>
                  <div style={{ fontSize: 12, color: "#7A7A6A", flex: 1, minWidth: 200 }}>{p.examples}</div>
                </div>
              ))}
            </div>

            <SectionTitle sub="What the trade, collectors and creators actually say">Sentiment Surveys</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12, marginBottom: 40 }}>
              {SENTIMENT.map(s => (
                <div key={s.source} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 18 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#F0EDE4", fontFamily: SERIF }}>{s.source}</div>
                  <div style={{ fontSize: 11, color: "#6A6A5A", fontFamily: MONO, marginBottom: 12 }}>{s.date} · {s.n}</div>
                  {s.stats.map(st => (
                    <div key={st.l} style={{ display: "flex", gap: 10, alignItems: "baseline", padding: "5px 0", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                      <div style={{ minWidth: 50, fontSize: 18, fontWeight: 700, color: GOLD, fontFamily: MONO, flexShrink: 0, whiteSpace: "nowrap" }}>{st.v}</div>
                      <div style={{ fontSize: 12, color: "#9A9A8A", lineHeight: 1.4 }}>{st.l}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <SectionTitle sub="U.S. adults (18–64) using generative AI — Bick, Blandin & Deming (Harvard / St. Louis Fed). Non-work share not published for May 2026.">Adoption Growth</SectionTitle>
            <div style={{ height: 240 }}>
              <ResponsiveContainer>
                <BarChart data={AI_ADOPTION} margin={{ left: 20, right: 20, top: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="year" tick={{ fill: "#8A8A7A", fontSize: 12 }} stroke="transparent" />
                  <YAxis domain={[0, 70]} tickFormatter={v => `${v}%`} tick={{ fill: "#6A6A5A", fontSize: 11 }} stroke="transparent" />
                  <Tooltip contentStyle={tooltipStyle} formatter={v => [`${v}%`]} />
                  <Legend wrapperStyle={{ fontSize: 12, color: "#8A8A7A" }} />
                  <Bar dataKey="total" name="Total" fill={GOLD} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="work" name="Work-related" fill="#7C9EB2" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="nonWork" name="Non-work" fill="#B87D4B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ═══ TOOLS ═══ */}
        {activeTab === "tools" && (
          <div>
            <Callout tone="blue">
              <strong>The 2025–26 shift:</strong> multi-reference, in-context editing (FLUX Kontext → Nano Banana → GPT Image → Midjourney's Edit Model) replaced much of what fine-tuning did for style and character consistency. LoRA remains the way artists train on their <em>own</em> work; DreamBooth and Textual Inversion are legacy. Open weights now come mostly from Chinese labs and Black Forest Labs; OpenAI, Google, Midjourney and Adobe stayed closed. Stability AI shipped no major open image model after SD 3.5.
            </Callout>
            <div style={{ height: 32 }} />
            <SectionTitle sub="How practitioners customize and control models, ranked by 2026 relevance">Methods Taxonomy</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 12, marginBottom: 40 }}>
              {METHODS_2026.map(m => (
                <div key={m.name} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 20, opacity: m.trend === "down" ? 0.7 : 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, gap: 8 }}>
                    <span style={{ fontSize: 16, fontWeight: 700, color: "#F0EDE4", fontFamily: MONO }}>{m.name}</span>
                    <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 4, background: m.trend === "up" ? "rgba(122,168,122,0.15)" : m.trend === "down" ? "rgba(200,100,100,0.12)" : "rgba(232,168,56,0.1)", color: m.trend === "up" ? "#7AA87A" : m.trend === "down" ? "#C86464" : "#C0A060", whiteSpace: "nowrap" }}>{m.trend === "up" ? "▲ " : m.trend === "down" ? "▼ " : "■ "}{m.pop}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "#8A8A7A", lineHeight: 1.5, marginBottom: 8 }}>{m.desc}</div>
                  <div style={{ fontSize: 11, color: "#5A5A4A", fontFamily: MONO }}>→ {m.use}</div>
                </div>
              ))}
            </div>

            <SectionTitle sub="Image and video model releases, 2025 → Sep 2026">Model Landscape</SectionTitle>
            <Table columns={["Model", "Company", "Date", "Weights", "Notes"]} rows={MODEL_RELEASES} renderRow={r => (
              <tr key={r.model} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                <td style={td({ fontWeight: 600, color: "#D0C8B4", whiteSpace: "nowrap" })}>{r.model}</td>
                <td style={td({ whiteSpace: "nowrap" })}>{r.company}</td>
                <td style={td({ fontSize: 12, fontFamily: MONO, whiteSpace: "nowrap" })}>{r.date}</td>
                <td style={td()}><OpenBadge open={r.open} /></td>
                <td style={td({ fontSize: 12, color: "#7A7A6A", lineHeight: 1.45 })}>{r.note}</td>
              </tr>
            )} />

            <SectionTitle sub="What it takes to run this at home in 2026">Hardware & Access</SectionTitle>
            <div style={{ display: "grid", gap: 8 }}>
              {HARDWARE.map(h => (
                <div key={h.k} style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 16, padding: "12px 16px", background: "rgba(255,255,255,0.02)", borderRadius: 6 }}>
                  <div style={{ fontWeight: 600, color: GOLD, fontSize: 13, fontFamily: MONO }}>{h.k}</div>
                  <div style={{ fontSize: 13, color: "#8A8A7A", lineHeight: 1.5 }}>{h.v}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ LEGAL ═══ */}
        {activeTab === "legal" && (
          <div>
            <SectionTitle sub="Where things stand as of 15 September 2026">Current State</SectionTitle>
            <div style={{ display: "grid", gap: 8, marginBottom: 40 }}>
              {LEGAL_STATE.map(s => (
                <div key={s.k} style={{ display: "grid", gridTemplateColumns: "160px 1fr", gap: 16, padding: "12px 16px", background: "rgba(255,255,255,0.02)", borderRadius: 6 }}>
                  <div style={{ fontWeight: 600, color: GOLD, fontSize: 13, fontFamily: MONO }}>{s.k}</div>
                  <div style={{ fontSize: 13, color: "#9A9A8A", lineHeight: 1.55 }}>{s.v}</div>
                </div>
              ))}
            </div>

            <SectionTitle sub="Copyright, litigation, legislation and artist tooling — Jan 2025 → Sep 2026">Timeline</SectionTitle>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
              {legalCats.map(c => (
                <button key={c} onClick={() => setLegalCat(c)} style={{ padding: "5px 12px", borderRadius: 14, border: `1px solid ${legalCat === c ? GOLD : "rgba(255,255,255,0.1)"}`, background: legalCat === c ? "rgba(232,168,56,0.12)" : "transparent", color: legalCat === c ? GOLD : "#8A8A7A", fontSize: 11, cursor: "pointer", fontFamily: MONO }}>{c}</button>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {legalRows.map(e => (
                <div key={e.date + e.title} style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 16, padding: "14px 16px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 8 }}>
                  <div>
                    <div style={{ fontSize: 12, fontFamily: MONO, color: "#D0C8B4" }}>{e.date}</div>
                    <div style={{ marginTop: 6 }}><CatBadge cat={e.cat} /></div>
                  </div>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline", flexWrap: "wrap" }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#F0EDE4" }}>{e.title}</div>
                      <span style={{ fontSize: 10, fontFamily: MONO, color: "#7C9EB2", border: "1px solid rgba(124,158,178,0.25)", padding: "2px 8px", borderRadius: 4, whiteSpace: "nowrap" }}>{e.status}</span>
                    </div>
                    <div style={{ fontSize: 12, color: "#8A8A7A", marginTop: 6, lineHeight: 1.5 }}>{e.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══ ONTOLOGY ═══ */}
        {activeTab === "ontology" && (
          <div>
            <Callout>
              This ontology classifies the ML-in-art ecosystem into structured categories: <strong style={{ color: "#D0C8B4" }}>Entity Types</strong> (who participates), <strong style={{ color: "#D0C8B4" }}>Medium Taxonomy</strong> (how they create), and <strong style={{ color: "#D0C8B4" }}>Market Classification</strong> (how value flows). Sep 2026 additions: <em>Autonomous Agent</em> entity, <em>Autonomous / Agentic</em> and <em>Language Art</em> media, <em>Protocol / DAO</em> market class.
            </Callout>
            <div style={{ height: 24 }} />
            {Object.entries(ONTOLOGY).map(([category, items]) => (
              <div key={category} style={{ marginBottom: 32 }}>
                <h3 style={{ fontSize: 18, fontFamily: SERIF, color: "#F0EDE4", marginBottom: 16, paddingBottom: 8, borderBottom: "1px solid rgba(232,168,56,0.12)" }}>{category}</h3>
                <div style={{ display: "grid", gap: 8 }}>
                  {items.map(item => (
                    <div key={item.term} style={{ display: "grid", gridTemplateColumns: "190px 1fr auto", gap: 16, alignItems: "center", padding: "12px 16px", background: "rgba(255,255,255,0.02)", borderRadius: 6 }}>
                      <div style={{ fontWeight: 600, color: GOLD, fontSize: 13, fontFamily: MONO }}>{item.term}</div>
                      <div style={{ fontSize: 13, color: "#8A8A7A" }}>{item.def}</div>
                      <div style={{ fontSize: 11, color: "#6A6A5A", fontFamily: MONO, textAlign: "right", maxWidth: 260 }}>{item.count}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <Callout tone="blue">
              <strong>Key Insight (revised Sep 2026):</strong> Technical access ≠ cultural legitimacy — and the gap widened. Billions of images are generated monthly (Nano Banana alone: 50B), yet only 9% of gallerists consider AI-generated art legitimate and the institutions that did engage overwhelmingly chose <em>critical</em> work about AI (Steyerl, Paglen, Crawford/Joler, Elwes) over generative spectacle. The credibility pipeline now runs: custom model or protocol → museum acquisition (SFMOMA, Rijksmuseum Twenthe, MoMA) → fair sector (Zero 10) → auction. Prompt-only practice remains largely outside it.
            </Callout>
          </div>
        )}

        {/* ═══ SOURCES ═══ */}
        {activeTab === "sources" && (
          <div>
            <SectionTitle sub={`Primary sources consulted for the ${META.refreshed} refresh. Figures marked low-reliability in-text are vendor marketing research.`}>Sources</SectionTitle>
            {Object.entries(SOURCES).map(([group, list]) => (
              <div key={group} style={{ marginBottom: 28 }}>
                <h3 style={{ fontSize: 16, fontFamily: SERIF, color: "#F0EDE4", marginBottom: 10, paddingBottom: 6, borderBottom: "1px solid rgba(232,168,56,0.12)" }}>{group}</h3>
                {list.map(([label, url]) => (
                  <div key={url} style={{ fontSize: 12, padding: "4px 0", display: "flex", gap: 8, alignItems: "baseline" }}>
                    <span style={{ color: "#4A4A3A" }}>›</span>
                    <a href={url} target="_blank" rel="noreferrer" style={{ color: "#9A9A8A", textDecoration: "none", borderBottom: "1px dotted rgba(255,255,255,0.15)" }}>{label}</a>
                  </div>
                ))}
              </div>
            ))}
            <Callout>
              <strong style={{ color: "#D0C8B4" }}>Method note.</strong> Every number in this dashboard was re-checked in September 2026 against at least one primary or trade-press source; auction figures include buyer's premium; items with conflicting sources (Dataland square footage, Ideogram 4.0 licence, Denmark's deepfake law date) are flagged in-text. Corrections vs. the January 2026 edition: the "$13.5B / $142B" AI-art market figure could not be sourced and was replaced; Anadol's record is $2.35M (not $1.38M); Memo Akten teaches at UCSD (not Goldsmiths); Metro Pictures closed in 2021; Herndon & Dryhurst promoted to Tier 1; the tool "market share" pie is a preference survey.
            </Callout>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "24px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 11, color: "#4A4A3A", fontFamily: MONO }}>
          Compiled {META.compiled} · Refreshed {META.refreshed} · 27 artists · 20 institutions · 25 legal events · 75+ sources
        </div>
      </div>
    </div>
  );
}
