/* grainfield: single product page behaviour */
(function ($) {
	'use strict';

	// + Specs / + About toggles
	$('[data-toggle-box]').each(function () {
		var $box = $(this);
		$box.find('.toggle__head').on('click', function () {
			$box.toggleClass('is-open');
			$(this).contents().first()[0].nodeValue = $box.hasClass('is-open') ? '– ' : '+ ';
		});
	});

	// add to cart (no checkout in this snapshot)
	var count = 0;
	$('[data-add-to-cart]').on('click', function (e) {
		e.preventDefault();
		count += 1;
		$('[data-cart-count]').text(count);
		var $n = $('<div class="woocommerce-message" role="alert">“Platform Weather” has been added to your basket.</div>');
		$('[data-notices]').empty().append($n);
		setTimeout(function () { $n.fadeOut(300, function () { $n.remove(); }); }, 2600);
	});

	// floating buy button once the original has scrolled away, until the gallery ends
	var $anchor = $('[data-buy-anchor]');
	var $float = $('[data-buy-float]');
	var $stop = $('.grainfield-actions');
	function updateFloat() {
		var top = $(window).scrollTop();
		var passed = $anchor.offset().top + $anchor.outerHeight() < top + 96;
		var beforeEnd = $stop.offset().top > top + $(window).height() / 2;
		$float.toggleClass('is-visible', passed && beforeEnd).attr('aria-hidden', !(passed && beforeEnd));
	}
	$(window).on('scroll resize', updateFloat);
	updateFloat();

	// see more: reveal the hidden gallery row
	$('[data-see-more]').on('click', function () {
		var $more = $('[data-more]');
		var show = $more.first().prop('hidden');
		$more.prop('hidden', !show);
		$(this).html('<span class="arrow">' + (show ? '↖' : '↘') + '</span> ' + (show ? 'see less' : 'see more'));
	});

	// related products carousel
	$('[data-carousel]').each(function () {
		var $c = $(this), $stage = $c.find('[data-carousel-stage]'), i = 0;
		function step() { return $stage.children().first().outerWidth(true) + 8; }
		function maxIndex() {
			var visible = Math.floor($c.find('.owl-stage-outer').width() / step());
			return Math.max(0, $stage.children().length - visible);
		}
		function go(n) {
			i = Math.min(Math.max(n, 0), maxIndex());
			$stage.css('transform', 'translateX(' + (-i * step()) + 'px)');
		}
		$c.find('[data-carousel-prev]').on('click', function () { go(i - 1); });
		$c.find('[data-carousel-next]').on('click', function () { go(i + 1); });
	});
})(jQuery);
