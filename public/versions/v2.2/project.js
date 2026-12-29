const tabs = [...document.querySelectorAll(".tabs button")];
const screenImage = document.querySelector(".display img");
const caption = document.querySelector("#caption");
const modal = document.querySelector("dialog");
const viewport = modal.querySelector(".viewport");
const enlarged = viewport.querySelector("img");
const scaleButton = modal.querySelector(".scale");
const isChinese = () => document.documentElement.lang.startsWith("zh");

function selectScreen(selected) {
  for (const tab of tabs) tab.setAttribute("aria-pressed", tab === selected);
  screenImage.src = selected.dataset.image;
  screenImage.alt = selected.textContent.trim();
  caption.textContent = isChinese()
    ? selected.dataset.zhCaption
    : selected.dataset.caption;
}
tabs.forEach((tab, index) => {
  tab.onclick = () => selectScreen(tab);
  tab.onkeydown = (event) => {
    const offset = {
      ArrowRight: 1,
      ArrowLeft: -1,
      Home: -index,
      End: tabs.length - 1 - index,
    }[event.key];
    if (typeof offset !== "number") return;
    event.preventDefault();
    const next = tabs[(index + offset + tabs.length) % tabs.length];
    next.focus();
    selectScreen(next);
  };
});

function updateFigures() {
  selectScreen(tabs.find((tab) => tab.getAttribute("aria-pressed") === "true"));
  for (const img of document.querySelectorAll(".map")) {
    img.dataset.enAlt ??= img.alt;
    img.alt = isChinese() ? img.dataset.zhAlt : img.dataset.enAlt;
    img.src = img
      .getAttribute("src")
      .replace(/-(zh|en)\.svg$/, isChinese() ? "-zh.svg" : "-en.svg");
  }
}
document.addEventListener("site-language", updateFigures);
updateFigures();

function zoom(active, x = 0, y = 0) {
  modal.toggleAttribute("data-zoom", active);
  scaleButton.textContent = active
    ? isChinese()
      ? "适应窗口"
      : "Fit"
    : isChinese()
      ? "放大"
      : "Zoom";
  viewport.scrollTo(
    x * enlarged.clientWidth - viewport.clientWidth / 2,
    y * enlarged.clientHeight - viewport.clientHeight / 2,
  );
}
for (const img of document.querySelectorAll("img.zoom")) {
  img.tabIndex = 0;
  img.setAttribute("role", "button");
  img.setAttribute("aria-haspopup", "dialog");
  function open() {
    enlarged.src = img.src;
    enlarged.alt = img.alt;
    modal.querySelector("#viewerTitle").textContent = img.alt;
    modal.showModal();
    zoom(matchMedia("(max-width: 700px)").matches);
  }
  img.onclick = open;
  img.onkeydown = (e) => {
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      open();
    }
  };
  img.closest("section").querySelector(".expand").onclick = open;
}
scaleButton.onclick = () => zoom(!modal.hasAttribute("data-zoom"), 0.5, 0.5);
enlarged.onclick = (e) =>
  zoom(
    !modal.hasAttribute("data-zoom"),
    e.offsetX / enlarged.clientWidth,
    e.offsetY / enlarged.clientHeight,
  );
modal.querySelector(".close").onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
