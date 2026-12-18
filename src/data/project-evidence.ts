export interface Evidence {headline:string;metrics:string[][];flows:{title:string;steps:string[];note:string}[];decisions:string[][];sources:string[][];gallery:string[][]}
export const projectEvidence: Record<string,Evidence> = {
  "kiwirag": {
    "headline": "Reliability is a pipeline property.",
    "metrics": [
      [
        "0.885",
        "Faithfulness",
        "Single run · frozen 80-question set"
      ],
      [
        "0.90",
        "Recall",
        "Reported baseline; extractive subset"
      ],
      [
        "+9.2 pp",
        "Faithfulness lift",
        "100-question rerank ablation"
      ],
      [
        "3/3",
        "Fault injection cases",
        "Local Docker environment"
      ]
    ],
    "flows": [
      {
        "title": "Online retrieval and generation",
        "steps": [
          "Query",
          "Dense + sparse retrieval",
          "RRF + permission check",
          "Optional reranking",
          "Context budget",
          "Grounded answer + trace"
        ],
        "note": "MySQL is the source of truth; Milvus is a derived index."
      },
      {
        "title": "Durable document ingestion",
        "steps": [
          "Upload + SHA256",
          "Persistent outbox",
          "RocketMQ",
          "Lease + parser",
          "Checkpoint + index"
        ],
        "note": "Retryable failure returns to pending; exhausted retries are cancelled."
      }
    ],
    "decisions": [
      [
        "Permission before generation",
        "Tenant and readable-document scope constrain retrieval. An empty scope short-circuits retrieval."
      ],
      [
        "Wide retrieval, narrow reranking",
        "Optional reranking expands the candidate pool and reduces it to the requested result size."
      ],
      [
        "Recovery rather than silent loss",
        "ParseTaskService enforces state transitions, records attempts and checkpoints, and schedules delayed retry."
      ],
      [
        "Complexity must earn its place",
        "Agentic versus Classic correctness differed by −0.2 pp, not statistically significant, on 46 paired questions; mean latency was about 2.8×. Classic remains the default."
      ]
    ],
    "sources": [
      [
        "RetrieveService.java",
        "https://github.com/HHHAnQi/KiwiRAG/blob/547ae3cd87ef8917a7ba4de071a896523ac81974/platform-bootstrap/src/main/java/com/xxx/ragdoc/application/chat/RetrieveService.java"
      ],
      [
        "ParseTaskService.java",
        "https://github.com/HHHAnQi/KiwiRAG/blob/547ae3cd87ef8917a7ba4de071a896523ac81974/parser-service/src/main/java/com/xxx/ragdoc/parser/application/ParseTaskService.java"
      ],
      [
        "Evaluation matrix",
        "https://github.com/HHHAnQi/KiwiRAG/blob/547ae3cd87ef8917a7ba4de071a896523ac81974/docs/evaluation/CLAIM_EVIDENCE_MATRIX.md"
      ],
      [
        "Fault injection report",
        "https://github.com/HHHAnQi/KiwiRAG/blob/547ae3cd87ef8917a7ba4de071a896523ac81974/docs/reliability/FAULT_INJECTION_REPORT.md"
      ]
    ],
    "gallery": [
      [
        "Knowledge management",
        "https://github.com/HHHAnQi/KiwiRAG/blob/547ae3cd87ef8917a7ba4de071a896523ac81974/docs/assets/knowledge-management.png"
      ],
      [
        "API audit",
        "https://github.com/HHHAnQi/KiwiRAG/blob/547ae3cd87ef8917a7ba4de071a896523ac81974/docs/assets/api-audit-swagger.png"
      ]
    ]
  },
  "career-planning-buddy": {
    "headline": "From advice to accountable action.",
    "metrics": [
      [
        "88.9%",
        "Hard-gate pass rate",
        "80/90 trials · 30 cases"
      ],
      [
        "80.7–93.9%",
        "Wilson 95% CI",
        "Frozen release evidence"
      ],
      [
        "28.9 s",
        "P95 latency",
        "Nearest-rank · live provider"
      ],
      [
        "90",
        "Anonymized trials",
        "Public release evidence"
      ]
    ],
    "flows": [
      {
        "title": "Product feedback loop",
        "steps": [
          "Resume + target JD",
          "Goal + plan",
          "Daily action",
          "Review",
          "Interview practice",
          "Confirmed revision"
        ],
        "note": "User confirmation precedes high-impact changes."
      },
      {
        "title": "Controlled planning runtime",
        "steps": [
          "Risk + intent routing",
          "Memory / evidence loaders",
          "Context builder",
          "Planning agent",
          "Rule validation",
          "Persist / bounded repair"
        ],
        "note": "Fixed graph; other intents can route to clarification, navigation or safe response."
      }
    ],
    "decisions": [
      [
        "Bounded orchestration",
        "FixedPlanningGraph explicitly defines nodes and conditional routes; memory and evidence loaders fan out before context construction."
      ],
      [
        "Durable node checkpoints",
        "CheckpointStore saves serialized node state by run, attempt and node; a changed hash in the same attempt is rejected."
      ],
      [
        "Evidence-based user control",
        "Versioned plans, resume revisions and confirmed personal memory prevent candidate suggestions from silently becoming facts."
      ],
      [
        "Durable task recovery",
        "PostgreSQL claims, leases and fencing support controlled recovery and guard against stale writers."
      ]
    ],
    "sources": [
      [
        "Fixed planning graph",
        "https://github.com/HHHAnQi/career-planning-buddy/blob/1b563df1104545bc46af42617457f8b65ffe5c61/backend/app/agent/graph.py"
      ],
      [
        "CheckpointStore",
        "https://github.com/HHHAnQi/career-planning-buddy/blob/1b563df1104545bc46af42617457f8b65ffe5c61/backend/app/harness/checkpoints.py"
      ],
      [
        "Current system overview",
        "https://github.com/HHHAnQi/career-planning-buddy/blob/1b563df1104545bc46af42617457f8b65ffe5c61/docs/architecture/current-system-overview.md"
      ],
      [
        "Frozen evaluation evidence",
        "https://github.com/HHHAnQi/career-planning-buddy/blob/1b563df1104545bc46af42617457f8b65ffe5c61/backend/evals/releases/v0.3-hardgate-88.9/README.md"
      ]
    ],
    "gallery": [
      [
        "Career workspace",
        "https://github.com/HHHAnQi/career-planning-buddy/blob/1b563df1104545bc46af42617457f8b65ffe5c61/docs/assets/screenshots/workspace.png"
      ],
      [
        "Interview report",
        "https://github.com/HHHAnQi/career-planning-buddy/blob/1b563df1104545bc46af42617457f8b65ffe5c61/docs/assets/screenshots/interview-report.png"
      ],
      [
        "Developer trace",
        "https://github.com/HHHAnQi/career-planning-buddy/blob/1b563df1104545bc46af42617457f8b65ffe5c61/docs/assets/screenshots/developer-trace.png"
      ]
    ]
  },
  "agentrelay": {
    "headline": "Coordinate, execute, verify.",
    "metrics": [],
    "flows": [
      {
        "title": "Collaboration and delivery",
        "steps": [
          "Task & workspace",
          "Team & roles",
          "Plan & dependencies",
          "Controlled execution",
          "Evidence & review",
          "Accept or revise"
        ],
        "note": "Product architecture: orchestration coordinates work while runtime adapters carry out authorized actions."
      },
      {
        "title": "Execution lifecycle",
        "steps": [
          "Persist intent",
          "Authorize & schedule",
          "Adapter execution",
          "Observe & control",
          "Reconcile outcome",
          "Commit evidence"
        ],
        "note": "Explicit control and recovery are designed into the execution lifecycle."
      }
    ],
    "decisions": [
      [
        "Separate control from execution",
        "A coordinator owns task state; runtime adapters manage execution and provider-specific capabilities."
      ],
      [
        "Bound concurrency and autonomy",
        "Capacity, budgets and authorization define when tasks can run and which actions are permitted."
      ],
      [
        "Make interruption meaningful",
        "Pause, resume, cancel and recovery are modeled as explicit control operations."
      ],
      [
        "Evidence before completion",
        "Task completion is designed around observable artifacts and checks, not just a model's self-reported success."
      ]
    ],
    "sources": [],
    "gallery": []
  },
  "boss-ai": {
    "headline": "AI assistance within a structured hiring process.",
    "metrics": [],
    "flows": [
      {
        "title": "Hiring workflow design",
        "steps": [
          "Job requirement",
          "Confirmed criteria",
          "Candidate materials",
          "Application workflow",
          "Interview records",
          "Human decision"
        ],
        "note": "The target architecture keeps people in control of consequential hiring decisions."
      },
      {
        "title": "Application service design",
        "steps": [
          "Workspace / assistant",
          "Application commands",
          "Domain validation",
          "Durable state",
          "Auditable events",
          "Connector operations"
        ],
        "note": "UI and AI-assisted actions share business rules rather than independently writing domain state."
      }
    ],
    "decisions": [
      [
        "Shared business semantics",
        "Separate people, applications and job requirements so business lifecycles can evolve independently."
      ],
      [
        "Evidence-linked records",
        "Source documents, versioned facts and human corrections keep AI-generated summaries traceable."
      ],
      [
        "Controlled asynchronous operations",
        "Design external operations around durable intent, retry and reconciliation rather than assuming success."
      ],
      [
        "Tenant and decision boundaries",
        "Access checks and human approval form part of the application design."
      ]
    ],
    "sources": [],
    "gallery": []
  }
};
