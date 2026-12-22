// Filter dusun per bagian dan pencarian nama pengurus RT.
(function () {
  function visible(el) {
    return el.style.display !== "none";
  }

  // Sembunyikan kelompok yang semua isinya tersembunyi.
  function refreshGroups(section) {
    section
      .querySelectorAll(
        ".p-col, .col, .dblock, .rwgroup, .dusun-group, details",
      )
      .forEach(function (group) {
        var items = group.querySelectorAll("[data-dusun]");
        if (!items.length) return;
        var any = Array.prototype.some.call(items, visible);
        group.style.display = any ? "" : "none";
      });
  }

  document.querySelectorAll(".filterable").forEach(function (section) {
    var chips = section.querySelectorAll(".chip");
    var search = section.querySelector('input[type="search"]');
    var empty = section.querySelector(".empty");
    var active = "semua";

    function apply() {
      var query = search ? search.value.trim().toLowerCase() : "";
      var shown = 0;
      section.querySelectorAll("[data-dusun]").forEach(function (item) {
        // Kelompok besar (kolom dusun, blok label, grup dusun RT) diatur refreshGroups,
        // kecuali blok RT yang ikut pencarian.
        var isGroup =
          item.classList.contains("col") ||
          item.classList.contains("dblock") ||
          item.classList.contains("dusun-group");
        if (isGroup) {
          item.style.display =
            active === "semua" || item.dataset.dusun === active ? "" : "none";
          return;
        }
        var matchDusun = active === "semua" || item.dataset.dusun === active;
        var matchSearch =
          !query || item.textContent.toLowerCase().indexOf(query) !== -1;
        var show = matchDusun && matchSearch;
        item.style.display = show ? "" : "none";
        if (show) shown++;
      });
      refreshGroups(section);
      if (empty) empty.hidden = shown !== 0;
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) {
          c.classList.remove("on");
        });
        chip.classList.add("on");
        active = chip.dataset.filter;
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);
  });
})();
