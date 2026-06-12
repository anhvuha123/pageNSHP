const tabGroups = document.querySelectorAll('[data-tabs]');

for (const group of tabGroups) {
  const tabs = group.querySelectorAll('[role="tab"]');
  const panels = group.querySelectorAll('[role="tabpanel"]');

  const setActiveTab = (targetId) => {
    for (const tab of tabs) {
      const isSelected = tab.dataset.tab === targetId;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    }

    for (const panel of panels) {
      panel.classList.toggle('is-active', panel.id === targetId);
    }
  };

  for (const tab of tabs) {
    tab.addEventListener('click', () => setActiveTab(tab.dataset.tab));
  }
}
