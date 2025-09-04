$(function () {
  const $navLinks = $(".nav-links a");
  if (!$navLinks.length) return;

  const sections = $navLinks
    .map(function () {
      const hash = $(this).attr("href");
      if (!hash || hash.charAt(0) !== "#") return null;
      const $section = $(hash);
      if (!$section.length) return null;
      return { hash, $link: $(this), $section, top: 0 };
    })
    .get();

  const getHeaderH = () => {
    const v = getComputedStyle(document.documentElement).getPropertyValue(
      "--header-h"
    );
    const n = parseInt(v, 10);
    return isNaN(n) ? 64 : n;
  };

  let headerH = getHeaderH();

  const setActive = (hash) => {
    $navLinks.each(function () {
      $(this).toggleClass("is-active", $(this).attr("href") === hash);
    });
  };

  const calcOffsets = () => {
    headerH = getHeaderH();
    sections.forEach((s) => {
      s.top = s.$section.offset().top - headerH - 8;
    });
    onScroll();
  };

  const onScroll = () => {
    const y = $(window).scrollTop();
    let current = sections[0] || null;
    for (let i = 0; i < sections.length; i++) {
      if (y >= sections[i].top) current = sections[i];
      else break;
    }
    if (current) setActive(current.hash);
  };

  const debounce = (fn, wait = 150) => {
    let t;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, wait);
    };
  };

  $navLinks.on("click", function () {
    setActive($(this).attr("href"));
  });

  $(window).on("scroll", onScroll);
  $(window).on("resize", debounce(calcOffsets, 150));
  $(window).on("load", calcOffsets);

  calcOffsets();
});
