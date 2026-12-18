export interface Project {slug:string;title:string;category:string;image:string;summary:string;url?:string;stack:string[];highlights:string[];sections:string[][];evidence:string[][]}
export const projects: Project[] = [
  {
    "slug": "agentrelay",
    "title": "AgentRelay",
    "category": "Agent infrastructure",
    "image": "glass",
    "summary": "A collaboration workspace for heterogeneous AI agents, with durable orchestration, execution control and verifiable delivery.",
    "stack": [
      "Python",
      "FastAPI",
      "asyncio",
      "SQLite",
      "React"
    ],
    "highlights": [
      "Durable orchestration",
      "Execution runtime",
      "Adapter interfaces"
    ],
    "sections": [
      [
        "Product experience",
        "Assemble a team of AI participants, delegate complex work, inspect their progress, intervene when needed and review the resulting artifacts."
      ],
      [
        "System design",
        "The product architecture separates collaboration and orchestration from execution. A shared control plane coordinates task dependencies, execution budgets, adapter capabilities and persistent task state."
      ],
      [
        "Engineering focus",
        "Deterministic state transitions, idempotent dispatch, bounded concurrency, explicit cancellation and recovery semantics, and evidence-backed task acceptance."
      ]
    ],
    "evidence": []
  },
  {
    "slug": "kiwirag",
    "title": "KiwiRAG",
    "category": "Reliable RAG infrastructure",
    "image": "wave",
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
        "Product experience",
        "Search and discuss private knowledge with traceable citations, document management and a retrieval chain that can be inspected."
      ],
      [
        "System design",
        "The retrieval and generation pipeline is separated from asynchronous document ingestion. MySQL owns business state and permissions while Milvus serves a derived retrieval index."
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
    ],
    "highlights": [
      "Hybrid retrieval",
      "Durable ingestion",
      "Evaluation"
    ]
  },
  {
    "slug": "career-planning-buddy",
    "title": "Career Planning Buddy",
    "category": "AI application engineering",
    "image": "paper",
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
        "Product experience",
        "Turn career goals into actionable plans, connect resume and job evidence, practice interviews and revise plans based on feedback."
      ],
      [
        "System design",
        "A React interface connects to FastAPI application services and a controlled LangGraph runtime. PostgreSQL stores durable state, events and retrieval data."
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
    ],
    "highlights": [
      "Agent harness",
      "Persistent context",
      "Quality gates"
    ]
  },
  {
    "slug": "boss-ai",
    "title": "Boss-AI",
    "category": "AI recruiting workspace",
    "image": "sky",
    "summary": "A recruiting workspace designed to connect structured hiring workflows, evidence-linked materials and AI-assisted collaboration.",
    "stack": [
      "TypeScript",
      "React",
      "PostgreSQL",
      "BullMQ"
    ],
    "highlights": [
      "Domain architecture",
      "Multi-tenant design",
      "Workflow coordination"
    ],
    "sections": [
      [
        "Product experience",
        "Unify job requirements, candidate materials, interview coordination and human feedback within one recruitment workspace."
      ],
      [
        "Product architecture",
        "The design separates job requirements, candidate records and individual applications. A shared application layer connects editing, workflow commands and AI-assisted drafts; authorized people retain control over hiring decisions."
      ],
      [
        "Engineering focus",
        "Tenant-aware access, versioned business records, traceable source materials, asynchronous operations and auditable human approval are core architectural priorities."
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
export const researchThemes = [
  {
    "title": "Reliable LLM prediction",
    "summary": "Statistical guarantees for set-valued answers under finite sampling and semantic acceptance criteria.",
    "tags": [
      "Conformal prediction",
      "Risk decomposition"
    ]
  },
  {
    "title": "Reliability measurement",
    "summary": "Understanding how evaluation choices and aggregation configurations affect answer correctness and system reliability.",
    "tags": [
      "LLM evaluation",
      "System measurement"
    ]
  },
  {
    "title": "Efficient uncertainty-aware QA",
    "summary": "Studying the relationship between scoring, calibrated set construction and computational efficiency.",
    "tags": [
      "Calibration",
      "Efficiency"
    ]
  }
];
