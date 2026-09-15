# ML Art Dashboard — Machine Learning in Contemporary Art

Live: https://art-ai-market-research.vercel.app/

An ontology-driven reference on ML/AI in contemporary art: artists, galleries, museums, curators, market data, tool landscape, and the legal/policy timeline.

Vite + React 19 + Recharts 3. All content lives in `src/data.js`; `src/App.jsx` is presentation only.

```bash
npm install
npm run dev      # local
npm run build    # → dist/
```

## Editions

- **January 2026** — initial compile (5 tabs, 12 artists).
- **September 15, 2026** — full refresh. Every figure re-verified; ~75 sources listed in the Sources tab.

## What changed in the Sept 2026 refresh

**New tabs:** What Changed (this changelog, in-app), Tools (methods taxonomy + model landscape + hardware), Legal & Policy (current-state summary + 25-event filterable timeline), Sources.

**Overview:** new stat cards, a one-paragraph 2025–26 synthesis, and a 20-row cross-domain "What Changed" chronology (Feb 2025 → Sep 2026). Success factors re-weighted (Critical Engagement up, Scale & Spectacle down; Protocol & Community added).

**Artists:** 12 original profiles corrected (Akten → UCSD not Goldsmiths; Paglen → Pace + Jessica Silverman, Metro Pictures closed 2021; Ridler → Nagel Draxler only; Chung → Fellowship/ARTXCODE; Anadol record $2.35M not $1.38M; Herndon & Dryhurst promoted to Tier 1). Each profile now has a `update` field with its 2025–26 headline. 15 profiles added: Botto, Sasha Stiles, Ai-Da, Jake Elwes, Stephanie Dinkins, Lauren Lee McCarthy, Hito Steyerl, Agnieszka Kurant, Lawrence Lek, Pierre Huyghe, Kate Crawford & Vladan Joler, Beeple, Nouf Aljowaysir, Emi Kusano, Harold Cohen Estate. Taxonomy gained *Autonomous / Agentic* and *Language Art*; tech methods gained In-context Editing, Language Models, Robotics, Biometrics/EEG, Autonomous Agent.

**Ecosystem:** galleries re-rostered (Gazelli now the deepest AI roster; Marian Goodman, Sadie Coles, Esther Schipper, Fellowship, ARTXCODE, SuperRare, Automata added). 20 museums with 2025–26 programs (Dataland opened Jun 2026; Pompidou closed Sep 2025–2030; Jeu de Paume → Schirn survey; SFMOMA/Rijksmuseum Twenthe acquisitions). New "Fairs, Biennials & Prizes" section (Art Basel Zero 10, Ars Electronica 2025/26, Lumen 2025/26, ABS Prize, Venice 2026). Six curators added.

**Market:** auction chart now 13 lots on a log scale incl. Anadol Messi $1.87M (2025), Ai-Da $1.08M, Anadol Riyadh $900K, Botto $351.6K, Beeple $82.5K; Christie's Augmented Intelligence card with buyer demographics and the no-repeat-sale note; the "$13.5B / $142B" market-size figure could not be sourced and was replaced with Market.us $3.2B→$40.4B flagged low-reliability; tool "market share" relabelled as a preference survey and Stable Diffusion added; NFT chart rebuilt on DappRadar art-NFT $ volume; adoption chart extended to May 2026 (61.8%); pricing tiers revised (institutional ceiling $2M+, NFT tier $50–$5K); four sentiment surveys added (Artsy 2026, Art Basel/UBS 2025, Hiscox 2024, Adobe 2025); Art Basel/UBS 2026 and H1 2026 auction-house macro cards.

**Ontology:** Autonomous Agent entity, Protocol/DAO market class, counts updated, Key Insight rewritten.

## Known uncertainties (flagged in-text)

Dataland square footage (25K vs 35K), Ideogram 4.0 licence, Denmark deepfake-law in-force date, Sougwen Chung's current gallery roster, Lumen Prize 2026 winners (not announced as of refresh date).
