(() => {
  const searchForm = document.querySelector(".search-panel");
  const searchInput = document.querySelector("#question-search");
  const categorySelect = document.querySelector("#question-category");
  const clearButton = document.querySelector("#clear-question-search");
  const questionList = document.querySelector("#qa-questions");
  const searchStatus = document.querySelector("#qa-search-status");

  if (!searchForm || !searchInput || !categorySelect || !clearButton || !questionList || !searchStatus) {
    return;
  }

  const questions = Array.from(questionList.querySelectorAll(".qa-item"));
  const normalizeText = (value) => value.toLocaleLowerCase().replace(/\s+/g, " ").trim();

  const updateResults = () => {
    const rawQuery = searchInput.value.trim();
    const query = normalizeText(rawQuery);
    const category = categorySelect.value;
    const categoryLabel = categorySelect.selectedOptions[0]?.textContent?.trim() || "";
    let visibleCount = 0;

    questions.forEach((question) => {
      const questionCategories = (question.dataset.categories || "").split(/\s+/);
      const matchesCategory = category === "all" || questionCategories.includes(category);
      const matchesQuery = !query || normalizeText(question.textContent || "").includes(query);
      const matches = matchesCategory && matchesQuery;
      question.hidden = !matches;
      if (matches) {
        visibleCount += 1;
      }
    });

    clearButton.hidden = !query;

    if (visibleCount === 0) {
      searchStatus.textContent = query
        ? `在「${categoryLabel}」分類中找不到符合「${rawQuery}」的問題，請調整篩選條件。`
        : `「${categoryLabel}」分類目前沒有問題。`;
      return;
    }

    searchStatus.textContent = query || category !== "all"
      ? `符合 ${visibleCount} 題（共 ${questions.length} 題）。`
      : `共有 ${visibleCount} 題常見問題`;
  };

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    updateResults();
  });

  searchInput.addEventListener("input", updateResults);
  categorySelect.addEventListener("change", updateResults);

  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    updateResults();
    searchInput.focus();
  });

  updateResults();
})();
