const wave = $("#wave");
if (wave) {
  const mird = document.body.classList.contains("mird");
  for (let i = 0; i < 33; i++) {
    const t = i / 32;
    const curve = document.createElementNS(wave.namespaceURI, "path");
    // Sweep two crossing ribbons between the left and right edges.
    const x = 4 + 26 * Math.pow(2 * t - 1, 2),
      y = 44 + 122 * t;
    const path = mird
      ? `M${x} ${y} C${x} ${y - 128} ${300 - x} ${338 - y} ${300 - x} ${210 - y} S${x} ${y + 128} ${x} ${y}Z`
      : `M0 ${65 + 90 * t} C78 ${-27 + 186 * t} 83 ${218 - 52 * t} 145 163 S207 ${-63 + 260 * t} 300 ${44 + 100 * t}`;
    curve.setAttribute("d", path);
    wave.append(curve);
  }
}

const demos = {
  kiwirag: {
    menu: ["Chats", "Documents", "Settings"],
    steps: [
      [
        "New chat",
        "How long are records kept?",
        "Search my documents",
        "Retention policy",
        "Only documents you can access will be searched.",
      ],
      [
        "Matching passages",
        "Retention policy · § 2",
        "Archive policy · § 4",
        "Top match",
        "Section 2 mentions both the retention period and the deletion rule.",
      ],
    ],
  },
  agentrelay: {
    menu: ["Tasks", "Agents", "Settings"],
    steps: [
      [
        "Compare two research approaches",
        "Investigate two methods and deliver a reviewed memo.",
        "Delegate task",
        "Deliverable",
        "A short memo with sources, findings and trade-offs.",
      ],
    ],
  },
  "career-planning-buddy": {
    menu: ["Plan", "Practice", "Feedback"],
    steps: [
      [
        "This week’s goal",
        "Prepare for a product interview.",
        "Start practice",
        "Your materials",
        "Job description · Interview notes",
      ],
      [
        "Mock interview",
        "How did you decide what to build first?",
        "Review feedback",
        "Your answer",
        "I compared requests and prioritised the most frequent one.",
      ],
    ],
  },
  "boss-ai": {
    menu: ["Hiring", "Candidates", "Jobs", "Settings"],
    steps: [
      [
        "Role criteria",
        "Systems design · Technical communication",
        "View schedule",
        "Evidence to collect",
        "A design example and an explanation of trade-offs.",
      ],
    ],
  },
};
const scene = $("#scene");
if (scene) {
  const id = document.body.classList[0],
    demo = demos[id];
  const controls = [...document.querySelectorAll(".steps button")];
  const lines = '<div class="lines"></div>';
  const action = (text) => `<button class="cta">${text}</button>`;
  const panel = (main, aside) =>
    `<div class="workspace">${main}</div><div class="inspector">${aside}</div>`;
  const menu = demo.menu
    .map(
      (name, i) =>
        `<div><span aria-hidden="true">${["◫", "▤", "◇", "⚙"][i]}</span> ${name}</div>`,
    )
    .join("");
  let selected = 1,
    added = false;
  const checked = [true, false, false, false];
  const schedule = [
    [
      "Mon, Apr 14",
      "09:00",
      "Screening",
      "Confirm availability and role expectations.",
    ],
    [
      "Tue, Apr 15",
      "10:30",
      "Technical",
      "Compare the proposed design with the role criteria.",
    ],
    [
      "Wed, Apr 16",
      "14:00",
      "Behavioral",
      "Review an example of resolving a team disagreement.",
    ],
  ];
  function content(step) {
    const data = demo.steps[step];
    if (data) {
      const [title, copy, next, side, detail] = data;
      return panel(
        `<h3>${title}</h3><p class="box">${copy}</p>${action(next)}`,
        `<h3>${side}</h3>${lines}<p>${detail}</p>`,
      );
    }
    if (id === "kiwirag")
      return panel(
        `<p class="box">How long are records kept?</p>
 <p class="answer">Records are kept for <mark>30 days.</mark> [1]</p>
 <details open><summary>Retention policy · § 2</summary>Records are kept for 30 days before permanent deletion.</details>`,
        `<h3>▤　Retention policy · § 2</h3>${lines}<mark>Records are kept for 30 days before permanent deletion.</mark>${lines}`,
      );
    if (id === "agentrelay")
      return panel(
        `<h3>Compare two research approaches</h3><small>Investigate a topic using two approaches and deliver a reviewed memo.</small>
 <div class="graph"><span>▶</span><div><b>✧　Planner</b><b>◯　Research</b><b>◇　Analysis</b></div><span>▤ Review ${step === 2 ? "✓" : ""}</span></div>`,
        step === 1
          ? `<h3>Handoffs</h3>Research and analysis feed the review agent.${action("Review memo")}`
          : `<h3>Review　✓</h3><b>Evidence notes</b><p class="box">• Compared key findings<br>• Evaluated trade-offs<br>• Included sources</p>▤　research_memo.md${lines}${action("Request revision")}`,
      );
    if (id === "career-planning-buddy")
      return panel(
        `<h3>This week</h3><div class="week">${["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => `<span>${d}<b>${12 + i}</b></span>`).join("")}</div>
 ${["Review interview feedback", "Practice system design", "Mock interview", ...(added ? ["Rewrite one answer with evidence."] : [])].map((s, i) => `<label><input type="checkbox" ${checked[i] ? "checked" : ""}> ${s}</label>`).join("")}`,
        `<h3>Interview feedback</h3><p class="box"><i>“Use a concrete example.”</i></p><b>✧　Suggested action</b><p>Rewrite one answer with evidence.</p>${action(added ? "Undo addition" : "Add to plan")}`,
      );
    if (step === 1)
      return panel(
        `<h3>Interview schedule</h3><p>▣　This week</p>${schedule.map(([day, time, type], i) => `<button class="slot" aria-pressed="${selected === i}"><span>${day}</span><b>${time}</b>${type} interview</button>`).join("")}`,
        `<h3>Review materials</h3><div class="file">▤　Role criteria</div><div class="file">▤　Application</div><div class="file">▤　Interview notes</div>${action("Open record ↗")}`,
      );
    const [day, time, type, note] = schedule[selected];
    return panel(
      `<h3>${type} interview</h3><span>${day}</span> · ${time}<p class="box">${note}</p>${action("Back to schedule")}`,
      "<h3>Human review</h3>Check the notes against the original application before making a decision.",
    );
  }
  scene.onchange = (event) => {
    const index = [...scene.querySelectorAll("input")].indexOf(event.target);
    if (index >= 0) checked[index] = event.target.checked;
  };
  function show(step, focus = false) {
    controls.forEach((b, i) => b.setAttribute("aria-pressed", i === step));
    scene.innerHTML = '<div class="rail">' + menu + "</div>" + content(step);
    translate(scene);
    scene.querySelectorAll(".slot").forEach(
      (b, i) =>
        (b.onclick = () => {
          selected = i;
          scene
            .querySelectorAll(".slot")
            .forEach((el, j) => el.setAttribute("aria-pressed", i === j));
        }),
    );
    const cta = scene.querySelector(".cta");
    if (cta)
      cta.onclick = () => {
        if (step === 2 && id === "career-planning-buddy") {
          added = !added;
          checked[3] = false;
          show(step);
          scene.querySelector(".cta").focus({ preventScroll: true });
          return;
        }
        show(step === 2 ? 1 : step + 1, true);
      };
    if (focus) controls[step].focus({ preventScroll: true });
  }
  controls.forEach((b, i) => (b.onclick = () => show(i)));
  show(controls.findIndex((b) => b.getAttribute("aria-pressed") === "true"));
}
