// Adds a right-click option for highlighted text and tells the page to open the panel.
chrome.runtime.onInstalled.addListener(function () {
  chrome.contextMenus.create({ id: "semakkerja", title: "Check with SemakKerja", contexts: ["selection"] });
});
chrome.contextMenus.onClicked.addListener(function (info, tab) {
  if (info.menuItemId === "semakkerja" && tab && tab.id != null) {
    chrome.tabs.sendMessage(tab.id, { type: "check", text: info.selectionText || "" });
  }
});
chrome.action.onClicked.addListener(function (tab) {
  if (tab && tab.id != null) chrome.tabs.sendMessage(tab.id, { type: "toggle" });
});
