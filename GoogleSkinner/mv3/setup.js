sBTN.onclick = function() {
  chrome.storage.local.set({
    "backURL": cURL.value
  });
  savep.innerHTML = "Saved"
  setTimeout(function() {savep.innerHTML = ""},1000)
}

csBTN.onclick = function() {
  chrome.storage.local.set({
    "backCLR": csURL.value
  });
  savep.innerHTML = "Saved"
  setTimeout(function() {savep.innerHTML = ""},1000)
}

rBTN.onclick = function() {
  chrome.storage.local.clear();
  savep.innerHTML = "Saved"
  setTimeout(function() {savep.innerHTML = ""},1000)
}

function onGot(item) {
  cURL.value = item.backURL
  csURL.value = item.backCLR
}

let gettingItem = chrome.storage.local.get();
gettingItem.then(onGot,function(errc) {alert(errc)});