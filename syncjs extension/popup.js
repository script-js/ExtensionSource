// popup.js
document.getElementById('topB').addEventListener('click', function() {
  // Your JavaScript code to execute on the current tab
  chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
    var activeTab = tabs[0];
    chrome.tabs.executeScript(activeTab.id, { code: 'try { window.open("https://sync-js.pages.dev/backup?fromURL=" + btoa(location.href), "", "width=500,height=900"); window.addEventListener("message", function (e) { if (e.origin.includes("sync-js.pages.dev") && e.data == "SJS:LOADED") { e.source.postMessage("SJSDATA:" + btoa(JSON.stringify(localStorage)), "https://sync-js.pages.dev/") } }); } catch (error) { alert(error) }' });
  });
});

document.getElementById('bottomB').addEventListener('click', function() {
  // Your JavaScript code to execute on the current tab
  chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
    var activeTab = tabs[0];
    chrome.tabs.executeScript(activeTab.id, { code: 'window.open("https://sync-js.pages.dev/get?url=" + btoa(location.href),"","width=500,height=900"); window.addEventListener("message",(event) => { if (event.origin.includes("//sync-js.pages.dev")) { var sjsSYSjson = JSON.parse(event.data); Object.keys(sjsSYSjson).forEach(function (k) {localStorage.setItem(k,sjsSYSjson[k])}); location.reload() } },false);' });
  });
});