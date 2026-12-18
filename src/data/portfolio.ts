export const projects = [
  {
    "slug": "kiwirag",
    "title": "KiwiRAG",
    "category": "Reliable RAG infrastructure",
    "image": "glass",
    "status": "Public repository",
    "summary": "A private knowledge-base platform built around reliable ingestion, hybrid retrieval, grounded generation and evaluation.",
    "url": "https://github.com/HHHAnQi/KiwiRAG",
    "stack": [
      "Java 17",
      "Spring Boot",
      "React",
      "MySQL",
      "Milvus"
    ],
    "sections": [
      [
        "Problem",
        "Knowledge-intensive applications need reliable document ingestion, permission-aware retrieval and traceable answers."
      ],
      [
        "Architecture",
        "The pipeline combines dense and sparse retrieval, RRF, cross-encoder reranking, context budgeting and citation alignment. MySQL is the source of truth; Milvus is a derived index."
      ],
      [
        "Engineering highlights",
        "Asynchronous ingestion uses outbox, queue, leases, checkpoints, retries and dead-letter handling. Classic and experimental agentic paths share retrieval and citation infrastructure."
      ],
      [
        "Evaluation",
        "The repository reports Classic faithfulness 0.885 and recall 0.90; reranking improves faithfulness by 9.2 percentage points in its ablation. Agentic quality is close to Classic but latency is higher, so Classic remains the default."
      ],
      [
        "Limits",
        "Results are repository-reported, not independently reproduced here. Evaluation relies substantially on synthetic extractive ground truth; external GPU reranking and production traffic validation remain limitations."
      ]
    ],
    "evidence": [
      [
        "Claim and evidence matrix",
        "https://github.com/HHHAnQi/KiwiRAG/blob/main/docs/evaluation/CLAIM_EVIDENCE_MATRIX.md"
      ],
      [
        "Architecture",
        "https://github.com/HHHAnQi/KiwiRAG/blob/main/docs/architecture/architecture-diagrams.md"
      ]
    ]
  },
  {
    "slug": "career-planning-buddy",
    "title": "Career Planning Buddy",
    "category": "AI application engineering",
    "image": "wave",
    "status": "Public repository",
    "summary": "An evidence-oriented career coaching workspace connecting materials, plans, daily actions and interview practice.",
    "url": "https://github.com/HHHAnQi/career-planning-buddy",
    "stack": [
      "Python",
      "FastAPI",
      "LangGraph",
      "React",
      "PostgreSQL"
    ],
    "sections": [
      [
        "Problem",
        "Job preparation is often fragmented across resumes, job descriptions, action plans and interview feedback."
      ],
      [
        "Architecture",
        "A React and TypeScript interface connects to FastAPI services and a controlled LangGraph runtime. PostgreSQL stores state, events and retrieval data."
      ],
      [
        "Engineering highlights",
        "Structured output validation, governed tools, bounded repair, durable checkpoints, user confirmation and persisted SSE events support controlled execution."
      ],
      [
        "Evaluation",
        "The repository reports a frozen 90-trial evaluation with an 88.9% hard-gate pass rate and P95 latency of 28.9 seconds. Historical comparisons are not independently reproduced here."
      ],
      [
        "Limits",
        "Local deployment and single-worker operation; no demonstrated large-scale high availability. Individual contribution boundaries are not yet documented on this portfolio."
      ]
    ],
    "evidence": [
      [
        "Frozen evaluation evidence",
        "https://github.com/HHHAnQi/career-planning-buddy/tree/main/backend/evals/releases/v0.3-hardgate-88.9"
      ],
      [
        "Product overview",
        "https://github.com/HHHAnQi/career-planning-buddy/blob/main/docs/overview/product-overview.md"
      ]
    ]
  },
  {
    "slug": "agentrelay",
    "title": "AgentRelay",
    "category": "Multi-agent systems",
    "image": "paper",
    "status": "In development",
    "summary": "An exploration of controlled AI collaboration and orchestration.",
    "stack": [],
    "sections": [
      [
        "Project overview",
        "A work in progress exploring how multiple AI participants can collaborate on complex tasks."
      ],
      [
        "Availability",
        "Detailed implementation and evaluation material is reserved until it can be publicly shared."
      ]
    ],
    "evidence": []
  },
  {
    "slug": "boss-ai",
    "title": "Boss-AI",
    "category": "Collaborative project",
    "image": "sky",
    "status": "Details pending",
    "summary": "A reserved case study for a collaborative AI recruiting project.",
    "stack": [],
    "sections": [
      [
        "Availability",
        "Project materials and individual contribution scope are pending verification. No implementation or performance claims are published here."
      ]
    ],
    "evidence": []
  }
];
export const papers = [
  {
    "slug": "mird",
    "title": "MiRD: Reliable Set-Valued Prediction for Open-Ended Question Answering via Miscoverage Risk Decomposition",
    "venue": "EMNLP 2026 Main",
    "authors": "Anqi Hu, Zijun Jia, Zhiyuan Wang, Bo Fu",
    "role": "First author",
    "summary": "A two-stage approach to reliable answer sets that separates the risk of sampling no admissible answer from the risk of selecting an inadequate set.",
    "url": "https://aclanthology.org/2026.emnlp-main.1948/",
    "pdf": "https://aclanthology.org/2026.emnlp-main.1948.pdf",
    "sections": [
      [
        "Research question",
        "How can open-ended QA prediction sets account for both finite sampling failure and selection failure?"
      ],
      [
        "Approach",
        "The first stage bounds marginal sampling failure in expectation under a fixed budget. The second calibrates selection conditional on successful sampling using scores constructed from the full calibration set."
      ],
      [
        "Evidence",
        "The published paper reports experiments over three open-ended QA datasets and eight models. See the proceedings for the complete guarantees and comparisons."
      ]
    ]
  },
  {
    "slug": "feasibility-aware",
    "title": "Set-Valued Prediction for Large Language Models with Feasibility-Aware Coverage Guarantees",
    "venue": "arXiv preprint · 2026",
    "authors": "Ye Li, Anqi Hu, Yuanchang Ye, Shiyan Tong, Zhiyuan Wang, Bo Fu",
    "role": "Second author",
    "summary": "A framework for constructing prediction sets while accounting for the risk floor imposed by finite sampling.",
    "url": "https://arxiv.org/abs/2603.22966",
    "pdf": "https://arxiv.org/pdf/2603.22966",
    "sections": [
      [
        "Research question",
        "When is the desired coverage of an LLM prediction set statistically feasible?"
      ],
      [
        "Approach",
        "The framework characterizes a minimum achievable risk level and calibrates a selection threshold for feasible risk targets."
      ],
      [
        "Evidence",
        "The preprint reports experiments across six generation tasks and five LLMs. Consult the original paper for assumptions and results."
      ]
    ]
  }
];
