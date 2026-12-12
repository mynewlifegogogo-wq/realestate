(() => {
  const flow = document.querySelector("[data-land-flow]");

  if (!flow) {
    return;
  }

  const buttons = Array.from(flow.querySelectorAll("[data-flow-step]"));
  const currentLabel = flow.querySelector("#land-flow-current");
  const detailHeading = flow.querySelector("#land-flow-detail-title");
  const detailText = flow.querySelector("#land-flow-detail-text");
  const stepDetails = {
    shares: {
      title: "確認持分",
      description:
        "對照可取得的土地登記資料，整理土地標示、共有人名義與各自記載的持分比例。若資料有缺漏、異動或疑義，應向地政機關或合適的專業人士查證；持分比例本身不代表可單獨使用某個固定地面區域。",
    },
    coowners: {
      title: "了解共有人",
      description:
        "確認共有人資訊與可聯繫情形，了解各方對土地使用、管理、分割或交易的想法。聯繫及提供文件時，也應注意個人資料與文件安全。",
    },
    agreement: {
      title: "協議分割",
      description:
        "掌握土地條件與各方需求後，可討論是否能以協議方式安排分割。協議內容與後續辦理方式應依個案文件及現行規範確認；無法達成共識時，不預設任何一方必須接受特定方案。",
    },
    judicial: {
      title: "裁判分割",
      description:
        "若協議未能形成，可向律師或其他適格專業人士確認，個案是否有司法處理途徑、需要哪些資料及可能影響。適用條件、程序與結果須依具體事實及當時有效規範判斷；此處不構成法律意見。",
    },
    aftercare: {
      title: "後續買賣與稅務",
      description:
        "分割或權利安排確認後，再評估是否涉及持分或土地買賣、登記與其他後續事項。可能稅務負擔會受交易方式、取得與持有情形及適用時點影響，應由稅務專業人員或主管機關依個案資料核實。",
    },
  };

  if (
    buttons.length === 0 ||
    !currentLabel ||
    !detailHeading ||
    !detailText
  ) {
    return;
  }

  const selectStep = (button) => {
    const detail = stepDetails[button.dataset.flowStep];

    if (!detail) {
      return;
    }

    buttons.forEach((stepButton) => {
      stepButton.setAttribute(
        "aria-pressed",
        String(stepButton === button)
      );
    });

    currentLabel.textContent = `目前選取：${detail.title}`;
    detailHeading.textContent = detail.title;
    detailText.textContent = detail.description;
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => selectStep(button));
  });

  const initiallySelected =
    buttons.find((button) => button.getAttribute("aria-pressed") === "true") ||
    buttons[0];
  selectStep(initiallySelected);
})();
