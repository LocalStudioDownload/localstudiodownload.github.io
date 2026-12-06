"use strict";

const filterForm = document.querySelector(".filter");
const filterInput = document.querySelector("#file-format");
const filterStatus = document.querySelector("#filter-status");
const formatLinks = document.querySelectorAll("#format-directory a");

filterForm.hidden = false;
filterForm.addEventListener("submit", event => event.preventDefault());
filterInput.addEventListener("input", () => {
  const terms = filterInput.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let matches = 0;

  for (const format of formatLinks) {
    const text = format.textContent.toLowerCase();
    const matchesTerms = terms.every(term => text.includes(term));
    format.hidden = !matchesTerms;
    matches += Number(matchesTerms);
  }

  filterStatus.textContent = terms.length
    ? `${matches} ${matches === 1 ? "format" : "formats"} found.`
    : "";
});
