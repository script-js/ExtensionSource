sBTN.onclick = function() {
  browser.storage.local.set({
    "backURL": cURL.value
  });
  savep.innerHTML = "Saved"
  setTimeout(function() {savep.innerHTML = ""},1000)
}

csBTN.onclick = function() {
  browser.storage.local.set({
    "backCLR": csURL.value
  });
  savep.innerHTML = "Saved"
  setTimeout(function() {savep.innerHTML = ""},1000)
}

rBTN.onclick = function() {
  browser.storage.local.clear();
  savep.innerHTML = "Saved"
  setTimeout(function() {savep.innerHTML = ""},1000)
}

function onGot(item) {
  cURL.value = item.backURL
  csURL.value = item.backCLR
}

let gettingItem = browser.storage.local.get();
gettingItem.then(onGot,function(errc) {alert(errc)});