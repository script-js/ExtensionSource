function onGot(item) {
  document.getElementById("gb").style.background = "none";
  document.body.style = "background-image: url(" + item.backURL + "); background-repeat: no-repeat;   background-size: cover;";
  document.querySelector('[role="contentinfo"]').style.background = item.backCLR
}

let gettingItem = browser.storage.local.get();
gettingItem.then(onGot,function(errc) {alert(errc)});