// Animasi entrance seluruh halaman, arah A tenang editorial.
// GSAP + ScrollTrigger dimuat lokal dari assets/vendor, jalan tanpa internet.
// Setiap animasi hanya berjalan sekali.
(function () {
  if (!window.gsap) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  // Hero, jalan saat halaman dibuka
  var mobile = window.matchMedia("(max-width: 760px)").matches;
  var imgEnd = mobile ? 1.35 : 1;

  gsap.set(".hero-img", {
    scale: imgEnd * 1.07,
    transformOrigin: "center bottom",
  });
  gsap.set(".deco", { opacity: 0, y: -14 });
  gsap.set(".hero h1", { yPercent: 115 });
  gsap.set(".hero-text", { opacity: 0, y: 18 });
  gsap.set(".chips span", { opacity: 0, y: 16 });

  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .to(".hero-img", { scale: imgEnd, duration: 2.3, ease: "power2.out" }, 0)
    .to(".deco", { opacity: 1, y: 0, duration: 1.0 }, 0.2)
    .to(".hero h1", { yPercent: 0, duration: 1.45, ease: "power4.out" }, 0.35)
    .to(".hero-text", { opacity: 1, y: 0, duration: 1.1 }, 0.85)
    .to(
      ".chips span",
      { opacity: 1, y: 0, duration: 0.85, stagger: 0.09 },
      1.1,
    );

  if (!window.ScrollTrigger) return;

  // Komponen di bawah hero, muncul sekali saat masuk layar
  function reveal(targets, trigger, stagger) {
    var els = gsap.utils.toArray(targets);
    if (!els.length) return;
    gsap.set(els, { opacity: 0, y: 26 });
    gsap.to(els, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: stagger || 0,
      clearProps: "transform",
      scrollTrigger: { trigger: trigger, start: "top 88%", once: true },
    });
  }

  // Kepala tiap bagian
  gsap.utils.toArray(".shead").forEach(function (head) {
    reveal(head.children, head, 0.12);
  });

  // 01 Perangkat Desa: kotak pimpinan, kolom kelompok, baris orang, akordeon mobile
  reveal(".p-leader .box", ".perangkat .p-leader", 0);
  reveal(".perangkat .p-col", ".perangkat .p-cols", 0.14);
  reveal(".perangkat .tree li", ".perangkat .p-cols", 0.045);
  reveal(".p-mobile details", ".p-mobile", 0.14);

  // 02 Lembaga Mitra dan 03 Ketua RW: kedua tampilan A dan D
  reveal(".lembaga .view-a .col", ".lembaga .view-a", 0.14);
  reveal(".lembaga .view-d .dblock", ".lembaga", 0.14);
  reveal(".rw .view-a .col", ".rw .view-a", 0.1);
  reveal(".rw .view-d .dblock", ".rw", 0.1);

  // 04 Pengurus RT: toolbar, lalu tiap kelompok dusun saat gilirannya tiba
  reveal(".rt-section .toolbar", ".rt-section .toolbar", 0);
  gsap.utils.toArray(".dusun-group").forEach(function (group) {
    reveal(group, group, 0);
  });

  // Footer
  reveal("footer > *", "footer", 0.12);
})();
