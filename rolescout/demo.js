(() => {
  const JOBS = [
    { job_id: "JOB-101", title: "Software Engineer Intern — LLM Agents & Semantic Retrieval", company: "VektorHire Labs", location: "Gurugram", work_mode: "onsite", role_type: "intern", stipend_inr_monthly: 75000, skills: ["Python", "LLMs", "Tool Use", "Structured Outputs", "FastAPI", "Semantic Search", "Ranking"], description: "Ship production LLM agents with tool calling and persistent memory. Build hybrid vector + lexical semantic search, candidate-job ranking, personalization, and automated LLM output quality evaluation pipelines over millions of daily-changing postings.", posted_at: "2026-12-03", is_active: true },
    { job_id: "JOB-102", title: "AI Engineering Intern — Autonomous Workflow Agents", company: "FlowPilot AI", location: "Bengaluru", work_mode: "hybrid", role_type: "intern", stipend_inr_monthly: 65000, skills: ["Python", "LLM Agents", "Prompt Engineering", "JSON Schema", "Browser Automation", "Pytest"], description: "Build tool-using AI task workers that plan multi-step web workflows, verify outputs independently, handle rate-limit fallbacks, and enforce human-in-the-loop approvals.", posted_at: "2026-12-02", is_active: true },
    { job_id: "JOB-103", title: "Backend Engineering Intern — High-Throughput APIs", company: "LedgerPulse", location: "Bengaluru", work_mode: "onsite", role_type: "intern", stipend_inr_monthly: 60000, skills: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Pydantic", "Redis", "Docker"], description: "Design idempotent REST APIs, double-entry transaction ledgers, and background reconciliation workers with clean layered architecture and OpenAPI validation.", posted_at: "2026-12-01", is_active: true },
    { job_id: "JOB-104", title: "Search & Ranking Intern — Dense Vector Indexing", company: "FindStack", location: "Gurugram", work_mode: "onsite", role_type: "intern", stipend_inr_monthly: 70000, skills: ["Python", "FAISS", "Qdrant", "BM25", "Embeddings", "Reranking", "SQL"], description: "Improve Recall@10 and NDCG across real-time document feeds using Reciprocal Rank Fusion, cross-encoder reranking, and incremental index tombstones for daily churn.", posted_at: "2026-12-04", is_active: true },
    { job_id: "JOB-105", title: "ML Systems Intern — Model Compression & Serving", company: "EdgeInfer", location: "Hyderabad", work_mode: "hybrid", role_type: "intern", stipend_inr_monthly: 55000, skills: ["PyTorch", "INT8 Quantization", "Pruning", "Knowledge Distillation", "ONNX", "Python"], description: "Optimize transformer inference latency and memory footprint on CPU/GPU using structured pruning, dynamic INT8 quantization, and student-teacher distillation.", posted_at: "2026-11-29", is_active: true },
    { job_id: "JOB-106", title: "Applied AI Intern — LLM Evaluation & Guardrails", company: "EvalForge", location: "Remote", work_mode: "remote", role_type: "intern", stipend_inr_monthly: 50000, skills: ["Python", "LLM Evaluation", "Structured Outputs", "Pydantic", "Prompting", "FastAPI"], description: "Build automated evaluation harnesses measuring schema adherence, groundedness, hallucination rate, and regression benchmarks for production RAG and agentic apps.", posted_at: "2026-12-03", is_active: true },
    { job_id: "JOB-107", title: "Computer Vision & VLM Intern — Geospatial AI", company: "OrbitalSense", location: "Bengaluru", work_mode: "onsite", role_type: "intern", stipend_inr_monthly: 60000, skills: ["PyTorch", "VLMs", "Qwen2.5-VL", "YOLOv8", "SAM", "GroundingDINO", "OpenCV"], description: "Fine-tune multimodal Vision-Language Models for satellite VQA, oriented bounding-box object grounding, and containerized inference backends.", posted_at: "2026-11-26", is_active: true },
    { job_id: "JOB-108", title: "Full-Stack AI Intern — TypeScript & FastAPI", company: "PromptCraft", location: "Gurugram", work_mode: "hybrid", role_type: "intern", stipend_inr_monthly: 55000, skills: ["TypeScript", "React", "FastAPI", "Python", "PostgreSQL", "LLMs"], description: "Ship user-facing AI copilot features end-to-end across React streaming UIs and FastAPI tool-execution endpoints.", posted_at: "2026-11-30", is_active: true },
    { job_id: "JOB-109", title: "Conversational Memory & Personalization Intern", company: "ContextMesh", location: "Remote", work_mode: "remote", role_type: "intern", stipend_inr_monthly: 65000, skills: ["Python", "LLMs", "Memory", "Personalization", "Vector DB", "SQLite", "FastAPI"], description: "Architect long-term user preference memory and real-time recommendation rerankers for personalized career and learning assistants.", posted_at: "2026-12-02", is_active: true },
    { job_id: "JOB-111", title: "RAG Systems Engineer Intern", company: "DocuMind", location: "Bengaluru", work_mode: "onsite", role_type: "intern", stipend_inr_monthly: 65000, skills: ["Python", "RAG", "Embeddings", "Vector Search", "Chunking", "Evaluation", "FastAPI"], description: "Develop hybrid retrieval pipelines over enterprise PDFs with semantic chunking, citation grounding checks, and latency profiling.", posted_at: "2026-12-01", is_active: true },
    { job_id: "JOB-112", title: "C++ Systems & Low-Latency Search Intern", company: "NanoIndex", location: "Hyderabad", work_mode: "onsite", role_type: "intern", stipend_inr_monthly: 70000, skills: ["C++", "Data Structures", "Algorithms", "HNSW", "Python", "Linux"], description: "Optimize approximate nearest-neighbor vector search kernels and memory-mapped inverted indexes for high-QPS retrieval.", posted_at: "2026-11-28", is_active: true },
    { job_id: "JOB-115", title: "AI Agent Reliability & Testing Intern", company: "GuardLoop", location: "Remote", work_mode: "remote", role_type: "intern", stipend_inr_monthly: 55000, skills: ["Python", "Pytest", "Tool Use", "LLM Evaluation", "JSON Schema"], description: "Write deterministic verifiers, adversarial prompt test suites, and automatic JSON repair wrappers for multi-agent workflows.", posted_at: "2026-12-03", is_active: true },
    { job_id: "JOB-118", title: "MLOps & Inference Infrastructure Intern", company: "ServeCloud", location: "Gurugram", work_mode: "hybrid", role_type: "intern", stipend_inr_monthly: 62000, skills: ["Docker", "Kubernetes", "Python", "FastAPI", "Linux", "Monitoring"], description: "Automate containerized model rollouts, GPU autoscaling, and latency/cost telemetry for production inference clusters.", posted_at: "2026-11-25", is_active: true },
    { job_id: "JOB-119", title: "Structured Extraction & Document AI Intern", company: "Parsely AI", location: "Hyderabad", work_mode: "onsite", role_type: "intern", stipend_inr_monthly: 52000, skills: ["Python", "LLMs", "Pydantic", "OCR", "VLMs", "FastAPI"], description: "Extract validated JSON schemas from invoices, resumes, and contracts using multimodal VLMs and schema-repair retries.", posted_at: "2026-12-01", is_active: true }
  ];

  const CONCEPTS = {
    agent: ["agentic", "tool", "calling", "orchestration", "memory", "autonomous"],
    agents: ["agentic", "tool", "calling", "orchestration", "memory", "autonomous"],
    semantic: ["vector", "embeddings", "retrieval", "similarity", "ranking"],
    search: ["retrieval", "ranking", "bm25", "vector", "index"],
    backend: ["api", "fastapi", "database", "ledger", "sql", "rest"],
    llm: ["language", "prompting", "structured", "evaluation", "inference"],
    latency: ["speedup", "optimization", "quantization", "pruning", "distillation"],
    eval: ["evaluation", "benchmark", "groundedness", "guardrails", "schema"],
  };

  const state = {
    skills: ["Python", "PyTorch", "FastAPI"],
    preferredLocations: [],
    likedSkills: {},
    dismissedIds: new Set(),
    shortlistedIds: new Set(),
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
    const eligible = JOBS.filter((j) => {
      if (!j.is_active || state.dismissedIds.has(j.job_id)) return false;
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
      const skillScore = job.skills.length ? matchedSkills.length / job.skills.length : 0;

      let prefBoost = 0;
      if (state.preferredLocations.some((l) => job.location.toLowerCase().includes(l.toLowerCase()))) prefBoost += 0.12;
      const affinity = job.skills.reduce((acc, s) => acc + (state.likedSkills[s.toLowerCase()] || 0), 0);
      prefBoost += Math.min(0.35, 0.08 * affinity);

      return { job, lexScore, semScore, skillScore, prefBoost, matchedSkills };
    });

    const lexOrder = [...scored].sort((a, b) => b.lexScore - a.lexScore);
    const semOrder = [...scored].sort((a, b) => b.semScore - a.semScore);
    const k = 15;

    scored.forEach((item) => {
      const lr = lexOrder.indexOf(item) + 1;
      const sr = semOrder.indexOf(item) + 1;
      const rrf = ((item.lexScore > 0 ? 1 / (k + lr) : 0) + (item.semScore > 0 ? 1 / (k + sr) : 0)) / (2 / (k + 1));
      item.rrfScore = rrf;
      item.finalScore = 0.56 * rrf + 0.18 * item.semScore + 0.14 * item.skillScore + 0.12 * item.prefBoost;
    });

    return scored.sort((a, b) => b.finalScore - a.finalScore).slice(0, 6);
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

  function renderResults() {
    const query = document.getElementById("searchInput").value;
    const location = document.getElementById("locationFilter").value;
    const workMode = document.getElementById("modeFilter").value;
    const minStipend = Number(document.getElementById("stipendFilter").value || 0);
    const results = rankJobs(query, { location, workMode, minStipend });
    const container = document.getElementById("resultsContainer");
    container.textContent = "";

    if (!results.length) {
      const p = document.createElement("p");
      p.className = "job-desc";
      p.textContent = "No active postings matched these filters. Try resetting memory or relaxing filters.";
      container.appendChild(p);
      return;
    }

    results.forEach(({ job, lexScore, semScore, rrfScore, prefBoost, finalScore }) => {
      const card = document.createElement("div");
      card.className = "job-item";

      const head = document.createElement("div");
      head.className = "job-head";
      const titleWrap = document.createElement("div");
      const title = document.createElement("div");
      title.className = "job-title";
      title.textContent = `${job.job_id} — ${job.title}`;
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
        pill.innerHTML = `${label}: <strong>${val}</strong>`;
        scores.appendChild(pill);
      });

      const actions = document.createElement("div");
      actions.className = "job-actions";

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
        renderResults();
      });

      const dismissBtn = document.createElement("button");
      dismissBtn.type = "button";
      dismissBtn.className = "mini-btn";
      dismissBtn.textContent = "Dismiss";
      dismissBtn.addEventListener("click", () => {
        state.dismissedIds.add(job.job_id);
        renderMemory();
        renderResults();
      });

      actions.append(likeBtn, dismissBtn);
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
      const job = JOBS.find((j) => j.job_id === targetId);
      if (job) {
        state.shortlistedIds.add(targetId);
        job.skills.forEach((s) => { state.likedSkills[s.toLowerCase()] = (state.likedSkills[s.toLowerCase()] || 0) + 1; });
        trace.push({ step: 1, tool: "shortlist_job", args: { job_id: targetId }, status: "VERIFIED_ACTIVE" });
        reply = `Shortlisted ${targetId} (${job.title} @ ${job.company}) and updated skill weights.`;
      }
    } else if (targetId && (lower.includes("gap") || lower.includes("fit"))) {
      intentObj = { intent: "skill_gap", target_job_id: targetId };
      const job = JOBS.find((j) => j.job_id === targetId);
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
    renderResults();
  }

  document.getElementById("searchBtn").addEventListener("click", renderResults);
  document.getElementById("searchInput").addEventListener("keydown", (e) => { if (e.key === "Enter") renderResults(); });
  ["locationFilter", "modeFilter", "stipendFilter"].forEach((id) => document.getElementById(id).addEventListener("change", renderResults));

  document.querySelectorAll(".preset-btn:not(.agent-preset)").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("searchInput").value = btn.dataset.q;
      renderResults();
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
    state.skills = ["Python", "PyTorch", "FastAPI"];
    state.preferredLocations = [];
    state.likedSkills = {};
    state.dismissedIds.clear();
    state.shortlistedIds.clear();
    renderMemory();
    renderResults();
  });

  renderMemory();
  renderResults();
})();
