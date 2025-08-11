function extractHostname(url) {
      let hostname;
      if (url.indexOf("://") > -1) {
          hostname = url.split('/')[2];
      } else {
          hostname = url.split('/')[0];
      }
      hostname = hostname.split(':')[0];
      hostname = hostname.split('?')[0];
      return hostname;
  }

sBTN.onclick = function() {
  var toadd = {}
  if (!pToggle.checked) {
    currentTabUrl = extractHostname(currentTabUrl)
  }
  toadd[btoa(currentTabUrl)] = cURL.value
  chrome.storage.local.set(toadd);
  chrome.tabs.query({active:true,currentWindow:true},function(tabs){
    chrome.tabs.reload(tabs[0].id)
  })
}

chrome.tabs.query({active:true,currentWindow:true},function(tabs){
    window.currentTabUrl = tabs[0].url;
    editorLink.href = "editor.html?source=" + btoa(currentTabUrl.split("?")[0].split("#")[0])
    chrome.storage.local.get().then(function(item) {
      if (item[btoa(extractHostname(currentTabUrl))]) {
    cURL.value = item[btoa(extractHostname(currentTabUrl))]
if (item[btoa(currentTabUrl.split("?")[0].split("#")[0])] || item[btoa(currentTabUrl.split("?")[0].split("#")[0])] === "") {pReset.style.display = "block"}
  }
  if (item[btoa(currentTabUrl.split("?")[0].split("#")[0])] || item[btoa(currentTabUrl.split("?")[0].split("#")[0])] === "") {
    cURL.value = item[btoa(currentTabUrl.split("?")[0].split("#")[0])]
    pToggle.checked = true;
  }
    },function(errc) {document.body.innerHTML = errc});
});

pReset.onclick = function() {
  chrome.tabs.query({active:true,currentWindow:true},function(tabs){
    var currentTabUrl1 = tabs[0].url;
    chrome.storage.local.remove(btoa(currentTabUrl1.split("?")[0].split("#")[0]))
    chrome.tabs.query({active:true,currentWindow:true},function(tabs){
      chrome.tabs.reload(tabs[0].id)
    })
});
}