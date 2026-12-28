/* grainfield theme: header panels + consent box */
(function ($) {
	'use strict';

	// header: search field and burger panel
	$('[data-toggle="search"]').on('click', function () {
		var $f = $('[data-panel="search"]').toggleClass('is-open');
		if ($f.hasClass('is-open')) $f.find('input').trigger('focus');
	});
	$('[data-toggle="menu"]').on('click', function () {
		var $p = $('[data-panel="menu"]').toggleClass('is-open');
		$p.attr('aria-hidden', !$p.hasClass('is-open'));
	});
	$(document).on('keydown', function (e) {
		if (e.key === 'Escape') $('[data-panel]').removeClass('is-open');
	});

	// consent box
	var KEY = 'gf_consent';
	var stored = null;
	try { stored = window.localStorage.getItem(KEY); } catch (err) {}
	var $box = $('[data-consent]');
	if (stored) $box.addClass('is-hidden');
	function close(value) {
		try { window.localStorage.setItem(KEY, value); } catch (err) {}
		$box.addClass('is-hidden');
	}
	$('[data-consent-all]').on('click', function () { $('[data-consent-opt]').prop('checked', true); close('all'); });
	$('[data-consent-save]').on('click', function () {
		close($('[data-consent-opt]:checked').length ? 'custom' : 'necessary');
	});
	$('[data-consent-min]').on('click', function () { close('necessary'); });
})(jQuery);
