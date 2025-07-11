chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "getSelection") {
        chrome.scripting.executeScript({
        target: { tabId: msg.tabId },
        func: () => window.getSelection().toString()
        }).then(results => {
        sendResponse({ selection: results[0].result });
        });
        return true;
    }
});
