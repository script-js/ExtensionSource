function onGot(item) {
  var newLink = document.createElement("link")
  newLink.rel = "stylesheet"
  if (item[btoa(location.hostname)]) {
    newLink.href = item[btoa(location.hostname)]
  }
  if (item[btoa(location.href.split("?")[0].split("#")[0])] || item[btoa(location.href.split("?")[0].split("#")[0])] === "") {
    newLink.href = item[btoa(location.href.split("?")[0].split("#")[0])]
  }
  document.querySelector("head").appendChild(newLink)
}

let gettingItem = browser.storage.local.get();
gettingItem.then(onGot,function(errc) {alert(errc)});