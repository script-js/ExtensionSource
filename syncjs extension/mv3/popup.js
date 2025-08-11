// popup.js


function topAction() {
  try {
    try {
      window.open("https://sync-js.pages.dev/backup?fromURL=" + btoa(location.href), "", "width=500,height=900");
      window.addEventListener("message", function (e) {
        if (e.origin.includes("sync-js.pages.dev") && e.data == "SJS:LOADED") {
          e.source.postMessage("SJSDATA:" + btoa(JSON.stringify(localStorage)), "https://sync-js.pages.dev/")
        }
      });
    } catch (error) {
      alert(error)
    }
  } catch (error) {
    alert(error)
  }
}

function bottomAction() {
  window.open("https://sync-js.pages.dev/get?url=" + btoa(location.href), "", "width=500,height=900");
  window.addEventListener("message", (event) => {
    if (event.origin.includes("//sync-js.pages.dev")) {
      var sjsSYSjson = JSON.parse(event.data);
      Object.keys(sjsSYSjson).forEach(function (k) {
        localStorage.setItem(k, sjsSYSjson[k])
      });
      location.reload();
    }
  }, false);
}

document.getElementById("topB").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const activeTab = tabs[0];
    chrome.scripting.executeScript({
      target: { tabId: activeTab.id },
      function: topAction,
    });
  });
});

document.getElementById("bottomB").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const activeTab = tabs[0];
    chrome.scripting.executeScript({
      target: { tabId: activeTab.id },
      function: bottomAction,
    });
  });
});


