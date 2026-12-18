export interface Scene { title:string; summary:string; steps:{title:string;actor:string;detail:string;output:string}[] }
export const experiences:Record<string,Scene> = {
 agentrelay:{title:'Coordinate a research task',summary:'An illustrative session showing the proposed division of work between planning, execution and verification.',steps:[
 {title:'Define a task',actor:'User',detail:'Ask the team to compare two research approaches and deliver an evidence-based memo.',output:'Task brief and acceptance criteria'},
 {title:'Plan and delegate',actor:'Thinker',detail:'Break the investigation into evidence collection, analysis and review with scoped responsibilities.',output:'A task graph with dependencies'},
 {title:'Execute work',actor:'Executor',detail:'The runtime dispatches authorized work, tracks progress and exposes intermediate artifacts.',output:'Evidence notes and execution events'},
 {title:'Inspect and intervene',actor:'User / Coordinator',detail:'Inspect the intermediate evidence and request a refinement; the coordinator manages the next authorized action.',output:'Updated instruction and trace'},
 {title:'Review the delivery',actor:'Thinker',detail:'Check the recorded evidence and validate the deliverable against the acceptance criteria.',output:'Reviewed memo or request for revision'}]},
 kiwirag:{title:'Trace a knowledge answer',summary:'A synthetic document and question illustrate the retrieval pipeline without calling a model.',steps:[
 {title:'Ask a question',actor:'User',detail:'What is the document retention period? The example policy contains “retain records for 30 days.”',output:'Query: document retention period'},
 {title:'Recall candidates',actor:'Retriever',detail:'Dense retrieval and lexical retrieval bring back potentially relevant document passages.',output:'Example: policy excerpt and related passages'},
 {title:'Fuse and authorize',actor:'Retrieval service',detail:'Combine rankings and restrict the result to the authorized document scope before generation.',output:'Permitted, fused candidates'},
 {title:'Ground the response',actor:'Generator',detail:'Use the selected context and align the answer with its evidence.',output:'30 days [Example policy, §2]'},
 {title:'Inspect evidence',actor:'User',detail:'Open the cited passage and inspect the retrieval chain to verify the answer.',output:'Traceable source passage and answer'}]},
 'career-planning-buddy':{title:'Turn a goal into a plan',summary:'An illustrative career session using synthetic résumé and job requirements.',steps:[
 {title:'Collect context',actor:'User',detail:'The user selects an AI backend role and adds a sample résumé with Python and API experience.',output:'Target role and evidence'},
 {title:'Construct a plan',actor:'Planning graph',detail:'Load relevant career context and draft actions aligned with the role requirements.',output:'Draft plan: API testing and system design'},
 {title:'Validate and confirm',actor:'Rule gate / User',detail:'Check the plan structure and let the user confirm or revise proposed goals.',output:'Confirmed plan version'},
 {title:'Practice and reflect',actor:'Interview assistant',detail:'Review a sample answer for clarity and evidence, then provide a suggested improvement.',output:'Practice feedback'},
 {title:'Revise with evidence',actor:'User',detail:'Review feedback and approve the next action rather than silently changing the plan.',output:'Updated action list'}]},
 'boss-ai':{title:'Coordinate a hiring workflow',summary:'An illustrative recruiting workspace design using synthetic requirements and materials; not candidate scoring or automated decisions.',steps:[
 {title:'Draft job requirements',actor:'Hiring team',detail:'Draft role responsibilities, review criteria and required materials.',output:'Job requirement draft'},
 {title:'Confirm criteria',actor:'Authorized reviewer',detail:'Review and approve job-relevant criteria before applications are processed.',output:'Versioned requirement'},
 {title:'Organize materials',actor:'Workspace',detail:'Link received application materials to the role, preserving document provenance and review access.',output:'Evidence-linked application record'},
 {title:'Coordinate the interview',actor:'Recruiting team',detail:'Create an interview schedule and record interview feedback and corrections.',output:'Interview records and review history'},
 {title:'Human review',actor:'Authorized reviewer',detail:'Review the underlying materials and record the human decision using the workflow.',output:'Auditable decision record'}]}
};
export const screenshots:Record<string,{label:string;src:string;detail:string}[]> = {
 kiwirag:[
 {label:'Knowledge workspace',src:'/assets/projects/kiwirag-0.webp',detail:'Original knowledge workspace: document management and query entry.'},
 {label:'API documentation',src:'/assets/projects/kiwirag-1.webp',detail:'Original Swagger API documentation for application endpoints.'}],
 'career-planning-buddy':[
 {label:'Career workspace',src:'/assets/projects/career-planning-buddy-0.webp',detail:'Original dashboard: materials, plans, daily actions and interview practice.'},
 {label:'Interview report',src:'/assets/projects/career-planning-buddy-1.webp',detail:'Original interface showing structured practice feedback.'},
 {label:'Developer trace',src:'/assets/projects/career-planning-buddy-2.webp',detail:'Original developer console showing a recorded example with a mock model.'}]
};
export const layers:Record<string,{title:string;items:string[]}[]> = {
 agentrelay:[{title:'Collaboration interface',items:['Web workspace','CLI / controls']},{title:'Orchestration',items:['Coordinator','Task graph','Policy & budgets']},{title:'Execution',items:['Runtime','Adapter interfaces','Supervision']},{title:'Persistent evidence',items:['Task state','Event trace','Artifacts']}],
 kiwirag:[{title:'Application',items:['Knowledge workspace','Chat / document API']},{title:'Retrieval & generation',items:['Dense + sparse','RRF / rerank','Citation alignment']},{title:'Asynchronous ingestion',items:['Outbox / RocketMQ','Parser','Checkpoint / retry']},{title:'Data & index',items:['MySQL','Milvus']}],
 'career-planning-buddy':[{title:'Experience',items:['Career workspace','Interview practice']},{title:'Application services',items:['Plan commands','Evidence / memory','SSE events']},{title:'Planning runtime',items:['Fixed planning graph','Rule validation','Bounded repair']},{title:'Durable storage',items:['PostgreSQL','Checkpoints','Run history']}],
 'boss-ai':[{title:'Recruiting workspace',items:['Requirements','Application records','Interview coordination']},{title:'Application services',items:['Domain commands','Authorization','Human approval']},{title:'Async processing',items:['Job queue','Connector operations','Reconciliation']},{title:'Record & audit',items:['PostgreSQL','Source materials','Event history']}]
};
