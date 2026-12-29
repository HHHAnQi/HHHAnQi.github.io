const entries = {
  mird: `@inproceedings{hu-etal-2026-mird,
  title = {{M}i{RD}: Reliable Set-Valued Prediction for Open-Ended Question Answering via Miscoverage Risk Decomposition},
  author = {Hu, Anqi and Jia, Zijun and Wang, Zhiyuan and Fu, Bo},
  booktitle = {Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing},
  year = {2026},
  publisher = {Association for Computational Linguistics},
  pages = {44300--44320},
  doi = {10.18653/2026.emnlp-main.1948},
  url = {https://aclanthology.org/2026.emnlp-main.1948/}
}`,
  feasibility: `@misc{li2026setvalued,
  title = {Set-Valued Prediction for Large Language Models with Feasibility-Aware Coverage Guarantees},
  author = {Li, Ye and Hu, Anqi and Ye, Yuanchang and Tong, Shiyan and Wang, Zhiyuan and Fu, Bo},
  year = {2026},
  eprint = {2603.22966},
  archivePrefix = {arXiv},
  primaryClass = {cs.CL},
  url = {https://arxiv.org/abs/2603.22966}
}`,
};
for (const button of document.querySelectorAll("[data-cite]")) {
  let timer;
  button.setAttribute("aria-live", "polite");
  button.onclick = async () => {
    const text = entries[button.dataset.cite];
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied ✓";
      translate(button);
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = "Copy BibTeX";
        translate(button);
      }, 2000);
    } catch {
      const field = $("#citation textarea");
      field.value = text;
      $("#citation").showModal();
      field.focus();
      field.select();
    }
  };
}
