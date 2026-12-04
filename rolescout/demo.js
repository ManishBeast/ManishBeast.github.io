(() => {
  const INITIAL_JOBS = [
    { job_id: "JOB-101", title: "Software Engineer Intern — LLM Agents & Semantic Retrieval", company: "VektorHire Labs", location: "Gurugram", work_mode: "onsite", stipend_inr_monthly: 75000, skills: ["Python", "LLMs", "Tool Use", "Structured Outputs", "FastAPI", "Semantic Search", "Ranking"], description: "Ship production LLM agents with tool calling and persistent memory. Build hybrid vector + lexical semantic search, candidate-job ranking, personalization, and automated LLM output quality evaluation pipelines over millions of daily-changing postings.", is_active: true, is_new: false },
    { job_id: "JOB-102", title: "AI Engineering Intern — Autonomous Workflow Agents", company: "FlowPilot AI", location: "Bengaluru", work_mode: "hybrid", stipend_inr_monthly: 65000, skills: ["Python", "LLM Agents", "Prompt Engineering", "JSON Schema", "Browser Automation", "Pytest"], description: "Build tool-using AI task workers that plan multi-step web workflows, verify outputs independently, handle rate-limit fallbacks, and enforce human-in-the-loop approvals.", is_active: true, is_new: false },
    { job_id: "JOB-103", title: "Backend Engineering Intern — High-Throughput APIs", company: "LedgerPulse", location: "Bengaluru", work_mode: "onsite", stipend_inr_monthly: 60000, skills: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Pydantic", "Redis", "Docker"], description: "Design idempotent REST APIs, double-entry transaction ledgers, and background reconciliation workers with clean layered architecture and OpenAPI validation.", is_active: true, is_new: false },
    { job_id: "JOB-104", title: "Search & Ranking Intern — Dense Vector Indexing", company: "FindStack", location: "Gurugram", work_mode: "onsite", stipend_inr_monthly: 70000, skills: ["Python", "FAISS", "Qdrant", "BM25", "Embeddings", "Reranking", "SQL"], description: "Improve Recall@10 and NDCG across real-time document feeds using Reciprocal Rank Fusion, cross-encoder reranking, and incremental index tombstones for daily churn.", is_active: true, is_new: false },
    { job_id: "JOB-105", title: "ML Systems Intern — Model Compression & Serving", company: "EdgeInfer", location: "Hyderabad", work_mode: "hybrid", stipend_inr_monthly: 55000, skills: ["PyTorch", "INT8 Quantization", "Pruning", "Knowledge Distillation", "ONNX", "Python"], description: "Optimize transformer inference latency and memory footprint on CPU/GPU using structured pruning, dynamic INT8 quantization, and student-teacher distillation.", is_active: true, is_new: false },
    { job_id: "JOB-106", title: "Applied AI Intern — LLM Evaluation & Guardrails", company: "EvalForge", location: "Remote", work_mode: "remote", stipend_inr_monthly: 50000, skills: ["Python", "LLM Evaluation", "Structured Outputs", "Pydantic", "Prompting", "FastAPI"], description: "Build automated evaluation harnesses measuring schema adherence, groundedness, hallucination rate, and regression benchmarks for production RAG and agentic apps.", is_active: true, is_new: false },
    { job_id: "JOB-107", title: "Computer Vision & VLM Intern — Geospatial AI", company: "OrbitalSense", location: "Bengaluru", work_mode: "onsite", stipend_inr_monthly: 60000, skills: ["PyTorch", "VLMs", "Qwen2.5-VL", "YOLOv8", "SAM", "GroundingDINO", "OpenCV"], description: "Fine-tune multimodal Vision-Language Models for satellite VQA, oriented bounding-box object grounding, and containerized inference backends.", is_active: true, is_new: false },
    { job_id: "JOB-108", title: "Full-Stack AI Intern — TypeScript & FastAPI", company: "PromptCraft", location: "Gurugram", work_mode: "hybrid", stipend_inr_monthly: 55000, skills: ["TypeScript", "React", "FastAPI", "Python", "PostgreSQL", "LLMs"], description: "Ship user-facing AI copilot features end-to-end across React streaming UIs and FastAPI tool-execution endpoints.", is_active: true, is_new: false },
    { job_id: "JOB-109", title: "Conversational Memory & Personalization Intern", company: "ContextMesh", location: "Remote", work_mode: "remote", stipend_inr_monthly: 65000, skills: ["Python", "LLMs", "Memory", "Personalization", "Vector DB", "SQLite", "FastAPI"], description: "Architect long-term user preference memory and real-time recommendation rerankers for personalized career and learning assistants.", is_active: true, is_new: false },
    { job_id: "JOB-111", title: "RAG Systems Engineer Intern", company: "DocuMind", location: "Bengaluru", work_mode: "onsite", stipend_inr_monthly: 65000, skills: ["Python", "RAG", "Embeddings", "Vector Search", "Chunking", "Evaluation", "FastAPI"], description: "Develop hybrid retrieval pipelines over enterprise PDFs with semantic chunking, citation grounding checks, and latency profiling.", is_active: true, is_new: false },
    { job_id: "JOB-112", title: "C++ Systems & Low-Latency Search Intern", company: "NanoIndex", location: "Hyderabad", work_mode: "onsite", stipend_inr_monthly: 70000, skills: ["C++", "Data Structures", "Algorithms", "HNSW", "Python", "Linux"], description: "Optimize approximate nearest-neighbor vector search kernels and memory-mapped inverted indexes for high-QPS retrieval.", is_active: true, is_new: false },
    { job_id: "JOB-115", title: "AI Agent Reliability & Testing Intern", company: "GuardLoop", location: "Remote", work_mode: "remote", stipend_inr_monthly: 55000, skills: ["Python", "Pytest", "Tool Use", "LLM Evaluation", "JSON Schema"], description: "Write deterministic verifiers, adversarial prompt test suites, and automatic JSON repair wrappers for multi-agent workflows.", is_active: true, is_new: false },
    { job_id: "JOB-118", title: "MLOps & Inference Infrastructure Intern", company: "ServeCloud", location: "Gurugram", work_mode: "hybrid", stipend_inr_monthly: 62000, skills: ["Docker", "Kubernetes", "Python", "FastAPI", "Linux", "Monitoring"], description: "Automate containerized model rollouts, GPU autoscaling, and latency/cost telemetry for production inference clusters.", is_active: true, is_new: false },
    { job_id: "JOB-119", title: "Structured Extraction & Document AI Intern", company: "Parsely AI", location: "Hyderabad", work_mode: "onsite", stipend_inr_monthly: 52000, skills: ["Python", "LLMs", "Pydantic", "OCR", "VLMs", "FastAPI"], description: "Extract validated JSON schemas from invoices, resumes, and contracts using multimodal VLMs and schema-repair retries.", is_active: true, is_new: false }
  ];

  const DAILY_SYNC_UPDATES = [
    { job_id: "JOB-201", title: "Agentic Memory & Tool-Calling Intern (New Today)", company: "SynapseHire", location: "Gurugram", work_mode: "onsite", stipend_inr_monthly: 80000, skills: ["Python", "LLMs", "Tool Use", "Memory", "FastAPI", "Semantic Search"], description: "Fresh daily posting: ship tool-using LLM agents that remember user context across sessions and benchmark output quality.", is_active: true, is_new: true },
    { job_id: "JOB-202", title: "Hybrid Retrieval & Reranking Infra Intern (New Today)", company: "VectorScale", location: "Remote", work_mode: "remote", stipend_inr_monthly: 70000, skills: ["Python", "BM25", "Embeddings", "Reranking", "Qdrant", "Docker"], description: "Fresh daily posting: maintain sub-10ms semantic search indices over millions of daily-changing documents with automated evals.", is_active: true, is_new: true }
  ];

  const CONCEPTS = {
    agent: ["agentic", "tool", "calling", "orchestration", "memory", "autonomous", "agents"],
    agents: ["agentic", "tool", "calling", "orchestration", "memory", "autonomous", "agent"],
    copilot: ["agent", "agents", "assistant", "llm", "tool", "workflow"],
    apis: ["api", "tool", "fastapi", "rest", "endpoints"],
    semantic: ["vector", "embeddings", "retrieval", "similarity", "ranking"],
    search: ["retrieval", "ranking", "bm25", "vector", "index"],
    backend: ["api", "fastapi", "database", "ledger", "sql", "rest"],
    llm: ["language", "prompting", "structured", "evaluation", "inference", "llms"],
    latency: ["speedup", "optimization", "quantization", "pruning", "distillation"],
    eval: ["evaluation", "benchmark", "groundedness", "guardrails", "schema"],
  };

  let jobs = INITIAL_JOBS.map((j) => ({ ...j, skills: [...j.skills] }));
  let dailySynced = false;
  let retrievalMode = "hybrid";
  let selectedJobId = "JOB-101";

  const state = {
    skills: ["Python", "PyTorch", "FastAPI"],
    preferredLocations: [],
    likedSkills: {},
    dismissedIds: new Set(),
    shortlistedIds: new Set(),
    expiredCount: 2,
  };

  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") root.setAttribute("data-theme", savedTheme);
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  const tokenize = (s) => (s.toLowerCase().match(/[a-z0-9\+\#\.]+/g) || []);
  const expand = (tokens) => {
    const out = [...tokens];
    tokens.forEach((t) => { if (CONCEPTS[t]) out.push(...CONCEPTS[t]); });
    return out;
  };

  function rankJobs(query, { location = "", workMode = "", minStipend = 0 } = {}) {
    const activeJobs = jobs.filter((j) => j.is_active);
    const eligible = activeJobs.filter((j) => {
      if (state.dismissedIds.has(j.job_id)) return false;
      if (location && j.location.toLowerCase() !== location.toLowerCase()) return false;
      if (workMode && j.work_mode !== workMode) return false;
      if (minStipend && j.stipend_inr_monthly < minStipend) return false;
      return true;
    });

    const qToks = tokenize(query);
    const qSem = new Set(expand(qToks));
    const candSkills = new Set(state.skills.map((s) => s.toLowerCase()));

    const scored = eligible.map((job) => {
      const docLex = new Set(tokenize(`${job.title} ${job.skills.join(" ")} ${job.description}`));
      const docSem = new Set(expand([...docLex]));

      const lexHits = qToks.filter((t) => docLex.has(t)).length;
      const semHits = [...qSem].filter((t) => docSem.has(t)).length;

      const lexScore = qToks.length ? lexHits / qToks.length : 0;
      const semScore = qSem.size ? semHits / qSem.size : 0;
      const matchedSkills = job.skills.filter((s) => candSkills.has(s.toLowerCase()));
      const missingSkills = job.skills.filter((s) => !candSkills.has(s.toLowerCase()));
      const skillScore = job.skills.length ? matchedSkills.length / job.skills.length : 0;

      let prefBoost = 0;
      if (state.preferredLocations.some((l) => job.location.toLowerCase().includes(l.toLowerCase()))) prefBoost += 0.12;
      const affinity = job.skills.reduce((acc, s) => acc + (state.likedSkills[s.toLowerCase()] || 0), 0);
      prefBoost += Math.min(0.35, 0.08 * affinity);
      if (job.is_new) prefBoost += 0.06;

      return { job, lexScore, semScore, skillScore, prefBoost, matchedSkills, missingSkills };
    });

    const lexOrder = [...scored].sort((a, b) => b.lexScore - a.lexScore);
    const semOrder = [...scored].sort((a, b) => b.semScore - a.semScore);
    const k = 15;

    scored.forEach((item) => {
      const lr = lexOrder.indexOf(item) + 1;
      const sr = semOrder.indexOf(item) + 1;
      const rrf = ((item.lexScore > 0 ? 1 / (k + lr) : 0) + (item.semScore > 0 ? 1 / (k + sr) : 0)) / (2 / (k + 1));
      item.rrfScore = rrf;

      if (retrievalMode === "lexical") {
        item.parts = { rrf: 0, sem: 0, skill: 0, pref: 0 };
        item.finalScore = item.lexScore;
      } else if (retrievalMode === "semantic") {
        item.parts = { rrf: 0, sem: item.semScore, skill: 0, pref: 0 };
        item.finalScore = item.semScore;
      } else {
        item.parts = {
          rrf: 0.56 * rrf,
          sem: 0.18 * item.semScore,
          skill: 0.14 * item.skillScore,
          pref: 0.12 * item.prefBoost,
        };
        item.finalScore = item.parts.rrf + item.parts.sem + item.parts.skill + item.parts.pref;
      }
    });

    return scored.sort((a, b) => b.finalScore - a.finalScore).slice(0, 6);
  }

  function renderScoreChart(results) {
    const chart = document.getElementById("scoreChart");
    chart.textContent = "";
    if (!results.length) return;
    const maxVal = Math.max(0.25, ...results.map((r) => r.finalScore));

    results.slice(0, 5).forEach((r) => {
      const row = document.createElement("div");
      row.className = "bar-row";

      const label = document.createElement("span");
      label.className = "bar-label";
      label.textContent = r.job.job_id;
      label.title = r.job.title;

      const track = document.createElement("div");
      track.className = "bar-track";

      const segs = retrievalMode === "lexical"
        ? [["#38bdf8", r.lexScore]]
        : retrievalMode === "semantic"
          ? [["#818cf8", r.semScore]]
          : [
              ["#38bdf8", r.parts.rrf],
              ["#818cf8", r.parts.sem],
              ["#34d399", r.parts.skill],
              ["#f59e0b", r.parts.pref],
            ];

      segs.forEach(([color, val]) => {
        const seg = document.createElement("div");
        seg.className = "bar-seg";
        seg.style.width = `${Math.max(0, (val / maxVal) * 100).toFixed(1)}%`;
        seg.style.background = color;
        track.appendChild(seg);
      });

      const valEl = document.createElement("span");
      valEl.className = "bar-val";
      valEl.textContent = r.finalScore.toFixed(2);

      row.append(label, track, valEl);
      chart.appendChild(row);
    });
  }

  function renderSkillGraph(results) {
    const box = document.getElementById("skillGraphBox");
    const focusLabel = document.getElementById("graphFocusLabel");
    box.textContent = "";
    if (!results.length) return;

    const topJobs = results.slice(0, 4);
    const activeJob = topJobs.find((r) => r.job.job_id === selectedJobId) || topJobs[0];
    selectedJobId = activeJob.job.job_id;
    focusLabel.textContent = `Inspecting ${activeJob.job.job_id} (${activeJob.matchedSkills.length}/${activeJob.job.skills.length} skills)`;

    const skillPool = Array.from(new Set([
      ...state.skills.slice(0, 4),
      ...activeJob.job.skills.slice(0, 5),
    ])).slice(0, 7);

    const W = 440, H = 225;
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    const skillY = (i) => 22 + i * ((H - 44) / Math.max(1, skillPool.length - 1));
    const jobY = (i) => 36 + i * ((H - 72) / Math.max(1, topJobs.length - 1));

    const candLower = new Set(state.skills.map((s) => s.toLowerCase()));

    // Draw edges first
    topJobs.forEach((r, ji) => {
      const jy = jobY(ji);
      const isSelected = r.job.job_id === selectedJobId;
      skillPool.forEach((sk, si) => {
        const jobHas = r.job.skills.some((js) => js.toLowerCase() === sk.toLowerCase());
        if (!jobHas) return;
        const candHas = candLower.has(sk.toLowerCase());
        const boost = state.likedSkills[sk.toLowerCase()] || 0;

        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", "118");
        line.setAttribute("y1", String(skillY(si)));
        line.setAttribute("x2", "305");
        line.setAttribute("y2", String(jy));
        line.setAttribute("stroke", candHas ? "#34d399" : "#f59e0b");
        line.setAttribute("stroke-opacity", isSelected ? "0.9" : "0.22");
        line.setAttribute("stroke-width", isSelected ? String(Math.min(4, 1.8 + boost * 0.6)) : "1.1");
        svg.appendChild(line);
      });
    });

    // Draw skill nodes (left)
    skillPool.forEach((sk, si) => {
      const y = skillY(si);
      const candHas = candLower.has(sk.toLowerCase());
      const g = document.createElementNS(svgNS, "g");

      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", "8");
      rect.setAttribute("y", String(y - 11));
      rect.setAttribute("width", "110");
      rect.setAttribute("height", "22");
      rect.setAttribute("rx", "6");
      rect.setAttribute("fill", candHas ? "rgba(52, 211, 153, 0.14)" : "rgba(245, 158, 11, 0.12)");
      rect.setAttribute("stroke", candHas ? "#34d399" : "#f59e0b");
      rect.setAttribute("stroke-width", "1");

      const txt = document.createElementNS(svgNS, "text");
      txt.setAttribute("x", "63");
      txt.setAttribute("y", String(y + 4));
      txt.setAttribute("text-anchor", "middle");
      txt.setAttribute("font-size", "10.5");
      txt.setAttribute("font-family", "JetBrains Mono, monospace");
      txt.setAttribute("fill", "currentColor");
      txt.textContent = sk.length > 13 ? sk.slice(0, 12) + "…" : sk;

      g.append(rect, txt);
      svg.appendChild(g);
    });

    // Draw job nodes (right)
    topJobs.forEach((r, ji) => {
      const y = jobY(ji);
      const isSelected = r.job.job_id === selectedJobId;
      const g = document.createElementNS(svgNS, "g");
      g.style.cursor = "pointer";
      g.addEventListener("click", () => {
        selectedJobId = r.job.job_id;
        renderAll();
      });

      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", "305");
      rect.setAttribute("y", String(y - 14));
      rect.setAttribute("width", "127");
      rect.setAttribute("height", "28");
      rect.setAttribute("rx", "7");
      rect.setAttribute("fill", isSelected ? "rgba(56, 189, 248, 0.22)" : "rgba(148, 163, 184, 0.1)");
      rect.setAttribute("stroke", isSelected ? "#38bdf8" : "rgba(148, 163, 184, 0.35)");
      rect.setAttribute("stroke-width", isSelected ? "1.6" : "1");

      const txt = document.createElementNS(svgNS, "text");
      txt.setAttribute("x", "368");
      txt.setAttribute("y", String(y + 4));
      txt.setAttribute("text-anchor", "middle");
      txt.setAttribute("font-size", "10.5");
      txt.setAttribute("font-family", "JetBrains Mono, monospace");
      txt.setAttribute("fill", "currentColor");
      txt.textContent = `${r.job.job_id} (${r.finalScore.toFixed(2)})`;

      g.append(rect, txt);
      svg.appendChild(g);
    });

    box.appendChild(svg);
  }

  function renderAblationChart() {
    const box = document.getElementById("ablationChartBox");
    box.textContent = "";
    const metrics = [
      { label: "Recall@3", lex: 1.0, dense: 1.0, hyb: 1.0 },
      { label: "MRR@5", lex: 0.967, dense: 0.9, hyb: 0.933 },
      { label: "NDCG@5", lex: 0.975, dense: 0.93, hyb: 0.945 },
      { label: "Grounded", lex: 1.0, dense: 1.0, hyb: 1.0 },
    ];

    const W = 440, H = 160;
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    const colors = { lex: "#64748b", dense: "#818cf8", hyb: "#38bdf8" };
    const baseLine = 122;
    const maxBarH = 92;

    metrics.forEach((m, i) => {
      const groupX = 28 + i * 102;
      [["lex", m.lex], ["dense", m.dense], ["hyb", m.hyb]].forEach(([k, val], bi) => {
        const bh = val * maxBarH;
        const bx = groupX + bi * 22;
        const by = baseLine - bh;

        const rect = document.createElementNS(svgNS, "rect");
        rect.setAttribute("x", String(bx));
        rect.setAttribute("y", String(by));
        rect.setAttribute("width", "18");
        rect.setAttribute("height", String(bh));
        rect.setAttribute("rx", "3");
        rect.setAttribute("fill", colors[k]);

        const title = document.createElementNS(svgNS, "title");
        title.textContent = `${m.label} (${k}): ${val.toFixed(3)}`;
        rect.appendChild(title);
        svg.appendChild(rect);
      });

      const lbl = document.createElementNS(svgNS, "text");
      lbl.setAttribute("x", String(groupX + 31));
      lbl.setAttribute("y", "140");
      lbl.setAttribute("text-anchor", "middle");
      lbl.setAttribute("font-size", "10.5");
      lbl.setAttribute("font-family", "JetBrains Mono, monospace");
      lbl.setAttribute("fill", "currentColor");
      lbl.textContent = m.label;
      svg.appendChild(lbl);
    });

    // Legend at bottom
    [["Lexical", "#64748b", 60], ["Dense SVD", "#818cf8", 165], ["Hybrid RRF", "#38bdf8", 290]].forEach(([name, col, x]) => {
      const dot = document.createElementNS(svgNS, "rect");
      dot.setAttribute("x", String(x));
      dot.setAttribute("y", "6");
      dot.setAttribute("width", "10");
      dot.setAttribute("height", "10");
      dot.setAttribute("rx", "2");
      dot.setAttribute("fill", col);
      const t = document.createElementNS(svgNS, "text");
      t.setAttribute("x", String(x + 15));
      t.setAttribute("y", "15");
      t.setAttribute("font-size", "10.5");
      t.setAttribute("fill", "currentColor");
      t.textContent = name;
      svg.append(dot, t);
    });

    box.appendChild(svg);
  }

  function renderMemory() {
    const el = document.getElementById("memoryState");
    el.textContent = "";
    const items = [
      ...state.skills.map((s) => `skill:${s}`),
      ...state.preferredLocations.map((l) => `loc:${l}`),
      ...Object.entries(state.likedSkills).filter(([, v]) => v > 0).map(([k, v]) => `+${k}(${v})`),
      ...[...state.shortlistedIds].map((id) => `saved:${id}`),
      ...[...state.dismissedIds].map((id) => `dismissed:${id}`),
    ];
    if (!items.length) items.push("empty");
    items.forEach((txt) => {
      const span = document.createElement("span");
      span.textContent = txt;
      el.appendChild(span);
    });
  }

  function renderAll() {
    const query = document.getElementById("searchInput").value;
    const location = document.getElementById("locationFilter").value;
    const workMode = document.getElementById("modeFilter").value;
    const minStipend = Number(document.getElementById("stipendFilter").value || 0);
    const results = rankJobs(query, { location, workMode, minStipend });

    document.getElementById("kpiActive").textContent = String(jobs.filter((j) => j.is_active).length);
    document.getElementById("kpiExpired").textContent = String(state.expiredCount);
    document.getElementById("kpiTopJob").textContent = results[0] ? results[0].job.job_id : "None";
    document.getElementById("kpiTopScore").textContent = results[0] ? results[0].finalScore.toFixed(2) : "0.00";

    renderScoreChart(results);
    renderSkillGraph(results);

    const container = document.getElementById("resultsContainer");
    container.textContent = "";
    if (!results.length) {
      const p = document.createElement("p");
      p.className = "job-desc";
      p.textContent = "No active postings matched these filters. Try resetting demo or relaxing filters.";
      container.appendChild(p);
      return;
    }

    results.forEach(({ job, lexScore, semScore, rrfScore, prefBoost, finalScore }) => {
      const card = document.createElement("div");
      card.className = "job-item" + (job.job_id === selectedJobId ? " selected" : "");

      const head = document.createElement("div");
      head.className = "job-head";
      const titleWrap = document.createElement("div");
      const title = document.createElement("div");
      title.className = "job-title";
      title.textContent = `${job.job_id} — ${job.title} `;
      if (job.is_new) {
        const badge = document.createElement("span");
        badge.className = "badge-new";
        badge.textContent = "SYNCED TODAY";
        title.appendChild(badge);
      }
      const sub = document.createElement("div");
      sub.className = "job-sub";
      sub.textContent = `${job.company} • ${job.location} (${job.work_mode}) • ₹${job.stipend_inr_monthly.toLocaleString("en-IN")}/mo`;
      titleWrap.append(title, sub);
      head.appendChild(titleWrap);

      const desc = document.createElement("p");
      desc.className = "job-desc";
      desc.textContent = job.description;

      const scores = document.createElement("div");
      scores.className = "score-bar";
      [
        ["Final", finalScore.toFixed(2)],
        ["RRF", rrfScore.toFixed(2)],
        ["Lexical", lexScore.toFixed(2)],
        ["Semantic", semScore.toFixed(2)],
        ["Personalization", `+${prefBoost.toFixed(2)}`],
      ].forEach(([label, val]) => {
        const pill = document.createElement("span");
        pill.className = "score-pill";
        const strong = document.createElement("strong");
        strong.textContent = val;
        pill.append(`${label}: `, strong);
        scores.appendChild(pill);
      });

      const actions = document.createElement("div");
      actions.className = "job-actions";

      const inspectBtn = document.createElement("button");
      inspectBtn.type = "button";
      inspectBtn.className = "mini-btn" + (job.job_id === selectedJobId ? " active-btn" : "");
      inspectBtn.textContent = job.job_id === selectedJobId ? "Inspecting Graph" : "Inspect Graph";
      inspectBtn.addEventListener("click", () => {
        selectedJobId = job.job_id;
        renderAll();
      });

      const likeBtn = document.createElement("button");
      likeBtn.type = "button";
      likeBtn.className = "mini-btn";
      likeBtn.textContent = "Like (+Boost Skills)";
      likeBtn.addEventListener("click", () => {
        job.skills.forEach((sk) => {
          const k = sk.toLowerCase();
          state.likedSkills[k] = (state.likedSkills[k] || 0) + 1;
        });
        renderMemory();
        renderAll();
      });

      const dismissBtn = document.createElement("button");
      dismissBtn.type = "button";
      dismissBtn.className = "mini-btn";
      dismissBtn.textContent = "Dismiss";
      dismissBtn.addEventListener("click", () => {
        state.dismissedIds.add(job.job_id);
        renderMemory();
        renderAll();
      });

      actions.append(inspectBtn, likeBtn, dismissBtn);
      card.append(head, desc, scores, actions);
      container.appendChild(card);
    });
  }

  function runAgent(prompt) {
    const lower = prompt.toLowerCase();
    const trace = [];
    const jobMatch = prompt.match(/\b(JOB-\d+)\b/i);
    const targetId = jobMatch ? jobMatch[1].toUpperCase() : null;

    const knownSkills = ["python", "fastapi", "pytorch", "llms", "docker", "sql", "semantic search"];
    const extractedSkills = knownSkills.filter((s) => lower.includes(s));
    const locs = ["Gurugram", "Bengaluru", "Hyderabad", "Pune", "Remote"].filter((l) => lower.includes(l.toLowerCase()));

    let intentObj = { intent: "search", search_query: prompt, filters: { locations: locs }, target_job_id: targetId };
    let reply = "";

    if (targetId && (lower.includes("shortlist") || lower.includes("save"))) {
      intentObj = { intent: "shortlist", target_job_id: targetId };
      const job = jobs.find((j) => j.job_id === targetId && j.is_active);
      if (job) {
        state.shortlistedIds.add(targetId);
        job.skills.forEach((s) => { state.likedSkills[s.toLowerCase()] = (state.likedSkills[s.toLowerCase()] || 0) + 1; });
        trace.push({ step: 1, tool: "shortlist_job", args: { job_id: targetId }, status: "VERIFIED_ACTIVE" });
        reply = `Shortlisted ${targetId} (${job.title} @ ${job.company}) and updated skill weights.`;
      }
    } else if (targetId && (lower.includes("gap") || lower.includes("fit"))) {
      intentObj = { intent: "skill_gap", target_job_id: targetId };
      const job = jobs.find((j) => j.job_id === targetId && j.is_active);
      if (job) {
        const candSet = new Set(state.skills.map((s) => s.toLowerCase()));
        const matched = job.skills.filter((s) => candSet.has(s.toLowerCase()));
        const missing = job.skills.filter((s) => !candSet.has(s.toLowerCase()));
        trace.push({ step: 1, tool: "analyze_skill_gap", args: { job_id: targetId, skills: state.skills }, matched, missing });
        reply = `${targetId} skill overlap: ${Math.round((matched.length / job.skills.length) * 100)}%. Matched: ${matched.join(", ") || "none"}. Missing: ${missing.join(", ") || "none"}.`;
      }
    } else {
      let step = 1;
      if (lower.includes("remember") || extractedSkills.length || locs.length) {
        extractedSkills.forEach((sk) => {
          if (!state.skills.some((x) => x.toLowerCase() === sk)) state.skills.push(sk);
        });
        locs.forEach((l) => { if (!state.preferredLocations.includes(l)) state.preferredLocations.push(l); });
        trace.push({ step: step++, tool: "update_candidate_memory", args: { skills: state.skills, preferred_locations: state.preferredLocations } });
      }
      const locFilter = locs[0] || (lower.includes("preferred location") ? state.preferredLocations[0] || "" : "");
      const hits = rankJobs(prompt, { location: locFilter }).slice(0, 3);
      trace.push({ step, tool: "search_jobs", args: { query: prompt, location: locFilter || "any" }, returned_ids: hits.map((h) => h.job.job_id) });
      reply = hits.length
        ? `Grounded top matches: ${hits.map((h) => `${h.job.job_id} (${h.job.company}, score ${h.finalScore.toFixed(2)})`).join(" • ")}`
        : "No active roles matched those constraints.";
    }

    document.getElementById("agentReply").textContent = reply;
    document.getElementById("agentTrace").textContent = JSON.stringify({ structured_intent: intentObj, tool_trace: trace }, null, 2);
    renderMemory();
    renderAll();
  }

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      retrievalMode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderAll();
    });
  });

  document.getElementById("syncFeedBtn").addEventListener("click", (e) => {
    if (dailySynced) return;
    dailySynced = true;
    jobs = [...DAILY_SYNC_UPDATES.map((j) => ({ ...j, skills: [...j.skills] })), ...jobs];
    const exp = jobs.find((j) => j.job_id === "JOB-108");
    if (exp) exp.is_active = false;
    state.expiredCount += 1;
    e.currentTarget.textContent = "Synced Today (+2 Added, JOB-108 Tombstoned)";
    e.currentTarget.disabled = true;
    renderAll();
  });

  document.getElementById("repairTestBtn").addEventListener("click", () => {
    document.getElementById("agentReply").textContent =
      "parse_intent_with_repair recovered a valid StructuredIntent in 1 retry after rejecting an invalid enum.";
    document.getElementById("agentTrace").textContent = JSON.stringify({
      attempt_1_raw: '{"intent": "find_jobs_please", "search_query": "fastapi"}',
      attempt_1_error: "ValidationError: Input should be 'search', 'job_detail', 'skill_gap', 'update_preferences', 'shortlist' or 'clarify'",
      attempt_2_raw: '```json\\n{"intent": "search", "search_query": "FastAPI backend", "filters": {"locations": ["Gurugram"]}}\\n```',
      repaired_valid_schema: { intent: "search", search_query: "FastAPI backend", filters: { locations: ["Gurugram"] }, retries_used: 1 }
    }, null, 2);
  });

  document.getElementById("searchBtn").addEventListener("click", renderAll);
  document.getElementById("searchInput").addEventListener("keydown", (e) => { if (e.key === "Enter") renderAll(); });
  ["locationFilter", "modeFilter", "stipendFilter"].forEach((id) => document.getElementById(id).addEventListener("change", renderAll));

  document.querySelectorAll(".preset-btn:not(.agent-preset)").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("searchInput").value = btn.dataset.q;
      renderAll();
    });
  });

  document.getElementById("agentBtn").addEventListener("click", () => runAgent(document.getElementById("agentInput").value));
  document.querySelectorAll(".agent-preset").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("agentInput").value = btn.dataset.p;
      runAgent(btn.dataset.p);
    });
  });

  document.getElementById("resetMemoryBtn").addEventListener("click", () => {
    jobs = INITIAL_JOBS.map((j) => ({ ...j, skills: [...j.skills] }));
    dailySynced = false;
    retrievalMode = "hybrid";
    selectedJobId = "JOB-101";
    state.skills = ["Python", "PyTorch", "FastAPI"];
    state.preferredLocations = [];
    state.likedSkills = {};
    state.dismissedIds.clear();
    state.shortlistedIds.clear();
    state.expiredCount = 2;

    const syncBtn = document.getElementById("syncFeedBtn");
    syncBtn.textContent = "Simulate Daily Feed Sync (+2 / -1)";
    syncBtn.disabled = false;
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === "hybrid"));

    renderMemory();
    renderAll();
  });

  renderMemory();
  renderAblationChart();
  renderAll();
})();
