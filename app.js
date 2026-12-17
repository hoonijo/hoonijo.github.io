import { CONTACT, UI_TEXT, PROJECTS, SKILL_PILLARS, CREDENTIALS } from "./data.js";

let lang = localStorage.getItem("bj_portfolio_lang") || "ko";
let theme = localStorage.getItem("bj_portfolio_theme") || "light";
let activeFilter = "all";

/* =========================================================
   Cleanroom-Grade Technical SVG Schematics (6 Flagship Projects)
   ========================================================= */
function renderProjectSvg(svgId) {
  if (svgId === "qdled") {
    return `
      <svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QD-LED TRM thermal metrology schematic">
        <rect x="6" y="6" width="368" height="208" rx="12" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
        <text x="20" y="28" fill="var(--muted)" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">TRM OPTICAL FILTERING · 100 μm QD-LED PIXEL</text>
        <!-- Left: Multilayer Stack -->
        <rect x="22" y="168" width="122" height="16" rx="3" fill="#94a3b8"/>
        <text x="58" y="180" fill="#fff" font-size="9.5" font-weight="700">ITO / Glass</text>
        <rect x="22" y="148" width="122" height="18" rx="3" fill="#3b82f6"/>
        <text x="41" y="160" fill="#fff" font-size="9" font-weight="700">PEDOT:PSS / TFB</text>
        <rect x="22" y="128" width="122" height="18" rx="3" fill="#ef4444"/>
        <text x="38" y="140" fill="#fff" font-size="9.5" font-weight="700">QDs (EL 630 nm)</text>
        <rect x="22" y="108" width="122" height="18" rx="3" fill="#0d9488"/>
        <text x="48" y="120" fill="#fff" font-size="9" font-weight="700">ZnMgO / Al·Ag</text>
        <!-- 470nm blue probe & 600nm+ filter -->
        <rect x="22" y="66" width="122" height="19" rx="5" fill="#1d4ed8" fill-opacity="0.14" stroke="#1d4ed8" stroke-width="1.3"/>
        <text x="34" y="79" fill="var(--primary)" font-size="9.5" font-weight="700">Filter: >600nm Cut</text>
        <line x1="52" y1="42" x2="52" y2="66" stroke="#2563eb" stroke-width="2.2"/>
        <line x1="52" y1="85" x2="52" y2="104" stroke="#2563eb" stroke-width="2.2"/>
        <polygon points="47,100 57,100 52,108" fill="#2563eb"/>
        <text x="60" y="54" fill="var(--primary)" font-size="9.5" font-weight="700">470 nm TRM</text>
        <line x1="112" y1="126" x2="112" y2="88" stroke="#ef4444" stroke-width="2" stroke-dasharray="3 3"/>
        <text x="116" y="102" fill="#ef4444" font-size="8.5" font-weight="700">EL Blocked</text>
        <!-- Right: Before vs After Comparison -->
        <rect x="166" y="46" width="192" height="68" rx="8" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.35)"/>
        <text x="178" y="66" fill="#ef4444" font-size="10" font-weight="700">Before · 617 nm (No Filter)</text>
        <text x="178" y="88" fill="#ef4444" font-size="18" font-weight="800" font-family="JetBrains Mono, monospace">170.83 °C</text>
        <text x="178" y="104" fill="var(--muted)" font-size="9.5">Self-emission interference artifact</text>

        <rect x="166" y="124" width="192" height="72" rx="8" fill="rgba(13,148,136,0.10)" stroke="rgba(13,148,136,0.45)"/>
        <text x="178" y="144" fill="var(--teal)" font-size="10" font-weight="700">After · 470 nm + >600 nm Filter</text>
        <text x="178" y="168" fill="var(--teal)" font-size="20" font-weight="800" font-family="JetBrains Mono, monospace">34.08 °C</text>
        <text x="178" y="185" fill="var(--muted)" font-size="9.5">Peak ΔR/R sensitivity · True Joule map</text>
      </svg>`;
  }

  if (svgId === "microled") {
    return `
      <svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GaN micro-LED cross-section schematic">
        <rect x="6" y="6" width="368" height="188" rx="12" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
        <text x="20" y="28" fill="var(--muted)" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">GaN MICRO-LED FAB · PEALD Al₂O₃ &amp; CD CONTROL</text>
        <!-- n-GaN base -->
        <rect x="26" y="142" width="328" height="32" rx="4" fill="#334155"/>
        <text x="150" y="162" fill="#e2e8f0" font-size="10.5" font-weight="700">n-GaN Substrate</text>
        <!-- MESA + MQW -->
        <polygon points="88,142 104,78 276,78 292,142" fill="#2563eb"/>
        <rect x="102" y="96" width="176" height="12" fill="#38bdf8"/>
        <text x="142" y="105" fill="#0f172a" font-size="8.5" font-weight="800">MQW Active (462 nm)</text>
        <!-- ITO -->
        <rect x="116" y="66" width="148" height="12" rx="2" fill="#0d9488"/>
        <text x="154" y="75" fill="#fff" font-size="8.5" font-weight="700">ITO (RTP 600°C)</text>
        <!-- Conformal PEALD Al2O3 50nm -->
        <polyline points="56,142 88,142 104,78 116,78" fill="none" stroke="#f59e0b" stroke-width="4"/>
        <polyline points="264,78 276,78 292,142 324,142" fill="none" stroke="#f59e0b" stroke-width="4"/>
        <!-- Metal contacts (Lift-off) -->
        <rect x="44" y="128" width="32" height="14" rx="2" fill="#eab308"/>
        <rect x="156" y="50" width="68" height="16" rx="2" fill="#eab308"/>
        <text x="163" y="61" fill="#0f172a" font-size="8.5" font-weight="800">p-Pad (E-beam)</text>
        <text x="45" y="122" fill="var(--amber)" font-size="8.5" font-weight="700">n-Pad</text>
        <!-- Callout badges -->
        <rect x="242" y="38" width="118" height="24" rx="6" fill="var(--teal-soft)"/>
        <text x="250" y="54" fill="var(--teal)" font-size="9.5" font-weight="700">PEB CD: 2.1→0.7μm</text>
        <text x="26" y="54" fill="var(--amber)" font-size="9.5" font-weight="700">PEALD Al₂O₃ 50nm</text>
        <text x="26" y="70" fill="var(--muted)" font-size="9">ICP-RIE 700nm + KOH</text>
      </svg>`;
  }

  if (svgId === "yield") {
    return `
      <svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Python MOCVD wafer yield analysis">
        <rect x="6" y="6" width="368" height="188" rx="12" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
        <text x="20" y="28" fill="var(--muted)" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">PYTHON WAFER YIELD &amp; 30-RUN OLS PIPELINE</text>
        <!-- Healthy Wafer 1-7 -->
        <circle cx="88" cy="112" r="54" fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-width="1.6"/>
        <g fill="#0d9488" fill-opacity="0.82">
          <rect x="60" y="80" width="11" height="11" rx="2"/><rect x="75" y="80" width="11" height="11" rx="2"/><rect x="90" y="80" width="11" height="11" rx="2"/><rect x="105" y="80" width="11" height="11" rx="2"/>
          <rect x="46" y="95" width="11" height="11" rx="2"/><rect x="60" y="95" width="11" height="11" rx="2"/><rect x="75" y="95" width="11" height="11" rx="2"/><rect x="90" y="95" width="11" height="11" rx="2"/><rect x="105" y="95" width="11" height="11" rx="2"/><rect x="119" y="95" width="11" height="11" rx="2"/>
          <rect x="46" y="110" width="11" height="11" rx="2"/><rect x="60" y="110" width="11" height="11" rx="2"/><rect x="75" y="110" width="11" height="11" rx="2"/><rect x="90" y="110" width="11" height="11" rx="2"/><rect x="105" y="110" width="11" height="11" rx="2"/>
          <rect x="60" y="125" width="11" height="11" rx="2"/><rect x="75" y="125" width="11" height="11" rx="2"/><rect x="90" y="125" width="11" height="11" rx="2"/>
        </g>
        <g fill="#ef4444" fill-opacity="0.75">
          <rect x="119" y="110" width="11" height="11" rx="2"/><rect x="105" y="125" width="11" height="11" rx="2"/><rect x="75" y="140" width="11" height="11" rx="2"/>
        </g>
        <text x="45" y="182" fill="var(--teal)" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">W1–7: ~71% Yield</text>
        <!-- OLS Trend Chart -->
        <rect x="164" y="44" width="194" height="118" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
        <text x="174" y="61" fill="var(--text)" font-size="9.5" font-weight="700">30-Run PL Peak OLS (R² = 0.70)</text>
        <line x1="178" y1="142" x2="344" y2="142" stroke="var(--border-strong)" stroke-width="1.2"/>
        <line x1="178" y1="74" x2="178" y2="142" stroke="var(--border-strong)" stroke-width="1.2"/>
        <line x1="184" y1="132" x2="338" y2="88" stroke="#1d4ed8" stroke-width="2.2"/>
        <g fill="#3b82f6">
          <circle cx="192" cy="131" r="3"/><circle cx="212" cy="126" r="3"/><circle cx="232" cy="118" r="3"/>
          <circle cx="254" cy="114" r="3"/><circle cx="276" cy="105" r="3"/><circle cx="298" cy="99" r="3"/><circle cx="318" cy="93" r="3"/>
        </g>
        <!-- Outlier W8 -->
        <circle cx="336" cy="75" r="5" fill="#ef4444"/>
        <text x="270" y="77" fill="#ef4444" font-size="9" font-weight="700">W8 Outlier!</text>
        <text x="166" y="182" fill="#ef4444" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">W8: 641.9nm (0% Yield)</text>
      </svg>`;
  }

  if (svgId === "tft") {
    return `
      <svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IGZO TFT cross-section and transfer curve">
        <rect x="6" y="6" width="368" height="188" rx="12" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
        <text x="20" y="28" fill="var(--muted)" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">IGZO TFT 4-STEP FAB · 4200-SCS TRANSFER I-V</text>
        <!-- Left: TFT Cross-section -->
        <rect x="24" y="144" width="166" height="24" rx="3" fill="#475569"/>
        <text x="66" y="160" fill="#fff" font-size="9.5" font-weight="700">p++ Si / Gate</text>
        <rect x="24" y="122" width="166" height="22" fill="#93c5fd"/>
        <text x="64" y="137" fill="#0f172a" font-size="9.5" font-weight="700">Gate Dielectric</text>
        <rect x="52" y="102" width="110" height="20" rx="2" fill="#0d9488"/>
        <text x="68" y="116" fill="#fff" font-size="9.5" font-weight="700">IGZO Channel</text>
        <rect x="34" y="84" width="44" height="18" rx="2" fill="#eab308"/>
        <rect x="136" y="84" width="44" height="18" rx="2" fill="#eab308"/>
        <text x="41" y="96" fill="#0f172a" font-size="9" font-weight="800">Source</text>
        <text x="145" y="96" fill="#0f172a" font-size="9" font-weight="800">Drain</text>
        <text x="58" y="70" fill="var(--muted)" font-size="9">RF Sputter + Lift-off</text>
        <!-- Right: Log Id-Vg Curve -->
        <rect x="208" y="44" width="150" height="128" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
        <text x="220" y="61" fill="var(--text)" font-size="9.5" font-weight="700">Transfer (Log Id - Vg)</text>
        <line x1="224" y1="154" x2="344" y2="154" stroke="var(--border-strong)" stroke-width="1.2"/>
        <line x1="224" y1="70" x2="224" y2="154" stroke="var(--border-strong)" stroke-width="1.2"/>
        <path d="M 228 148 L 264 146 C 276 144, 282 94, 294 84 L 340 78" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
        <path d="M 228 148 L 268 147 C 282 145, 290 106, 304 96 L 340 90" fill="none" stroke="#0d9488" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="292" y="114" fill="var(--primary)" font-size="8.5" font-weight="700">W/L ↑</text>
        <text x="280" y="166" fill="var(--muted)" font-size="8.5">Vg (V)</text>
      </svg>`;
  }

  if (svgId === "siphta") {
    return `
      <svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IMEC-linked Silicon Photonics XML automation TA">
        <rect x="6" y="6" width="368" height="188" rx="12" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
        <text x="20" y="28" fill="var(--muted)" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">IMEC-LINKED IC-PBL TA · SIPH XML PIPELINE</text>
        <!-- Stage 1: Raw XML -->
        <rect x="20" y="54" width="76" height="58" rx="8" fill="var(--surface-alt)" stroke="#2563eb" stroke-width="1.4"/>
        <text x="32" y="76" fill="var(--primary)" font-size="10" font-weight="800">Wafer XML</text>
        <text x="28" y="92" fill="var(--muted)" font-size="8.5">MZM · Ge-PD</text>
        <text x="31" y="104" fill="var(--muted)" font-size="8">C/O-Band</text>
        <line x1="96" y1="83" x2="116" y2="83" stroke="var(--primary)" stroke-width="2"/>
        <polygon points="113,78 121,83 113,88" fill="var(--primary)"/>
        <!-- Stage 2: Modular Parser + Fitting -->
        <rect x="122" y="46" width="114" height="74" rx="8" fill="rgba(109,40,217,0.09)" stroke="#6d28d9" stroke-width="1.4"/>
        <text x="134" y="66" fill="var(--purple)" font-size="9.5" font-weight="800">Modular Python</text>
        <text x="132" y="82" fill="var(--text)" font-size="8.5">• Parser / Ref-Flat</text>
        <text x="132" y="96" fill="var(--text)" font-size="8.5">• ER · IL · FSR · VπL</text>
        <text x="132" y="110" fill="var(--text)" font-size="8.5">• Ge-PD (R · n Fit)</text>
        <line x1="236" y1="83" x2="256" y2="83" stroke="#0d9488" stroke-width="2"/>
        <polygon points="253,78 261,83 253,88" fill="#0d9488"/>
        <!-- Stage 3: Client Demo -->
        <rect x="262" y="54" width="98" height="58" rx="8" fill="rgba(13,148,136,0.10)" stroke="#0d9488" stroke-width="1.4"/>
        <text x="274" y="75" fill="var(--teal)" font-size="9.5" font-weight="800">Client Demo</text>
        <text x="271" y="90" fill="var(--muted)" font-size="8.5">Wafer Heatmap</text>
        <text x="271" y="103" fill="var(--muted)" font-size="8.5">Jupyter + GitHub</text>
        <!-- Bottom TA Scope Banner -->
        <rect x="20" y="136" width="340" height="40" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
        <text x="32" y="154" fill="var(--text)" font-size="9.5" font-weight="700">Graduate TA · 3 Teams (11 Students) · 42 Weekly Logs</text>
        <text x="32" y="168" fill="var(--muted)" font-size="8.5">Git/GitHub Debugging · Modularity Review · English README &amp; Live Notebook Eval</text>
      </svg>`;
  }

  // Silicon Photonics SiN on Glass PDK + 2.5D EVC + Photo-BCB
  return `
    <svg viewBox="0 0 380 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SiN Photonics on Glass PDK and 2.5D EVC optical packaging">
      <rect x="6" y="6" width="368" height="188" rx="12" fill="var(--surface)" stroke="var(--border)" stroke-width="1.2"/>
      <text x="20" y="28" fill="var(--muted)" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">SiN ON GLASS PDK · 2.5D EVC · gdsfactory / OASIS</text>
      <!-- Substrate & BOX -->
      <rect x="24" y="152" width="332" height="22" rx="3" fill="#334155"/>
      <text x="112" y="167" fill="#e2e8f0" font-size="9.5" font-weight="700">Glass Optical Interposer / MPW Substrate</text>
      <!-- Low-Dk BCB Cladding -->
      <rect x="24" y="84" width="332" height="68" rx="4" fill="#6d28d9" fill-opacity="0.14" stroke="#6d28d9" stroke-dasharray="4 3"/>
      <text x="34" y="99" fill="var(--purple)" font-size="9" font-weight="700">Photo-BCB Cladding (Dk 2.65) · kfactory fill_tiled</text>
      <!-- Tapered SiN Waveguide + 2.5D Evanescent Coupling -->
      <polygon points="34,132 184,126 184,138 34,142" fill="#0d9488"/>
      <polygon points="168,110 344,104 344,120 168,118" fill="#2563eb"/>
      <!-- Glowing optical mode coupling arrows -->
      <line x1="176" y1="126" x2="176" y2="119" stroke="#f59e0b" stroke-width="2.5"/>
      <ellipse cx="176" cy="123" rx="22" ry="9" fill="#f59e0b" fill-opacity="0.28" stroke="#f59e0b" stroke-width="1.2"/>
      <text x="36" y="124" fill="var(--teal)" font-size="9" font-weight="700">GC · EC · WG · MMI</text>
      <text x="202" y="139" fill="var(--primary)" font-size="9" font-weight="700">2.5D EVC Coupler (Δx, Δy Robust)</text>
      <!-- Alignment tolerance pill -->
      <rect x="204" y="42" width="154" height="32" rx="7" fill="var(--primary-soft)"/>
      <text x="214" y="56" fill="var(--primary)" font-size="9" font-weight="700">gdsfactory · KLayout (.oas)</text>
      <text x="214" y="68" fill="var(--muted)" font-size="8.5">28 Merged PRs · KANC MPW</text>
    </svg>`;
}

/* =========================================================
   Main Page Renderer
   ========================================================= */
function applyTheme(next) {
  theme = next;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("bj_portfolio_theme", theme);
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
}

function applyLang(next) {
  lang = next;
  document.documentElement.setAttribute("lang", lang === "ko" ? "ko" : "en");
  localStorage.setItem("bj_portfolio_lang", lang);
  const btn = document.getElementById("lang-toggle");
  if (btn) btn.textContent = lang === "ko" ? "EN" : "KR";
  renderApp();
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove("show"), 2400);
}

function openProjectModal(projectId) {
  const proj = PROJECTS.find((p) => p.id === projectId);
  if (!proj) return;
  const d = proj[lang];
  const modal = document.getElementById("project-modal");
  document.getElementById("modal-tag").textContent = `${d.tag} · ${d.badge}`;
  document.getElementById("modal-title").textContent = d.title;
  document.getElementById("modal-period").textContent = d.period;

  const lbl = lang === "ko"
    ? { s: "S · 상황 (Situation)", t: "T · 과제 (Task)", a: "A · 실행 (Action)", r: "R · 정량 성과 (Result)", sp: "핵심 공정 · 계측 스펙" }
    : { s: "S · Situation", t: "T · Task", a: "A · Action", r: "R · Quantitative Result", sp: "Technical Process & Metrology Specs" };

  document.getElementById("modal-body").innerHTML = `
    <div class="project-visual" style="border:1px solid var(--border);border-radius:12px">${renderProjectSvg(proj.svgId)}</div>
    <div class="impact-strip">${d.impacts.map((m) => `<span class="impact-chip">✓ ${m}</span>`).join("")}</div>
    <div class="star-grid">
      <div class="star-box"><strong>${lbl.s}</strong><p>${d.star.S}</p></div>
      <div class="star-box"><strong>${lbl.t}</strong><p>${d.star.T}</p></div>
      <div class="star-box"><strong>${lbl.a}</strong><p>${d.star.A}</p></div>
      <div class="star-box"><strong>${lbl.r}</strong><p>${d.star.R}</p></div>
    </div>
    <div class="card" style="padding:16px">
      <strong style="font-size:13.5px;color:var(--primary)">${lbl.sp}</strong>
      <ul class="detail-list">
        ${d.specs.map((s) => `<li>${s}</li>`).join("")}
      </ul>
    </div>
    <div class="tool-row">${d.tools.map((tool) => `<span class="tool-tag">${tool}</span>`).join("")}</div>
  `;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

function renderProjectsHtml() {
  const t = UI_TEXT[lang];
  const filtered = activeFilter === "all" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return filtered
    .map((p) => {
      const d = p[lang];
      const isFeat = p.featured && activeFilter === "all";
      return `
      <article class="project-card ${isFeat ? "featured" : ""}">
        <div class="project-visual">${renderProjectSvg(p.svgId)}</div>
        <div class="project-content">
          <div class="card-meta-row">
            <span class="pill-tag">${d.tag}</span>
            <span class="pill-award">${d.badge}</span>
          </div>
          <h3>${d.title}</h3>
          <p class="period-line">${d.period}</p>
          <p class="project-summary">${d.summary}</p>
          <div class="impact-strip">
            ${d.impacts.map((m) => `<span class="impact-chip">${m}</span>`).join("")}
          </div>
          <div class="tool-row">
            ${d.tools.map((tool) => `<span class="tool-tag">${tool}</span>`).join("")}
          </div>
          <div class="card-footer-act">
            <button type="button" class="text-btn" data-open-project="${p.id}">${t.btnDeepDive}</button>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function renderApp() {
  const t = UI_TEXT[lang];
  const skills = SKILL_PILLARS[lang];
  const cred = CREDENTIALS[lang];

  // Update header i18n text
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  const root = document.getElementById("app-root");
  root.innerHTML = `
    <section class="hero" id="overview">
      <div class="container">
        <div class="hero-panel">
          <div class="eyebrow-pill"><span class="dot-live"></span> ${t.eyebrow}</div>
          <p class="mono" style="margin:0 0 6px;font-size:13.5px;color:var(--primary);font-weight:700">${t.nameLine}</p>
          <h1>${t.headline}</h1>
          <p class="hero-lead">${t.lead}</p>
          <div class="hero-tags">
            ${t.focusChips.map((c) => `<span class="focus-chip">${c}</span>`).join("")}
          </div>
          <div class="hero-cta print-hide">
            <a href="#projects" class="btn-primary">${t.ctaProjects} ↓</a>
            <button type="button" class="btn-outline" id="hero-copy-email">✉ ${t.ctaEmail} (${CONTACT.email})</button>
            <a href="${CONTACT.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline">GitHub ↗</a>
          </div>
        </div>

        <div class="kpi-grid">
          ${t.kpis
            .map(
              (k) => `
            <div class="kpi-card">
              <div class="kpi-num">${k.num}</div>
              <div class="kpi-label">${k.label}</div>
              <div class="kpi-sub">${k.sub}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" id="projects">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">${t.secProjectsKicker}</span>
            <h2>${t.secProjectsTitle}</h2>
            <p class="section-desc">${t.secProjectsDesc}</p>
          </div>
          <div class="filter-tabs print-hide" id="project-filters">
            <button type="button" class="tab-btn ${activeFilter === "all" ? "active" : ""}" data-filter="all">${t.filterAll}</button>
            <button type="button" class="tab-btn ${activeFilter === "optics" ? "active" : ""}" data-filter="optics">${t.filterOptics}</button>
            <button type="button" class="tab-btn ${activeFilter === "process" ? "active" : ""}" data-filter="process">${t.filterProcess}</button>
            <button type="button" class="tab-btn ${activeFilter === "data" ? "active" : ""}" data-filter="data">${t.filterData}</button>
          </div>
        </div>
        <div class="projects-grid" id="projects-grid">
          ${renderProjectsHtml()}
        </div>
      </div>
    </section>

    <section class="section" id="skills">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">${t.secSkillsKicker}</span>
            <h2>${t.secSkillsTitle}</h2>
            <p class="section-desc">${t.secSkillsDesc}</p>
          </div>
        </div>
        <div class="grid-4">
          ${skills
            .map(
              (sk) => `
            <div class="card skill-card" style="border-top-color:${sk.color}">
              <h3>${sk.title}</h3>
              <ul class="skill-list">
                ${sk.items.map((it) => `<li>${it}</li>`).join("")}
              </ul>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section" id="credentials">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-kicker">${t.secCredKicker}</span>
            <h2>${t.secCredTitle}</h2>
            <p class="section-desc">${t.secCredDesc}</p>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 style="margin:0">${t.eduTitle}</h3>
            <div class="timeline">
              ${cred.education
                .map(
                  (ed) => `
                <div class="tl-item">
                  <div class="tl-date">${ed.period}</div>
                  <div class="tl-title">${ed.title}</div>
                  <div class="tl-desc">${ed.desc}</div>
                </div>`
                )
                .join("")}
            </div>

            <h3 style="margin:24px 0 0">${t.confTitle}</h3>
            <div class="timeline">
              ${cred.conferences
                .map(
                  (cf) => `
                <div class="tl-item">
                  <div class="tl-date">${cf.period}</div>
                  <div class="tl-title">${cf.title}</div>
                  <div class="tl-desc">${cf.desc}</div>
                </div>`
                )
                .join("")}
            </div>

            <h3 style="margin:24px 0 0">${t.awardTitle}</h3>
            <div class="timeline">
              ${cred.awards
                .map(
                  (aw) => `
                <div class="tl-item">
                  <div class="tl-date">${aw.period}</div>
                  <div class="tl-title">${aw.title}</div>
                  <div class="tl-desc">${aw.desc}</div>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="card">
            <h3 style="margin:0">${t.certTitle}</h3>
            <div class="timeline">
              ${cred.certs
                .map(
                  (ct) => `
                <div class="tl-item">
                  <div class="tl-date">${ct.period}</div>
                  <div class="tl-title">${ct.title}</div>
                  <div class="tl-desc">${ct.desc}</div>
                </div>`
                )
                .join("")}
            </div>

            <h3 style="margin:24px 0 0">${t.trainTitle}</h3>
            <div class="timeline">
              ${cred.trainings
                .map(
                  (tr) => `
                <div class="tl-item">
                  <div class="tl-date">${tr.period}</div>
                  <div class="tl-title">${tr.title}</div>
                  <div class="tl-desc">${tr.desc}</div>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>

        <div class="story-callout">
          <strong>${t.storyTitle}</strong>
          ${t.storyBody}
        </div>

        <div class="card" style="margin-top:18px;padding:20px">
          <h3 style="margin:0 0 12px">${t.cwTitle}</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>${t.cwHeaders.map((h) => `<th>${h}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${cred.coursework
                  .map(
                    (cw) => `
                  <tr>
                    <td><span class="tool-tag">${cw.term}</span></td>
                    <td><strong>${cw.name}</strong></td>
                    <td class="muted" style="white-space:nowrap">${cw.type}</td>
                    <td>${cw.desc}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="contact">
      <div class="container">
        <div class="contact-card">
          <div>
            <h2>${t.contactTitle}</h2>
            <p>${t.contactDesc}</p>
          </div>
          <div class="contact-actions print-hide">
            <button type="button" class="btn-primary" id="footer-copy-email">✉ ${CONTACT.email}</button>
            <a href="${CONTACT.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline">${CONTACT.githubHandle} ↗</a>
            <button type="button" class="btn-outline" id="footer-print-btn">${t.ctaPdf}</button>
          </div>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="container">${t.footerNote}</div>
    </footer>
  `;

  // Bind dynamic events
  const copyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(CONTACT.email).catch(() => {});
    }
    showToast(`${t.toastCopied}${CONTACT.email}`);
  };
  document.getElementById("hero-copy-email")?.addEventListener("click", copyEmail);
  document.getElementById("footer-copy-email")?.addEventListener("click", copyEmail);
  document.getElementById("footer-print-btn")?.addEventListener("click", () => window.print());

  document.getElementById("project-filters")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    document.querySelectorAll("#project-filters .tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.filter === activeFilter));
    document.getElementById("projects-grid").innerHTML = renderProjectsHtml();
    bindProjectModalButtons();
  });

  bindProjectModalButtons();
}

function bindProjectModalButtons() {
  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
  });
}

window.addEventListener("DOMContentLoaded", () => {
  applyTheme(theme);
  applyLang(lang);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(theme === "dark" ? "light" : "dark");
  });
  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLang(lang === "ko" ? "en" : "ko");
  });
  document.getElementById("print-btn").addEventListener("click", () => window.print());

  document.getElementById("modal-close").addEventListener("click", closeProjectModal);
  document.getElementById("project-modal").addEventListener("click", (e) => {
    if (e.target.id === "project-modal") closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
});
