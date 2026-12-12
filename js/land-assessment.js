(() => {
  const form = document.querySelector("#land-assessment-form");
  const issueInput = document.querySelector("#land-issue");
  const informationInput = document.querySelector("#land-information");
  const communicationInput = document.querySelector("#land-communication");
  const result = document.querySelector("#land-assessment-result");
  const issueSummary = document.querySelector("#assessment-issue-summary");
  const informationSummary = document.querySelector(
    "#assessment-information-summary"
  );
  const communicationSummary = document.querySelector(
    "#assessment-communication-summary"
  );
  const checklist = document.querySelector("#assessment-checklist");

  const fields = [
    { input: issueInput, error: document.querySelector("#land-issue-error") },
    {
      input: informationInput,
      error: document.querySelector("#land-information-error"),
    },
    {
      input: communicationInput,
      error: document.querySelector("#land-communication-error"),
    },
  ];

  if (
    !form ||
    fields.some((field) => !field.input || !field.error) ||
    !result ||
    !issueSummary ||
    !informationSummary ||
    !communicationSummary ||
    !checklist
  ) {
    return;
  }

  const guidance = {
    issue: {
      share: "列出土地標示、登記資料日期，以及希望確認的持分記載。",
      partition:
        "整理土地現況、共有人需求，以及各方已達成或尚未一致的事項。",
      sale:
        "記下預計處理的土地或持分範圍、目前掌握的條件與待確認問題；不要單憑此工具推論權利或交易結果。",
      inheritance:
        "整理目前可取得的權利承接資料、已完成或待確認事項，以及相關文件來源。",
      tax: "記錄可能涉及的交易或移轉背景與時間，供稅務專業人員依資料核實。",
      other: "用簡短文字列出希望釐清的問題，並記下目前可取得的土地資料。",
    },
    information: {
      ready: "列出已掌握資料的名稱與日期，確認資料是否為目前版本。",
      partial: "區分已掌握與待補資料，不以推測填補缺漏。",
      unknown:
        "先記下已知的土地標示或線索；文件查詢方式與可取得範圍可向主管機關確認。",
    },
    communication: {
      discussed: "列出已討論事項與尚待確認的問題。",
      not_contacted:
        "整理希望釐清的重點，再依各方情況考量是否聯繫；不必透過此工具提供敏感文件。",
      unsure: "標記不確定事項，避免把未核實的共有人資訊視為確定。",
    },
  };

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
    fields.forEach(({ input, error }) => setError(input, error, ""));
    result.hidden = true;
    checklist.replaceChildren();
    issueSummary.textContent = "";
    informationSummary.textContent = "";
    communicationSummary.textContent = "";
  };

  const selectedLabel = (select) =>
    select.options[select.selectedIndex].textContent.trim();

  form.addEventListener("change", clearFeedback);
  form.addEventListener("reset", clearFeedback);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFeedback();

    const firstInvalidField = fields.find(({ input, error }) => {
      if (input.value) {
        return false;
      }

      setError(input, error, "請選擇一個選項。");
      return true;
    });

    if (firstInvalidField) {
      firstInvalidField.input.focus();
      return;
    }

    issueSummary.textContent = selectedLabel(issueInput);
    informationSummary.textContent = selectedLabel(informationInput);
    communicationSummary.textContent = selectedLabel(communicationInput);

    const items = [
      guidance.issue[issueInput.value],
      guidance.information[informationInput.value],
      guidance.communication[communicationInput.value],
    ];

    items.forEach((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      checklist.append(item);
    });

    result.hidden = false;
  });
})();
