(() => {
  const form = document.querySelector("#share-calculator");
  const numeratorInput = document.querySelector("#share-numerator");
  const denominatorInput = document.querySelector("#share-denominator");
  const numeratorError = document.querySelector("#share-numerator-error");
  const denominatorError = document.querySelector("#share-denominator-error");
  const result = document.querySelector("#share-calculator-result");
  const resultValue = document.querySelector("#share-calculator-value");

  if (
    !form ||
    !numeratorInput ||
    !denominatorInput ||
    !numeratorError ||
    !denominatorError ||
    !result ||
    !resultValue
  ) {
    return;
  }

  const setError = (input, error, message) => {
    error.textContent = message;
    error.hidden = !message;

    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  };

  const clearFeedback = () => {
    setError(numeratorInput, numeratorError, "");
    setError(denominatorInput, denominatorError, "");
    result.hidden = true;
    resultValue.textContent = "";
  };

  const parsePositiveInteger = (input, error, fieldName) => {
    if (input.value.trim() === "") {
      setError(input, error, `請輸入${fieldName}。`);
      return null;
    }

    const value = input.valueAsNumber;
    if (!Number.isSafeInteger(value) || value < 1) {
      setError(input, error, `${fieldName}必須是大於 0 的整數。`);
      return null;
    }

    return value;
  };

  form.addEventListener("input", clearFeedback);
  form.addEventListener("reset", clearFeedback);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFeedback();

    const numerator = parsePositiveInteger(
      numeratorInput,
      numeratorError,
      "分子"
    );
    const denominator = parsePositiveInteger(
      denominatorInput,
      denominatorError,
      "分母"
    );

    if (numerator === null || denominator === null) {
      (numerator === null ? numeratorInput : denominatorInput).focus();
      return;
    }

    if (numerator > denominator) {
      setError(numeratorInput, numeratorError, "分子不得大於分母。");
      numeratorInput.focus();
      return;
    }

    const percentage = (numerator / denominator) * 100;
    const roundedPercentage = Number(percentage.toFixed(2));
    const displayPercentage =
      roundedPercentage === 0
        ? "<0.01"
        : roundedPercentage.toLocaleString("zh-TW", {
            maximumFractionDigits: 2,
          });

    resultValue.textContent = `持分比例 ${numerator}/${denominator}；百分比 ${displayPercentage}%（四捨五入至小數點後兩位）`;
    result.hidden = false;
  });
})();
