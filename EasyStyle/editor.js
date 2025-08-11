var currentTabUrl = new URLSearchParams(window.location.search).get("source");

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


saveB.onclick = async function() {
  var toadd = {}
  if (!pToggle.checked) {
    currentTabUrl = btoa(extractHostname(atob(currentTabUrl)))
  }
  toadd[currentTabUrl] = "data:text/css;base64," + btoa(css.value)
  await browser.storage.local.set(toadd);
  alert("Saved")
}

    browser.storage.local.get().then(function(item) {
      if (item[btoa(extractHostname(atob(currentTabUrl)))]) {
        var data = item[btoa(extractHostname(atob(currentTabUrl)))]
        if (data.includes("data:text/css;base64,")) {css.innerHTML = atob(data.replace("data:text/css;base64,",""))}
      }
      if (item[currentTabUrl] || item[currentTabUrl] === "") {
        pToggle.checked = true;
        var data = item[currentTabUrl]
        if (data.includes("data:text/css;base64,")) {css.innerHTML = atob(data.replace("data:text/css;base64,",""))}
      }
    },function(errc) {document.body.innerHTML = errc});