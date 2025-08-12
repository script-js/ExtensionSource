gbtn.addEventListener("click", function () {
    var filter1 = rediri.value.replace("www.youtube.com/watch", "ytsimplified.pages.dev/")
    var filter2 = filter1.replace("youtu.be/", "ytsimplified.pages.dev/?v=")
    window.open(filter2.replace("youtube.com/watch", "ytadblock.script-js.repl.co/"))
})