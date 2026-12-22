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

// Accordion Lembaga Mitra hanya di mobile. Di desktop semua blok terbuka.
(function () {
  var mobile = window.matchMedia("(max-width: 760px)");
  var blocks = document.querySelectorAll(".lembaga .view-d .dblock");
  if (!blocks.length) return;

  function sync() {
    blocks.forEach(function (block, index) {
      block.open = mobile.matches ? index === 0 : true;
    });
  }

  blocks.forEach(function (block) {
    block.addEventListener("toggle", function () {
      if (!mobile.matches && !block.open) block.open = true;
    });
  });

  sync();
  mobile.addEventListener("change", sync);
})();

// Animasi buka-tutup accordion: Struktur Desa (mobile) dan Lembaga Mitra (mobile).
(function () {
  if (!window.Element || !Element.prototype.animate) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mobile = window.matchMedia("(max-width: 760px)");

  function panel(details) {
    for (var i = 0; i < details.children.length; i++) {
      if (details.children[i].tagName !== "SUMMARY") return details.children[i];
    }
    return null;
  }

  function openPanel(details) {
    var p = panel(details);
    if (!p) return;
    p.style.overflow = "hidden";
    details.open = true;
    var anim = p.animate(
      [
        { height: "0px", opacity: 0 },
        { height: p.scrollHeight + "px", opacity: 1 },
      ],
      { duration: 340, easing: "cubic-bezier(0.22, 0.8, 0.28, 1)" },
    );
    anim.onfinish = function () {
      p.style.overflow = "";
    };
  }

  function closePanel(details) {
    var p = panel(details);
    if (!p) return;
    p.style.overflow = "hidden";
    var anim = p.animate(
      [
        { height: p.scrollHeight + "px", opacity: 1 },
        { height: "0px", opacity: 0 },
      ],
      { duration: 260, easing: "cubic-bezier(0.4, 0, 0.6, 1)" },
    );
    anim.onfinish = function () {
      details.open = false;
      p.style.overflow = "";
    };
  }

  document
    .querySelectorAll(".p-mobile details, .lembaga .view-d .dblock")
    .forEach(function (details) {
      var summary = details.querySelector("summary");
      if (!summary) return;
      summary.addEventListener("click", function (e) {
        if (reduce.matches) return;
        if (details.classList.contains("dblock") && !mobile.matches) return;
        e.preventDefault();
        if (details.open) closePanel(details);
        else openPanel(details);
      });
    });
})();
