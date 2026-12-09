(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.documentElement.classList.add("vcp-x-motion");

  var nodes = document.querySelectorAll(
    ".vcp-x-hero-copy, .vcp-x-section .vcp-x-wrap > *, .vcp-x-offer, .vcp-x-card, .vcp-x-row, .vcp-x-band .vcp-x-wrap, .vcp-x-life figure"
  );

  nodes.forEach(function (node) {
    node.classList.add("vcp-x-reveal");
  });

  if (!("IntersectionObserver" in window)) {
    nodes.forEach(function (node) {
      node.classList.add("is-in");
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
  );

  nodes.forEach(function (node) {
    observer.observe(node);
  });
})();
