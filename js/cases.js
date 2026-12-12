(() => {
  const listView = document.querySelector("#case-list-view");
  const detailView = document.querySelector("#case-detail-view");
  const detailHeading = document.querySelector("#case-detail-heading");
  const backButton = document.querySelector("#case-back");
  const triggers = Array.from(document.querySelectorAll(".case-trigger[data-case-target]"));
  const detailPanels = Array.from(document.querySelectorAll(".case-detail-panel"));

  if (!listView || !detailView || !detailHeading || !backButton || triggers.length === 0 || detailPanels.length === 0) {
    return;
  }

  let activeTrigger = null;

  const showCase = (event) => {
    const trigger = event.currentTarget;
    const panelId = trigger.dataset.caseTarget;
    const selectedPanel = detailPanels.find((panel) => panel.id === panelId);

    if (!selectedPanel) {
      return;
    }

    event.preventDefault();
    activeTrigger = trigger;
    detailPanels.forEach((panel) => {
      panel.hidden = panel !== selectedPanel;
    });
    listView.hidden = true;
    detailView.hidden = false;
    detailHeading.focus();
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", showCase);
  });

  backButton.addEventListener("click", () => {
    detailView.hidden = true;
    listView.hidden = false;
    if (activeTrigger) {
      activeTrigger.focus();
    }
  });
})();
