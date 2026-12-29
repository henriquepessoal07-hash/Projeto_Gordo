(function () {
  "use strict";

  document.addEventListener("contextmenu", function (event) {
    event.preventDefault();
  });

  document.addEventListener("dragstart", function (event) {
    event.preventDefault();
  });

  document.addEventListener("selectstart", function (event) {
    event.preventDefault();
  });

  document.addEventListener("copy", function (event) {
    event.preventDefault();
  });

  document.addEventListener("keydown", function (event) {
    var key = event.key ? event.key.toUpperCase() : "";
    var blockedShortcut =
      event.keyCode === 123 ||
      (event.ctrlKey && ["U", "S", "P", "A"].includes(key)) ||
      (event.ctrlKey && event.shiftKey && ["I", "J", "C"].includes(key)) ||
      (event.metaKey && ["U", "S", "P", "A"].includes(key));

    if (blockedShortcut) {
      event.preventDefault();
      event.stopPropagation();
    }
  });
})();
