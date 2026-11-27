(function () {
  'use strict';
  var year = String(new Date().getFullYear());
  document.querySelectorAll('.copyright-year').forEach(function (el) {
    el.textContent = year;
  });
})();
