/**
 * Hero slider: starts Slick on every [data-hero-slider] element and keeps it
 * in sync with the theme editor (re-renders, block selection).
 * Requires jquery.min.js and slick.min.js, loaded before this file.
 */
(function ($) {
  if (!$ || !$.fn.slick) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function init(scope) {
    $(scope)
      .find('[data-hero-slider]')
      .addBack('[data-hero-slider]')
      .each(function () {
        const $slider = $(this);
        if ($slider.hasClass('slick-initialized')) return;

        const data = this.dataset;
        const slideCount = $slider.children().length;

        $slider.slick({
          rows: 0,
          slidesToShow: 1,
          fade: true,
          speed: 700,
          infinite: true,
          autoplay: data.autoplay === 'true' && !reduceMotion.matches && slideCount > 1,
          autoplaySpeed: Number(data.speed) || 5000,
          pauseOnHover: true,
          pauseOnFocus: true,
          dots: data.dots === 'true' && slideCount > 1,
          arrows: data.arrows === 'true' && slideCount > 1,
          prevArrow: `<button type="button" class="hero-slider__arrow hero-slider__arrow--prev" aria-label="${data.prevLabel}">&#8249;</button>`,
          nextArrow: `<button type="button" class="hero-slider__arrow hero-slider__arrow--next" aria-label="${data.nextLabel}">&#8250;</button>`,
          customPaging: (_slick, i) =>
            $('<button type="button" />').attr('aria-label', data.dotLabel.replace('__N__', i + 1)),
        });
      });
  }

  function destroy(scope) {
    $(scope).find('.slick-initialized[data-hero-slider]').slick('unslick');
  }

  $(() => init(document));

  // Theme editor support.
  document.addEventListener('shopify:section:load', (event) => init(event.target));
  document.addEventListener('shopify:section:unload', (event) => destroy(event.target));

  document.addEventListener('shopify:block:select', (event) => {
    const $slide = $(event.target).closest('.slick-slide');
    const $slider = $slide.closest('.slick-initialized[data-hero-slider]');
    if (!$slider.length) return;
    $slider.slick('slickPause').slick('slickGoTo', Number($slide.attr('data-slick-index')));
  });

  document.addEventListener('shopify:block:deselect', (event) => {
    const $slider = $(event.target).closest('.slick-initialized[data-hero-slider]');
    if ($slider.length && $slider.slick('slickGetOption', 'autoplay')) $slider.slick('slickPlay');
  });
})(window.jQuery);
