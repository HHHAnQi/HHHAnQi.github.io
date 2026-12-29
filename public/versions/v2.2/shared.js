const $ = (q) => document.querySelector(q);
// A local HTML preview has no Astro server to resolve the inner pages.
if (location.protocol === "file:") {
  for (const link of document.querySelectorAll('a[href^="../../"]')) {
    link.href = new URL(
      link.getAttribute("href"),
      "https://hhhanqi.github.io/versions/v2.2/",
    ).href;
  }
}
for (const a of document.querySelectorAll('a[href^="https"]')) {
  a.target = "_blank";
  a.rel = "noopener";
}
const dialog = $("#dialogTitle").closest("dialog"),
  info = {
    about: [
      "About Anqi",
      "I build retrieval systems and tools for AI agents. My research asks when a language model can offer a reliable set of answers, and how to tell when it has missed a good one.",
    ],
    email: [
      "Email",
      "This is a design preview. A public email address hasn’t been added yet.",
    ],
    cv: [
      "Curriculum vitae",
      "This preview doesn’t include a public CV yet. You can explore my projects on GitHub.",
    ],
  };
document.querySelectorAll("[data-info]").forEach(
  (b) =>
    (b.onclick = () => {
      const [title, copy] = info[b.dataset.info];
      $("#dialogTitle").textContent = title;
      dialog.querySelector("p").textContent = copy;
      dialog.showModal();
    }),
);
if ($("#orbits"))
  for (let i = 0; i < 25; i++) {
    $("#orbits").insertAdjacentHTML(
      "beforeend",
      '<ellipse cx="120" cy="75" rx="91" ry="32" transform="rotate(' +
        (-39 + i * 3.25) +
        ' 120 75)" fill="none" stroke="#216459" stroke-width=".8"/>',
    );
    $("#contours").insertAdjacentHTML(
      "beforeend",
      '<path d="M-5 ' +
        (33 + i * 3) +
        " C65 " +
        (-55 + i * 7) +
        " 77 " +
        (185 - i * 3) +
        " 137 " +
        (75 + i * 2) +
        " S185 " +
        (-16 + i * 6) +
        " 245 " +
        (25 + i * 3) +
        '" fill="none" stroke="#78549f" stroke-width="1.1"/>',
    );
  }
