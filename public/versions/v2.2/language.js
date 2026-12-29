// English is rendered directly in the static pages. Keep markup, controls and citation data intact.
const chinese = {
  Work: "项目",
  Research: "研究",
  About: "关于我",
  "CV ↗": "简历 ↗",
  "Email ↗": "邮箱 ↗",
  "Back to top ↑": "返回顶部 ↑",
  "View GitHub ↗": "查看 GitHub ↗",
  "← All work": "← 全部项目",
  "← All research": "← 全部研究",
  "AI engineer & researcher": "AI 工程师与研究者",
  "Hi, I’m": "你好，我是",
  "I build search tools and AI agents. My research explores when we can trust a language model’s answers.":
    "我开发检索工具和 AI 智能体，也研究如何判断语言模型的回答是否可靠。",
  "Selected work": "精选项目",
  "All projects ↗": "全部项目 ↗",
  "Knowledge retrieval": "知识检索",
  "How can a reader verify an AI answer without searching the entire document?":
    "不用通读整份文档，怎样核实 AI 给出的答案？",
  "KiwiRAG links each answer to the passage that supports it.":
    "KiwiRAG 将答案与原文段落关联，方便读者逐条核对。",
  "View project →": "查看项目 →",
  "All research ↗": "全部研究 ↗",
  "EMNLP 2026 Main · First author": "EMNLP 2026 主会 · 第一作者",
  "arXiv 2026 · Second author": "arXiv 2026 · 第二作者",
  "Overview →": "查看解读 →",
  "02 / Research": "02 / 学术研究",
  "Research.": "研究。",
  "When can we trust a language model’s answer?":
    "什么时候可以信赖语言模型的回答？",
  "Selected publications": "代表论文",
  "We separate two ways a system can miss a good answer: sampling and selection.":
    "系统可能根本没采到合适的答案，也可能采到了却没有选中。我们分别研究这两种风险。",
  "Copy BibTeX": "复制 BibTeX",
  "Copied ✓": "已复制 ✓",
  "What coverage can we guarantee with a limited number of samples?":
    "采样次数有限时，我们能保证多高的覆盖率？",
  "Research interests": "研究方向",
  "Reliable prediction": "可靠预测",
  "Model evaluation": "模型评估",
  "Efficient QA": "高效问答",
  "01 / Engineering": "01 / 工程实践",
  Selected: "精选",
  "work.": "项目。",
  "I build tools that help people trace answers, coordinate agents, and make decisions.":
    "我开发工具，帮助人们追溯答案来源、协调多个智能体，并依据证据做决策。",
  "Verify an answer against the original passage.": "对照原文，核实答案。",
  "Follow a task across multiple AI agents.":
    "追踪多个智能体如何协作完成任务。",
  "Turn interview feedback into a practice plan.": "把面试反馈转化为练习计划。",
  "Review candidates with evidence at hand.": "结合原始材料评估候选人。",
  "MiRD: Reliable Set-Valued Prediction for Open-Ended Question Answering via Miscoverage Risk Decomposition":
    "MiRD：面向开放式问答的可靠集合预测与失覆盖风险分解",
  "Set-Valued Prediction for Large Language Models with Feasibility-Aware Coverage Guarantees":
    "大语言模型集合预测中的可行性分析与覆盖率保证",
  "MiRD: Reliable Set-Valued Prediction for Open-Ended Question Answering via":
    "MiRD：面向开放式问答的可靠集合预测与",
  Miscoverage: "失覆盖",
  "Risk Decomposition": "风险分解",
  "arXiv preprint · 2026 · Second author": "arXiv 预印本 · 2026 · 第二作者",
  "Set-Valued Prediction for Large Language Models with Feasibility-Aware":
    "大语言模型集合预测中的可行性分析与",
  Coverage: "覆盖率",
  Guarantees: "保证",
  "Read PDF ↗": "阅读 PDF ↗",
  "Research question": "研究问题",
  "Where can a reliable answer get lost?": "合适的答案会在哪个环节被遗漏？",
  Method: "研究方法",
  "Conceptual illustration": "概念示意图",
  "Sampling failure": "采样失败",
  "No admissible answer is sampled.": "采样结果中没有符合要求的答案。",
  "Selection failure": "选择失败",
  "An admissible answer is sampled but left out.":
    "采到了符合要求的答案，但未选入最终集合。",
  "Miscoverage = sampling failure + selection failure after successful sampling":
    "失覆盖概率 = 采样失败的概率 + 采样成功但选择失败的概率",
  "Key idea": "核心思路",
  "Separate the risk of missing a good candidate from the risk of excluding it.":
    "分别衡量未采到合适答案的风险，以及采到后将其排除的风险。",
  Evaluation: "实验评估",
  "Three open-ended QA datasets and eight models.":
    "在三个开放式问答数据集和八个模型上进行评估。",
  "What coverage is possible with a limited number of samples?":
    "采样次数有限时，能达到多高的覆盖率？",
  "01 Sample answers": "01　采样生成答案",
  "02 Check feasibility": "02　判断可行性",
  Feasible: "可达到",
  Unattainable: "无法达到",
  "03 Calibrate": "03　校准",
  "Finite sampling limits the coverage a prediction set can achieve.":
    "采样预算限制了预测集合能够达到的覆盖率。",
  "Six generation tasks and five language models.":
    "在六项生成任务和五个语言模型上进行评估。",
  "About Anqi": "关于 Anqi",
  "I build retrieval systems and tools for AI agents. My research asks when a language model can offer a reliable set of answers, and how to tell when it has missed a good one.":
    "我开发检索系统和智能体工具，研究语言模型何时能给出可靠的答案集合，以及如何发现被遗漏的合适答案。",
  Email: "邮箱",
  "This is a design preview. A public email address hasn’t been added yet.":
    "预览版暂未提供公开邮箱。",
  "Curriculum vitae": "个人简历",
  "This preview doesn’t include a public CV yet. You can explore my projects on GitHub.":
    "预览版暂未提供公开简历。你可以在 GitHub 查看我的项目。",
  Chats: "对话",
  Documents: "文档",
  Settings: "设置",
  "⚙ Settings": "⚙ 设置",
  "New chat": "新对话",
  "How long are records kept?": "记录会保留多久？",
  "Retention policy · § 2": "保留政策 · 第 2 条",
  "▤ Retention policy · § 2": "▤ 保留政策 · 第 2 条",
  "Records are kept for": "记录保留",
  "30 days.": "30 天。",
  "30 days": "30 天",
  "before permanent deletion.": "后永久删除。",
  "Records are kept for 30 days before permanent deletion.":
    "记录保留 30 天后永久删除。",
};
const languageButton = document.querySelector("#language");
const originalText = new WeakMap();
const langKey = "anqi-v22-lang";
const preferred = new URLSearchParams(location.search).get("lang");
let language = preferred;
if (!["zh", "en"].includes(language)) {
  try {
    language = localStorage.getItem(langKey);
  } catch {}
  if (!["zh", "en"].includes(language))
    language = navigator.language.startsWith("zh") ? "zh" : "en";
}
function translate(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest("script,textarea,#language")) continue;
    const original = originalText.get(node) ?? node.data;
    const key = original.trim().replace(/\s+/g, " ");
    const localized = node.parentElement.dataset.zh ?? chinese[key];
    if (!key || typeof localized !== "string") continue;
    originalText.set(node, original);
    node.data =
      language === "zh"
        ? original.replace(original.trim(), localized)
        : original;
  }
}
const originalTitle = document.title;
function applyLanguage() {
  const zh = language === "zh";
  document.documentElement.lang = zh ? "zh-CN" : "en";
  languageButton.textContent = zh ? "English" : "中文";
  languageButton.lang = zh ? "en" : "zh-CN";
  translate(document.body);
  const title = originalTitle.split(" — ")[0].replace(/\s+/g, " ").trim();
  document.title = zh
    ? (chinese[title] ?? title) + " · V2.2 预览"
    : originalTitle;
  document.querySelectorAll("a[href^='./']").forEach((a) => {
    const href = a.getAttribute("href").split("?")[0];
    a.setAttribute("href", href + (zh ? "?lang=zh" : ""));
  });
  document.querySelectorAll("[aria-label]").forEach((el) => {
    const label = el.dataset.label ?? el.getAttribute("aria-label");
    el.dataset.label = label;
    const labels = {
      "Anqi home": "Anqi 首页",
      "Main navigation": "主导航",
      Close: "关闭",
      Projects: "项目",
      "Illustrative KiwiRAG interface": "KiwiRAG 示例界面",
    };
    el.setAttribute("aria-label", zh ? (labels[label] ?? label) : label);
  });
  document.dispatchEvent(new Event("site-language"));
  const portrait = document.querySelector(".portrait");
  if (portrait) portrait.alt = zh ? "个人肖像插画" : "Illustrated portrait";
  try {
    localStorage.setItem(langKey, language);
  } catch {}
}
languageButton.onclick = () => {
  language = language === "zh" ? "en" : "zh";
  const url = new URL(location.href);
  url.searchParams.set("lang", language);
  try {
    history.replaceState(null, "", url);
  } catch {}
  applyLanguage();
};
applyLanguage();
