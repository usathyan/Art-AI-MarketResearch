import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend, Treemap } from "recharts";

// ─── DATA ───────────────────────────────────────────────────────────────────

const TECHNICAL_METHODS = [
  "StyleGAN",
  "GAN (Custom)",
  "Diffusion Models",
  "LoRA",
  "DreamBooth",
  "Textual Inversion",
  "Custom Neural Networks",
  "Reinforcement Learning",
  "Computer Vision",
  "NLP/Voice Synthesis",
];

const MEDIUM_TAXONOMY = [
  "Generative (GAN-based)",
  "Data Sculpture",
  "Embodied AI",
  "Critical AI",
  "Bio-AI",
  "Diffusion-era",
];

const ARTISTS = [
  { name: "Refik Anadol", birth: 1985, origin: "Istanbul, Turkey", based: "Los Angeles, USA", tier: 1, medium: ["Data Visualization", "Immersive Installation", "Neural Networks"], technicalMethods: ["Custom Neural Networks", "GAN (Custom)", "Computer Vision"], mediumTaxonomy: ["Data Sculpture"], gallery: ["Independent (Refik Anadol Studio)", "Pilevneli Gallery (early)"], museums: ["MoMA", "Guggenheim Bilbao", "Centre Pompidou", "Hermitage", "Walt Disney Concert Hall", "Whitney (commission)"], topPrice: 1380000, priceLabel: "$1.38M", awards: [], curatorial: ["Paola Antonelli", "Michelle Kuo"], website: "refikanadol.com", role: "Co-founder, Dataland (first AI art museum)" },
  { name: "Anna Ridler", birth: 1985, origin: "London, UK", based: "London, UK", tier: 1, medium: ["GANs", "Custom Datasets", "Photography", "Video"], technicalMethods: ["GAN (Custom)", "StyleGAN"], mediumTaxonomy: ["Generative (GAN-based)", "Data Sculpture"], gallery: ["Galerie Nagel Draxler", "Nguyen Wahed", "Avant Arte"], museums: ["V&A", "Barbican", "Centre Pompidou", "HeK Basel", "ZKM Karlsruhe", "Times Square Arts"], topPrice: null, priceLabel: "Gallery", awards: ["DARE Art Prize", "Ars Electronica Honorary Mention", "Digital Art Award 2025"], curatorial: ["Luba Elliott"], website: "annaridler.com", role: "Dataset-as-artwork pioneer" },
  { name: "Sougwen Chung", birth: 1985, origin: "Chinese-Canadian", based: "London, UK", tier: 1, medium: ["Human-Robot Collaboration", "Neural Networks", "Performance", "Installation"], technicalMethods: ["Custom Neural Networks", "Reinforcement Learning", "Computer Vision"], mediumTaxonomy: ["Embodied AI"], gallery: ["HOFA Gallery", "Gazelli Art House", "Gillian Jason Gallery"], museums: ["V&A", "EMMA Finland", "Vancouver Art Gallery", "National Art Center Tokyo", "ArtScience Museum Singapore", "The New Museum"], topPrice: 25200, priceLabel: "$25.2K", awards: ["TIME 100 Most Influential in AI", "Lumen Prize", "Woman of the Year Monaco"], curatorial: [], website: "sougwen.com", role: "Human-machine collaboration pioneer" },
  { name: "Mario Klingemann", birth: 1970, origin: "Laatzen, Germany", based: "Munich, Germany", tier: 1, medium: ["GANs", "StyleGAN", "Generative Algorithms", "Code Art"], technicalMethods: ["StyleGAN", "GAN (Custom)", "Custom Neural Networks"], mediumTaxonomy: ["Generative (GAN-based)"], gallery: ["Onkaos"], museums: ["Centre Pompidou", "Barbican", "Hermitage", "MoMA", "Metropolitan Museum", "Photographers Gallery"], topPrice: 40000, priceLabel: "£30-40K est.", awards: ["Lumen Prize Gold 2018", "British Library Labs Award"], curatorial: [], website: "quasimondo.com", role: "Google Arts & Culture Resident (2015-18)" },
  { name: "Helena Sarin", birth: null, origin: "Unknown", based: "New Jersey, USA", tier: 1, medium: ["GANs", "StyleGAN", "Watercolor", "Ceramics (#potteryGAN)"], technicalMethods: ["StyleGAN", "GAN (Custom)", "LoRA"], mediumTaxonomy: ["Generative (GAN-based)"], gallery: ["Gazelli Art House", "AOTM Gallery"], museums: ["NVIDIA AI Art Gallery"], topPrice: null, priceLabel: "Gallery", awards: [], curatorial: [], website: "@NeuralBricolage", role: "Former Bell Labs engineer" },
  { name: "Sofia Crespo", birth: null, origin: "Argentina", based: "Lisbon, Portugal", tier: 1, medium: ["Neural Networks", "Biology-Inspired AI", "Generative Models"], technicalMethods: ["GAN (Custom)", "StyleGAN", "Diffusion Models"], mediumTaxonomy: ["Bio-AI", "Generative (GAN-based)"], gallery: ["Entangled Others Studio", "Nguyen Wahed"], museums: ["Buffalo AKG", "V&A", "Times Square Arts", "Moody Center (Rice)", "Power Station of Art Shanghai", "Serralves"], topPrice: null, priceLabel: "Gallery", awards: ["AI Newcomer Award", "Digital Art Award 2025"], curatorial: ["Luba Elliott"], website: "sofiacrespo.com", role: "Bio-AI art pioneer" },
  { name: "Memo Akten", birth: null, origin: "UK", based: "UK", tier: 1, medium: ["Multi-channel Video", "AI", "Computational Art", "Sound", "Performance"], technicalMethods: ["Custom Neural Networks", "GAN (Custom)", "Computer Vision"], mediumTaxonomy: ["Generative (GAN-based)", "Critical AI"], gallery: ["Kate Vass Galerie"], museums: ["ACMI Melbourne", "Venice Biennale 2024", "Whitney (commission)", "Barbican", "Grand Palais", "Mori Art Museum"], topPrice: null, priceLabel: "Institutional", awards: ["Prix Ars Electronica Golden Nica", "Hellman Fellowship"], curatorial: [], website: "memo.tv", role: "Professor, Goldsmiths University" },
  { name: "Trevor Paglen", birth: 1974, origin: "Maryland, USA", based: "New York & Berlin", tier: 1, medium: ["Photography", "Sculpture", "Installation", "ML Critique"], technicalMethods: ["Computer Vision", "Custom Neural Networks"], mediumTaxonomy: ["Critical AI"], gallery: ["Pace Gallery", "Metro Pictures", "Altman Siegel"], museums: ["Smithsonian", "Barbican", "Carnegie Museum", "San José Museum of Art", "Tate", "MoMA", "SFMOMA", "LACMA"], topPrice: null, priceLabel: "Gallery (Pace)", awards: [], curatorial: ["Kate Crawford"], website: "paglen.studio", role: "ImageNet Roulette co-creator" },
  { name: "Claire Silver", birth: null, origin: "USA", based: "USA", tier: 1, medium: ["AI-Collaborative Art", "Oil", "Acrylic", "Collage", "Digital"], technicalMethods: ["Diffusion Models", "LoRA", "Textual Inversion"], mediumTaxonomy: ["Diffusion-era"], gallery: ["AOTM Gallery", "WME (talent agency)"], museums: ["LACMA"], topPrice: 44100, priceLabel: "$44.1K", awards: [], curatorial: [], website: "clairesilver.com", role: "Anonymous AI-collaborative artist" },
  { name: "Holly Herndon & Mat Dryhurst", birth: null, origin: "USA/UK", based: "Berlin", tier: 2, medium: ["Sound Art", "AI Vocals", "ML", "Installation"], technicalMethods: ["Custom Neural Networks", "NLP/Voice Synthesis"], mediumTaxonomy: ["Critical AI", "Generative (GAN-based)"], gallery: ["Independent"], museums: ["Whitney Biennial 2024", "Centre Pompidou", "Tribeca Festival"], topPrice: 94500, priceLabel: "$94.5K", awards: [], curatorial: ["Marcella Lista"], website: "hollyherndon.com", role: "Training data ethics advocates" },
  { name: "Gene Kogan", birth: null, origin: "USA", based: "USA", tier: 2, medium: ["StyleGAN", "Neural Networks", "Generative Art", "Open-Source Tools"], technicalMethods: ["StyleGAN", "GAN (Custom)", "Custom Neural Networks"], mediumTaxonomy: ["Generative (GAN-based)"], gallery: ["Independent"], museums: [], topPrice: null, priceLabel: "N/A", awards: [], curatorial: [], website: "genekogan.com", role: "ML4A creator, Abraham AI co-founder" },
  { name: "Robbie Barrat", birth: 2000, origin: "West Virginia, USA", based: "USA", tier: 2, medium: ["GANs", "Neural Networks", "Open-Source Code"], technicalMethods: ["GAN (Custom)", "StyleGAN"], mediumTaxonomy: ["Generative (GAN-based)"], gallery: ["Independent"], museums: [], topPrice: null, priceLabel: "N/A", awards: [], curatorial: [], website: "robbiebarrat.github.io", role: "Open-source GAN code author (Belamy controversy)" },
];

const GALLERIES = [
  { name: "Kate Vass Galerie", city: "Zurich", country: "Switzerland", type: "Physical", specialty: "AI/Digital Art Pioneer", artists: ["Memo Akten", "Mario Klingemann"], website: "katevassgalerie.com" },
  { name: "Pace Gallery", city: "New York +7", country: "Global", type: "Physical", specialty: "Blue-chip + Tech-Art", artists: ["Trevor Paglen"], website: "pacegallery.com" },
  { name: "Galerie Nagel Draxler", city: "Berlin/Cologne", country: "Germany", type: "Physical", specialty: "Contemporary + Digital", artists: ["Anna Ridler"], website: "nagel-draxler.de" },
  { name: "HOFA Gallery", city: "London", country: "UK", type: "Physical", specialty: "Contemporary + Tech", artists: ["Sougwen Chung"], website: "thehouseoffineart.com" },
  { name: "Gazelli Art House", city: "London", country: "UK", type: "Physical", specialty: "Digital Art", artists: ["Helena Sarin", "Sougwen Chung"], website: "gazelliarthouse.com" },
  { name: "Onkaos", city: "Digital", country: "Global", type: "Digital", specialty: "Algorithmic Art", artists: ["Mario Klingemann"], website: "onkaos.com" },
  { name: "AOTM Gallery", city: "Digital", country: "Global", type: "Digital", specialty: "NFT/AI Art", artists: ["Helena Sarin", "Claire Silver"], website: "aotm.gallery" },
  { name: "Avant Arte", city: "Digital", country: "Global", type: "Digital", specialty: "Limited Editions", artists: ["Anna Ridler"], website: "avantarte.com" },
  { name: "Nguyen Wahed", city: "London", country: "UK", type: "Physical", specialty: "Conceptual/Digital", artists: ["Anna Ridler", "Sofia Crespo"], website: "nguyenwahed.com" },
];

const MUSEUMS = [
  { name: "Centre Pompidou", city: "Paris", commitment: "High", programs: "Apophenia exhibition, NFT collection (16-18 works), New Media Collection, KADIST partnership", curator: "Marcella Lista", aiAcquisitions: 18 },
  { name: "MoMA", city: "New York", commitment: "High", programs: "First AI acquisition (Anadol), Living Poem commission, R&D Salons", curator: "Paola Antonelli", aiAcquisitions: 2 },
  { name: "Whitney Museum", city: "New York", commitment: "High", programs: "Biennial AI representation, artport platform, digital commissions", curator: "Christiane Paul", aiAcquisitions: 3 },
  { name: "Tate Modern", city: "London", commitment: "High", programs: "Electric Dreams (70-year survey), Harold Cohen AARON", curator: "Multiple", aiAcquisitions: 1 },
  { name: "Dataland (2026)", city: "Los Angeles", commitment: "High", programs: "World's first AI art museum, Large Nature Model", curator: "Refik Anadol", aiAcquisitions: 0 },
  { name: "V&A", city: "London", commitment: "Medium", programs: "Chung DOUG_2 acquisition, Ridler/Crespo exhibitions", curator: "Multiple", aiAcquisitions: 1 },
  { name: "Barbican Centre", city: "London", commitment: "Medium", programs: "Paglen Curve commission, multiple AI exhibitions", curator: "Multiple", aiAcquisitions: 0 },
  { name: "Guggenheim Bilbao", city: "Bilbao", commitment: "Medium", programs: "Anadol in situ series (2025)", curator: "Multiple", aiAcquisitions: 0 },
  { name: "Buffalo AKG", city: "Buffalo", commitment: "Emerging", programs: "Crespo Swim permanent collection", curator: "Multiple", aiAcquisitions: 1 },
  { name: "ACMI", city: "Melbourne", commitment: "Emerging", programs: "Akten year-long solo (2023-24)", curator: "Multiple", aiAcquisitions: 0 },
  { name: "ZKM Karlsruhe", city: "Karlsruhe", commitment: "Emerging", programs: "Media art leader since 1989", curator: "Multiple", aiAcquisitions: 0 },
];

const CURATORS = [
  { name: "Paola Antonelli", institution: "MoMA, New York", role: "Senior Curator, Architecture & Design; Director R&D", since: 1994, focus: "AI as design material, technology-art continuum", notable: "First AI acquisition, R&D Salons, expanded MoMA to digital objects" },
  { name: "Christiane Paul", institution: "Whitney Museum / The New School", role: "Curator of Digital Art / Professor Emerita", since: 2000, focus: "Historical computational art contextualization", notable: "artport platform, Programmed exhibition (1965-2018)" },
  { name: "Marcella Lista", institution: "Centre Pompidou, Paris", role: "Chief Curator, New Media Collection", since: 2016, focus: "Experimental AI, NFT culture documentation", notable: "Apophenia exhibition, NFT collection strategy, Villa Albertine jury" },
  { name: "Luba Elliott", institution: "Independent / UCL", role: "Curator, Researcher, Producer", since: 2017, focus: "NeurIPS workshops, AI art galleries, conference curation", notable: "NeurIPS ML for Creativity Workshop, 300+ work online gallery, CVPR Art Gallery" },
  { name: "Jason Bailey", institution: "Artnome / ClubNFT", role: "Founder & CEO", since: 2017, focus: "Art analytics, investigative AI art journalism", notable: "Predicted NFT boom 2017, first SuperRare collector, Christie's/Sotheby's lecturer" },
  { name: "Kate Crawford", institution: "AI Now Institute, NYU", role: "Director", since: 2017, focus: "AI ethics, training data politics", notable: "Excavating AI with Paglen, 600K+ images removed from ImageNet" },
];

const AUCTION_DATA = [
  { name: "Anadol\nISS Dreams", price: 277200, year: 2025, house: "Christie's" },
  { name: "Herndon &\nDryhurst", price: 94500, year: 2025, house: "Christie's" },
  { name: "Csuri\nBspline Men", price: 50400, year: 2025, house: "Christie's" },
  { name: "Silver\nDaughter", price: 44100, year: 2025, house: "Christie's" },
  { name: "Chung", price: 25200, year: 2025, house: "Christie's" },
  { name: "Anadol\nCasa Batlló", price: 1380000, year: 2022, house: "Christie's" },
  { name: "Obvious\nBelamy", price: 432500, year: 2018, house: "Christie's" },
];

const MARKET_SHARE = [
  { name: "Midjourney", value: 26.8, color: "#E8A838" },
  { name: "DALL-E", value: 24.4, color: "#7C9EB2" },
  { name: "NightCafe", value: 23.2, color: "#B87D4B" },
  { name: "Others", value: 25.6, color: "#4A4A4A" },
];

const NFT_TIMELINE = [
  { period: "Aug 2021", sales: 117400, label: "Peak" },
  { period: "2022 H1", sales: 80000 },
  { period: "2022 H2", sales: 50000 },
  { period: "2023 H1", sales: 25000 },
  { period: "2023 H2", sales: 12000 },
  { period: "2024 H1", sales: 6000 },
  { period: "2024 H2", sales: 3500 },
  { period: "Feb 2025", sales: 2200, label: "-98%" },
];

const AI_ADOPTION = [
  { year: "Aug 2024", total: 44.6, work: 33.3, nonWork: 36.0 },
  { year: "Aug 2025", total: 54.6, work: 37.4, nonWork: 48.7 },
];

const PRICING_TIERS = [
  { tier: "Museum/Institutional", range: "$200K–$1.5M", examples: "Anadol commissions, major NFT series", color: "#E8A838" },
  { tier: "Mid-Market Gallery", range: "$40K–$200K", examples: "Herndon/Dryhurst, Silver at Christie's", color: "#B87D4B" },
  { tier: "Emerging Artist", range: "$5K–$40K", examples: "Gallery representation, limited editions", color: "#7C9EB2" },
  { tier: "NFT Collectibles", range: "$1K–$10K", examples: "Volatile, crypto-dependent", color: "#5A7A5A" },
  { tier: "Open Edition/Digital", range: "$100–$2K", examples: "Democratized access, high volume", color: "#4A4A4A" },
];

const MEDIUMS = [...new Set(ARTISTS.flatMap(a => a.medium))].sort();
const TIERS = [1, 2];

const ONTOLOGY = {
  "Entity Types": [
    { term: "Practitioner", def: "Artist using ML/AI as primary creative medium", count: "~50-100 institutionally recognized" },
    { term: "Intermediary", def: "Gallery, platform, or agent facilitating market access", count: "~15-20 specialized" },
    { term: "Institution", def: "Museum, kunsthalle, or art center exhibiting/acquiring AI art", count: "~30+ globally" },
    { term: "Arbiter", def: "Curator, critic, or publication shaping discourse", count: "~10-15 key voices" },
  ],
  "Medium Taxonomy": [
    { term: "Generative (GAN-based)", def: "StyleGAN, BigGAN, custom architectures", count: "Klingemann, Sarin, Barrat" },
    { term: "Data Sculpture", def: "Datasets as artistic material; neural visualization", count: "Anadol, Ridler" },
    { term: "Embodied AI", def: "Robotics, performance, human-machine collaboration", count: "Chung" },
    { term: "Critical AI", def: "Interrogation of AI systems, bias, ethics", count: "Paglen, Crawford" },
    { term: "Bio-AI", def: "Biology-inspired neural generation", count: "Crespo" },
    { term: "Diffusion-era", def: "Stable Diffusion, Midjourney, DALL-E based", count: "Silver, many emerging" },
  ],
  "Market Classification": [
    { term: "Primary Market", def: "Gallery sales, direct studio sales", count: "Majority of transactions" },
    { term: "Secondary Market", def: "Auction houses (Christie's, Sotheby's, Phillips)", count: "Growing segment" },
    { term: "NFT/Crypto", def: "On-chain sales, platform-dependent", count: "-98% from peak" },
    { term: "Institutional Commission", def: "Museum/corporate commissions", count: "Highest value tier" },
  ],
};

const SUCCESS_FACTORS = [
  { factor: "Technical + Conceptual", desc: "Mastering fine-tuning AND articulating meaningful concepts", artists: "Ridler, Anadol, Chung", weight: 95 },
  { factor: "Institutional Validation", desc: "Museum acquisitions creating credibility pipeline", artists: "Anadol→MoMA→Christie's", weight: 90 },
  { factor: "Cross-Media Integration", desc: "AI + physical objects/performance/installation", artists: "Chung (robots), Sarin (ceramics)", weight: 85 },
  { factor: "Critical Engagement", desc: "Interrogating AI implications vs. celebrating capabilities", artists: "Paglen, Herndon/Dryhurst", weight: 80 },
  { factor: "Scale & Spectacle", desc: "Immersive, large-scale works generating media coverage", artists: "Anadol, Akten", weight: 75 },
  { factor: "Community & Discourse", desc: "Teaching, lecturing, contributing to AI art discourse", artists: "Klingemann, Kogan, Sarin", weight: 70 },
];

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "artists", label: "Artists" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "market", label: "Market" },
  { id: "ontology", label: "Ontology" },
];

function StatCard({ label, value, sub }) {
  return (
    <div style={{ background: "rgba(232,168,56,0.06)", border: "1px solid rgba(232,168,56,0.15)", borderRadius: 8, padding: "20px 24px", flex: "1 1 180px", minWidth: 180 }}>
      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: "#8A8A7A", marginBottom: 6, fontFamily: "'JetBrains Mono', monospace" }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: "#E8A838", fontFamily: "'Playfair Display', serif", lineHeight: 1.1 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: "#6A6A5A", marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function TierBadge({ tier }) {
  const colors = { 1: { bg: "rgba(232,168,56,0.15)", fg: "#E8A838", label: "Tier 1" }, 2: { bg: "rgba(124,158,178,0.15)", fg: "#7C9EB2", label: "Tier 2" } };
  const c = colors[tier] || colors[2];
  return <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 12, background: c.bg, color: c.fg, fontSize: 11, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 0.5 }}>{c.label}</span>;
}

function CommitBadge({ level }) {
  const colors = { High: "#E8A838", Medium: "#7C9EB2", Emerging: "#5A7A5A" };
  return <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 12, background: `${colors[level]}22`, color: colors[level], fontSize: 11, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>{level}</span>;
}

function MediumTag({ text }) {
  return <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 4, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#9A9A8A", fontSize: 11, marginRight: 4, marginBottom: 4 }}>{text}</span>;
}

function TaxonomyBadge({ taxonomy }) {
  const colors = {
    "Generative (GAN-based)": { bg: "rgba(232,168,56,0.12)", fg: "#D0A040" },
    "Data Sculpture": { bg: "rgba(124,158,178,0.12)", fg: "#7C9EB2" },
    "Embodied AI": { bg: "rgba(180,120,180,0.12)", fg: "#B080B0" },
    "Critical AI": { bg: "rgba(200,100,100,0.12)", fg: "#C08080" },
    "Bio-AI": { bg: "rgba(100,180,120,0.12)", fg: "#70B080" },
    "Diffusion-era": { bg: "rgba(180,140,100,0.12)", fg: "#B89060" },
  };
  const c = colors[taxonomy] || { bg: "rgba(255,255,255,0.06)", fg: "#8A8A7A" };
  return <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 4, background: c.bg, color: c.fg, fontSize: 10, fontWeight: 500, marginRight: 4 }}>{taxonomy}</span>;
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 22, fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "#F0EDE4", margin: 0, letterSpacing: -0.5 }}>{children}</h2>
      {sub && <p style={{ fontSize: 13, color: "#6A6A5A", margin: "4px 0 0", fontStyle: "italic" }}>{sub}</p>}
    </div>
  );
}

function ArtistCard({ artist, onClick }) {
  return (
    <div onClick={onClick} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 20, cursor: "pointer", transition: "all 0.2s", position: "relative" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(232,168,56,0.3)"; e.currentTarget.style.background = "rgba(232,168,56,0.03)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 600, color: "#F0EDE4", fontFamily: "'Playfair Display', serif" }}>{artist.name}</div>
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 11, color: "#6A6A5A" }}>{artist.museums.length} museum{artist.museums.length !== 1 ? "s" : ""} · {artist.gallery.length} galler{artist.gallery.length !== 1 ? "ies" : "y"}</div>
        {artist.priceLabel && <div style={{ fontSize: 12, fontWeight: 600, color: "#B87D4B", fontFamily: "'JetBrains Mono', monospace" }}>{artist.priceLabel}</div>}
      </div>
    </div>
  );
}

function ArtistDetail({ artist, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#1A1A17", border: "1px solid rgba(232,168,56,0.2)", borderRadius: 12, padding: 32, maxWidth: 640, width: "100%", maxHeight: "80vh", overflow: "auto", position: "relative" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", color: "#6A6A5A", cursor: "pointer", fontSize: 20 }}>✕</button>
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ fontSize: 24, fontFamily: "'Playfair Display', serif", color: "#F0EDE4", margin: 0 }}>{artist.name}</h3>
          <TierBadge tier={artist.tier} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20, fontSize: 13 }}>
          <div><span style={{ color: "#6A6A5A" }}>Based:</span> <span style={{ color: "#B0ADA4" }}>{artist.based}</span></div>
          <div><span style={{ color: "#6A6A5A" }}>Origin:</span> <span style={{ color: "#B0ADA4" }}>{artist.origin}</span></div>
          {artist.birth && <div><span style={{ color: "#6A6A5A" }}>Born:</span> <span style={{ color: "#B0ADA4" }}>{artist.birth}</span></div>}
          {artist.website && <div><span style={{ color: "#6A6A5A" }}>Web:</span> <span style={{ color: "#E8A838" }}>{artist.website}</span></div>}
        </div>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A", marginBottom: 6 }}>Medium Taxonomy</div>
          <div style={{ display: "flex", flexWrap: "wrap" }}>{artist.mediumTaxonomy.map(t => <TaxonomyBadge key={t} taxonomy={t} />)}</div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A", marginBottom: 6 }}>Technical Methods</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {artist.technicalMethods.map(m => (
              <span key={m} style={{ display: "inline-block", padding: "3px 10px", borderRadius: 4, background: "rgba(124,158,178,0.1)", border: "1px solid rgba(124,158,178,0.15)", color: "#7C9EB2", fontSize: 11, fontFamily: "'JetBrains Mono', monospace" }}>{m}</span>
            ))}
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A", marginBottom: 6 }}>Mediums</div>
          <div style={{ display: "flex", flexWrap: "wrap" }}>{artist.medium.map(m => <MediumTag key={m} text={m} />)}</div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A", marginBottom: 6 }}>Gallery Representation</div>
          {artist.gallery.map(g => <div key={g} style={{ fontSize: 13, color: "#B0ADA4", padding: "2px 0" }}>• {g}</div>)}
        </div>
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A", marginBottom: 6 }}>Museum Exhibitions ({artist.museums.length})</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {artist.museums.map(m => <span key={m} style={{ display: "inline-block", padding: "3px 10px", borderRadius: 4, background: "rgba(232,168,56,0.08)", border: "1px solid rgba(232,168,56,0.12)", color: "#C0B090", fontSize: 12 }}>{m}</span>)}
          </div>
        </div>
        {artist.awards.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A", marginBottom: 6 }}>Awards</div>
            {artist.awards.map(a => <div key={a} style={{ fontSize: 13, color: "#E8A838", padding: "2px 0" }}>◆ {a}</div>)}
          </div>
        )}
        {artist.topPrice && (
          <div style={{ marginTop: 16, padding: 16, background: "rgba(232,168,56,0.06)", borderRadius: 8, border: "1px solid rgba(232,168,56,0.12)" }}>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A", marginBottom: 4 }}>Top Auction Price</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: "#E8A838", fontFamily: "'JetBrains Mono', monospace" }}>${artist.topPrice.toLocaleString()}</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ───────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [mediumFilter, setMediumFilter] = useState("All");
  const [tierFilter, setTierFilter] = useState("All");
  const [techMethodFilter, setTechMethodFilter] = useState("All");
  const [taxonomyFilter, setTaxonomyFilter] = useState("All");

  const filteredArtists = useMemo(() => {
    return ARTISTS.filter(a => {
      if (mediumFilter !== "All" && !a.medium.includes(mediumFilter)) return false;
      if (tierFilter !== "All" && a.tier !== Number(tierFilter)) return false;
      if (techMethodFilter !== "All" && !a.technicalMethods.includes(techMethodFilter)) return false;
      if (taxonomyFilter !== "All" && !a.mediumTaxonomy.includes(taxonomyFilter)) return false;
      return true;
    });
  }, [mediumFilter, tierFilter, techMethodFilter, taxonomyFilter]);

  const tooltipStyle = { backgroundColor: "#1A1A17", border: "1px solid rgba(232,168,56,0.2)", borderRadius: 6, fontSize: 12, color: "#B0ADA4" };

  return (
    <div style={{ minHeight: "100vh", background: "#111110", color: "#B0ADA4", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(232,168,56,0.12)", padding: "32px 32px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
            <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: "#E8A838", letterSpacing: 3, textTransform: "uppercase" }}>Directory</span>
            <span style={{ fontSize: 11, color: "#4A4A3A" }}>·</span>
            <span style={{ fontSize: 11, fontFamily: "'JetBrains Mono', monospace", color: "#5A5A4A", letterSpacing: 1 }}>2024–2026</span>
          </div>
          <h1 style={{ fontSize: 32, fontFamily: "'Playfair Display', serif", fontWeight: 900, color: "#F0EDE4", margin: "8px 0 6px", letterSpacing: -1, lineHeight: 1.1 }}>
            Machine Learning in<br/>Contemporary Art
          </h1>
          <p style={{ fontSize: 14, color: "#6A6A5A", margin: 0, maxWidth: 600 }}>
            Artists, galleries, museums, curators & market analysis — an ontology-driven reference
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "0 32px", position: "sticky", top: 0, background: "#111110", zIndex: 50 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", gap: 0 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              style={{
                padding: "14px 20px", background: "none", border: "none", cursor: "pointer",
                fontSize: 13, fontWeight: activeTab === t.id ? 600 : 400, fontFamily: "'DM Sans', sans-serif",
                color: activeTab === t.id ? "#E8A838" : "#6A6A5A",
                borderBottom: activeTab === t.id ? "2px solid #E8A838" : "2px solid transparent",
                transition: "all 0.2s"
              }}>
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
              <StatCard label="Recognized Artists" value="50–100" sub="institutionally validated" />
              <StatCard label="Market Size (2024)" value="$13.5B" sub="26.5% CAGR → $142B by 2034" />
              <StatCard label="Christie's AI Auction" value="$728K" sub="82% sell-through, Mar 2025" />
              <StatCard label="Museums Engaged" value="42%" sub="major European institutions" />
              <StatCard label="NFT Decline" value="-98%" sub="from Aug 2021 peak" />
            </div>

            <SectionTitle sub="Where value concentrates in the AI art field">Success Factor Analysis</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 40 }}>
              {SUCCESS_FACTORS.map(f => (
                <div key={f.factor} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 180, fontSize: 13, fontWeight: 600, color: "#C0B8A0", flexShrink: 0 }}>{f.factor}</div>
                  <div style={{ flex: 1, position: "relative", height: 28, background: "rgba(255,255,255,0.03)", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ width: `${f.weight}%`, height: "100%", background: `linear-gradient(90deg, rgba(232,168,56,0.3), rgba(232,168,56,0.12))`, borderRadius: 4, display: "flex", alignItems: "center", paddingLeft: 12 }}>
                      <span style={{ fontSize: 11, color: "#B0A080" }}>{f.desc}</span>
                    </div>
                  </div>
                  <div style={{ width: 80, fontSize: 11, color: "#6A6A5A", textAlign: "right", flexShrink: 0 }}>{f.artists.split(",")[0]}</div>
                </div>
              ))}
            </div>

            <SectionTitle sub="How art, technology, and commerce interact">Ecosystem Map</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                { label: "Creation", items: ["Stable Diffusion (open)", "Midjourney (26.8%)", "DALL-E (24.4%)", "Custom GANs/Neural Nets"], icon: "◇" },
                { label: "Validation", items: ["MoMA, Pompidou, Whitney", "Ars Electronica, Lumen Prize", "Curators: Antonelli, Paul, Lista"], icon: "◆" },
                { label: "Distribution", items: ["Kate Vass, Pace, HOFA", "Christie's, Sotheby's, Phillips", "AOTM, Avant Arte (digital)"], icon: "◈" },
                { label: "Discourse", items: ["Artnet, NYT, Wired, MIT TR", "NeurIPS, CVPR workshops", "Artnome, AIArtists.org"], icon: "◊" },
              ].map(col => (
                <div key={col.label} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 20 }}>
                  <div style={{ fontSize: 20, marginBottom: 8, color: "#E8A838" }}>{col.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#F0EDE4", fontFamily: "'Playfair Display', serif", marginBottom: 12 }}>{col.label}</div>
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
              <select value={tierFilter} onChange={e => setTierFilter(e.target.value)}
                style={{ background: "#1A1A17", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, color: "#B0ADA4", padding: "6px 12px", fontSize: 12 }}>
                <option value="All">All Tiers</option>
                <option value="1">Tier 1 — International</option>
                <option value="2">Tier 2 — Emerging</option>
              </select>
              <select value={taxonomyFilter} onChange={e => setTaxonomyFilter(e.target.value)}
                style={{ background: "#1A1A17", border: "1px solid rgba(232,168,56,0.2)", borderRadius: 6, color: "#B0ADA4", padding: "6px 12px", fontSize: 12 }}>
                <option value="All">All Taxonomy</option>
                {MEDIUM_TAXONOMY.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <select value={techMethodFilter} onChange={e => setTechMethodFilter(e.target.value)}
                style={{ background: "#1A1A17", border: "1px solid rgba(124,158,178,0.2)", borderRadius: 6, color: "#B0ADA4", padding: "6px 12px", fontSize: 12 }}>
                <option value="All">All Tech Methods</option>
                {TECHNICAL_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <select value={mediumFilter} onChange={e => setMediumFilter(e.target.value)}
                style={{ background: "#1A1A17", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, color: "#B0ADA4", padding: "6px 12px", fontSize: 12 }}>
                <option value="All">All Mediums</option>
                {MEDIUMS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <span style={{ fontSize: 12, color: "#5A5A4A", marginLeft: 8 }}>{filteredArtists.length} artist{filteredArtists.length !== 1 ? "s" : ""}</span>
              {(tierFilter !== "All" || taxonomyFilter !== "All" || techMethodFilter !== "All" || mediumFilter !== "All") && (
                <button
                  onClick={() => { setTierFilter("All"); setTaxonomyFilter("All"); setTechMethodFilter("All"); setMediumFilter("All"); }}
                  style={{ background: "rgba(232,168,56,0.1)", border: "1px solid rgba(232,168,56,0.2)", borderRadius: 6, color: "#E8A838", padding: "6px 12px", fontSize: 11, cursor: "pointer" }}>
                  Clear filters
                </button>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
              {filteredArtists.map(a => <ArtistCard key={a.name} artist={a} onClick={() => setSelectedArtist(a)} />)}
            </div>

            {selectedArtist && <ArtistDetail artist={selectedArtist} onClose={() => setSelectedArtist(null)} />}
          </div>
        )}

        {/* ═══ ECOSYSTEM ═══ */}
        {activeTab === "ecosystem" && (
          <div>
            <SectionTitle sub="Physical and digital spaces representing AI artists">Galleries</SectionTitle>
            <div style={{ overflowX: "auto", marginBottom: 40 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(232,168,56,0.15)" }}>
                    {["Gallery", "Location", "Type", "Specialty", "Key Artists"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A", fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {GALLERIES.map(g => (
                    <tr key={g.name} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <td style={{ padding: "10px 12px", fontWeight: 600, color: "#D0C8B4" }}>{g.name}</td>
                      <td style={{ padding: "10px 12px", color: "#8A8A7A" }}>{g.city}, {g.country}</td>
                      <td style={{ padding: "10px 12px" }}><span style={{ padding: "2px 8px", borderRadius: 4, background: g.type === "Physical" ? "rgba(232,168,56,0.1)" : "rgba(124,158,178,0.1)", color: g.type === "Physical" ? "#C0A060" : "#7C9EB2", fontSize: 11 }}>{g.type}</span></td>
                      <td style={{ padding: "10px 12px", color: "#8A8A7A", fontSize: 12 }}>{g.specialty}</td>
                      <td style={{ padding: "10px 12px", color: "#9A9A8A", fontSize: 12 }}>{g.artists.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <SectionTitle sub="Institutional commitment levels and programming">Museums</SectionTitle>
            <div style={{ overflowX: "auto", marginBottom: 40 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(232,168,56,0.15)" }}>
                    {["Museum", "City", "Commitment", "Key Curator", "Programs"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#6A6A5A", fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MUSEUMS.map(m => (
                    <tr key={m.name} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <td style={{ padding: "10px 12px", fontWeight: 600, color: "#D0C8B4" }}>{m.name}</td>
                      <td style={{ padding: "10px 12px", color: "#8A8A7A" }}>{m.city}</td>
                      <td style={{ padding: "10px 12px" }}><CommitBadge level={m.commitment} /></td>
                      <td style={{ padding: "10px 12px", color: "#9A9A8A", fontSize: 12 }}>{m.curator}</td>
                      <td style={{ padding: "10px 12px", color: "#7A7A6A", fontSize: 12, maxWidth: 300 }}>{m.programs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <SectionTitle sub="Key figures shaping AI art discourse">Curators & Voices</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 12 }}>
              {CURATORS.map(c => (
                <div key={c.name} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 20 }}>
                  <div style={{ fontSize: 16, fontWeight: 600, color: "#F0EDE4", fontFamily: "'Playfair Display', serif" }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: "#E8A838", marginTop: 2 }}>{c.institution}</div>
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
            <SectionTitle sub="Christie's Augmented Intelligence, March 2025 + historical benchmarks">Auction Results</SectionTitle>
            <div style={{ height: 320, marginBottom: 40 }}>
              <ResponsiveContainer>
                <BarChart data={AUCTION_DATA} layout="vertical" margin={{ left: 80, right: 40, top: 10, bottom: 10 }}>
                  <XAxis type="number" tickFormatter={v => v >= 1000000 ? `$${(v/1000000).toFixed(1)}M` : v >= 1000 ? `$${(v/1000).toFixed(0)}K` : `$${v}`} stroke="#4A4A3A" tick={{ fill: "#6A6A5A", fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" width={80} tick={{ fill: "#8A8A7A", fontSize: 11 }} stroke="transparent" />
                  <Tooltip contentStyle={tooltipStyle} formatter={v => [`$${v.toLocaleString()}`, "Price"]} />
                  <Bar dataKey="price" radius={[0, 4, 4, 0]}>
                    {AUCTION_DATA.map((entry, i) => <Cell key={i} fill={entry.price > 400000 ? "#E8A838" : entry.price > 80000 ? "#B87D4B" : "#7C9EB2"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 40 }}>
              <div>
                <SectionTitle sub="Generative AI image tools (2025)">Platform Market Share</SectionTitle>
                <div style={{ height: 260 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={MARKET_SHARE} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} innerRadius={55} paddingAngle={2} stroke="none">
                        {MARKET_SHARE.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} formatter={v => [`${v}%`, "Share"]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
                  {MARKET_SHARE.map(m => (
                    <div key={m.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                      <div style={{ width: 10, height: 10, borderRadius: 2, background: m.color }} />
                      <span style={{ color: "#8A8A7A" }}>{m.name} ({m.value}%)</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <SectionTitle sub="Monthly sales volume collapse">NFT Market Trajectory</SectionTitle>
                <div style={{ height: 260 }}>
                  <ResponsiveContainer>
                    <LineChart data={NFT_TIMELINE} margin={{ left: 10, right: 10, top: 10, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="period" tick={{ fill: "#6A6A5A", fontSize: 10 }} stroke="transparent" />
                      <YAxis tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(0)}K` : v} tick={{ fill: "#6A6A5A", fontSize: 10 }} stroke="transparent" />
                      <Tooltip contentStyle={tooltipStyle} formatter={v => [v.toLocaleString(), "Sales"]} />
                      <Line type="monotone" dataKey="sales" stroke="#E8A838" strokeWidth={2} dot={{ fill: "#E8A838", r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <SectionTitle sub="Established pricing patterns, 2024–2026">Pricing Tiers</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 40 }}>
              {PRICING_TIERS.map(p => (
                <div key={p.tier} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: "rgba(255,255,255,0.02)", borderRadius: 6, borderLeft: `3px solid ${p.color}` }}>
                  <div style={{ width: 180, fontWeight: 600, color: "#D0C8B4", fontSize: 14, flexShrink: 0 }}>{p.tier}</div>
                  <div style={{ width: 140, fontFamily: "'JetBrains Mono', monospace", color: p.color, fontSize: 13, fontWeight: 600, flexShrink: 0 }}>{p.range}</div>
                  <div style={{ fontSize: 12, color: "#7A7A6A" }}>{p.examples}</div>
                </div>
              ))}
            </div>

            <SectionTitle sub="U.S. adults (18-64) using generative AI">Adoption Growth</SectionTitle>
            <div style={{ height: 240 }}>
              <ResponsiveContainer>
                <BarChart data={AI_ADOPTION} margin={{ left: 20, right: 20, top: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="year" tick={{ fill: "#8A8A7A", fontSize: 12 }} stroke="transparent" />
                  <YAxis domain={[0, 60]} tickFormatter={v => `${v}%`} tick={{ fill: "#6A6A5A", fontSize: 11 }} stroke="transparent" />
                  <Tooltip contentStyle={tooltipStyle} formatter={v => [`${v}%`]} />
                  <Legend wrapperStyle={{ fontSize: 12, color: "#8A8A7A" }} />
                  <Bar dataKey="total" name="Total" fill="#E8A838" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="work" name="Work-related" fill="#7C9EB2" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="nonWork" name="Non-work" fill="#B87D4B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ═══ ONTOLOGY ═══ */}
        {activeTab === "ontology" && (
          <div>
            <div style={{ marginBottom: 16, padding: 20, background: "rgba(232,168,56,0.04)", border: "1px solid rgba(232,168,56,0.1)", borderRadius: 8, fontSize: 13, color: "#9A9A8A", lineHeight: 1.6 }}>
              This ontology classifies the ML-in-art ecosystem into structured categories: <strong style={{ color: "#D0C8B4" }}>Entity Types</strong> (who participates), <strong style={{ color: "#D0C8B4" }}>Medium Taxonomy</strong> (how they create), and <strong style={{ color: "#D0C8B4" }}>Market Classification</strong> (how value flows). These terms provide a consistent vocabulary for navigating the field.
            </div>

            {Object.entries(ONTOLOGY).map(([category, items]) => (
              <div key={category} style={{ marginBottom: 32 }}>
                <h3 style={{ fontSize: 18, fontFamily: "'Playfair Display', serif", color: "#F0EDE4", marginBottom: 16, paddingBottom: 8, borderBottom: "1px solid rgba(232,168,56,0.12)" }}>{category}</h3>
                <div style={{ display: "grid", gap: 8 }}>
                  {items.map(item => (
                    <div key={item.term} style={{ display: "grid", gridTemplateColumns: "180px 1fr auto", gap: 16, alignItems: "center", padding: "12px 16px", background: "rgba(255,255,255,0.02)", borderRadius: 6 }}>
                      <div style={{ fontWeight: 600, color: "#E8A838", fontSize: 14, fontFamily: "'JetBrains Mono', monospace" }}>{item.term}</div>
                      <div style={{ fontSize: 13, color: "#8A8A7A" }}>{item.def}</div>
                      <div style={{ fontSize: 11, color: "#5A5A4A", fontFamily: "'JetBrains Mono', monospace", textAlign: "right", whiteSpace: "nowrap" }}>{item.count}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <SectionTitle sub="Fine-tuning approaches used by practitioners">Technical Methods Taxonomy</SectionTitle>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 12 }}>
              {[
                { name: "LoRA", pop: "Most Popular", desc: "Low-Rank Adaptation — modifies ~1% of parameters. File size <100MB. Combinable style modules.", use: "Style/subject adaptation" },
                { name: "DreamBooth", pop: "Subject Focus", desc: "Few-shot learning (5-10 images). ~1,200 training steps. Injects specific subjects/signatures.", use: "Identity/object fidelity" },
                { name: "Textual Inversion", pop: "Lightweight", desc: "Learns new tokens in text-encoder space. Minimal compute overhead.", use: "Rapid style prototyping" },
              ].map(m => (
                <div key={m.name} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 8, padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontSize: 18, fontWeight: 700, color: "#F0EDE4", fontFamily: "'JetBrains Mono', monospace" }}>{m.name}</span>
                    <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 4, background: "rgba(232,168,56,0.1)", color: "#C0A060" }}>{m.pop}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "#8A8A7A", lineHeight: 1.5, marginBottom: 8 }}>{m.desc}</div>
                  <div style={{ fontSize: 11, color: "#5A5A4A", fontFamily: "'JetBrains Mono', monospace" }}>→ {m.use}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 32, padding: 20, background: "rgba(124,158,178,0.06)", border: "1px solid rgba(124,158,178,0.12)", borderRadius: 8, fontSize: 13, color: "#7C9EB2", lineHeight: 1.6 }}>
              <strong>Key Insight:</strong> Technical access ≠ cultural legitimacy. While millions use AI tools, only 50–100 artists achieve institutional recognition — a concentration pattern consistent with all art media historically. The gap is bridged by conceptual rigor, cross-media integration, critical engagement, and sustained participation in discourse.
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "24px 32px", textAlign: "center" }}>
        <div style={{ fontSize: 11, color: "#4A4A3A", fontFamily: "'JetBrains Mono', monospace" }}>
          Compiled January 2026 · 80+ verified sources · Report data: 2024–2026
        </div>
      </div>
    </div>
  );
}
