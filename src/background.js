chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) {
    return;
  }

  try {
    await chrome.tabs.sendMessage(tab.id, { type: "facebook-text-swapper:swap" });
  } catch (error) {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["src/content.js"]
    });
    await chrome.tabs.sendMessage(tab.id, { type: "facebook-text-swapper:swap" });
  }
});
