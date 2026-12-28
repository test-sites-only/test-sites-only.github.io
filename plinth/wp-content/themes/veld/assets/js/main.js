/**
 * VEL theme scripts
 * Site recording player, project slider, language menu, newsletter popup.
 */
( function () {
	'use strict';

	var SLIDES = [
		{ no: 'Project 38', name: 'the Quarry House', year: '2022' },
		{ no: 'Project 39', name: 'the Public Baths', year: '2023' },
		{ no: 'Project 40', name: 'the Hill Library', year: '2024' },
		{ no: 'Project 41', name: 'the Ramp School', year: '2025' },
		{ no: 'Project 42', name: 'the Orchard Pavilion', year: '2025' },
		{ no: 'Project 43', name: 'the Workshop Yard', year: '2026' }
	];

	function pad( n ) { return ( n < 10 ? '0' : '' ) + n; }

	function initRecorder( el ) {
		var play = el.querySelector( '[data-recorder-play]' );
		var bar = el.querySelector( '[data-recorder-progress]' );
		var out = el.querySelector( '[data-recorder-time]' );
		var line = el.querySelector( '[data-recorder-timeline]' );
		var length = 312, t = 0, timer = null;
		function render() {
			bar.style.width = ( t / length * 100 ) + '%';
			out.textContent = pad( Math.floor( t / 60 ) ) + '.' + pad( Math.floor( t % 60 ) ) + 's';
		}
		play.addEventListener( 'click', function () {
			if ( timer ) { clearInterval( timer ); timer = null; el.classList.remove( 'is-playing' ); return; }
			el.classList.add( 'is-playing' );
			timer = setInterval( function () { t = ( t + 1 ) % length; render(); }, 1000 );
		} );
		line.addEventListener( 'click', function ( e ) {
			var r = line.getBoundingClientRect();
			t = Math.round( ( e.clientX - r.left ) / r.width * length );
			render();
		} );
	}

	function initSlider( el ) {
		var track = el.querySelector( '[data-slider-track]' );
		var slides = track.children;
		var step = 380 + 412, i = 3;
		function go( k ) {
			i = ( k + slides.length ) % slides.length;
			track.style.transform = 'translateX(' + ( -190 - i * step ) + 'px)';
			el.querySelector( '[data-slider-counter]' ).textContent = pad( i + 1 ) + '/' + pad( slides.length );
			el.querySelector( '[data-slider-no]' ).textContent = SLIDES[ i ].no;
			el.querySelector( '[data-slider-name]' ).textContent = SLIDES[ i ].name;
			el.querySelector( '[data-slider-year]' ).textContent = SLIDES[ i ].year;
		}
		el.querySelector( '[data-slider-prev]' ).addEventListener( 'click', function () { go( i - 1 ); } );
		el.querySelector( '[data-slider-next]' ).addEventListener( 'click', function () { go( i + 1 ); } );
		go( i );
	}

	function initLanguage() {
		var btn = document.querySelector( '[data-lang-toggle]' );
		var list = document.querySelector( '[data-lang-list]' );
		var sym = document.querySelector( '[data-lang-symbol]' );
		if ( ! btn ) { return; }
		btn.addEventListener( 'click', function () {
			list.hidden = ! list.hidden;
			sym.textContent = list.hidden ? '+' : '−';
		} );
	}

	function initNewsletter( el ) {
		var closed = false;
		try { closed = sessionStorage.getItem( 'veld-newsletter' ) === 'closed'; } catch ( e ) {}
		if ( closed ) { el.hidden = true; return; }
		el.querySelector( '[data-newsletter-close]' ).addEventListener( 'click', function () {
			el.hidden = true;
			try { sessionStorage.setItem( 'veld-newsletter', 'closed' ); } catch ( e ) {}
		} );
		el.querySelector( '[data-newsletter-form]' ).addEventListener( 'submit', function ( e ) {
			e.preventDefault();
			el.querySelector( '[data-newsletter-done]' ).hidden = false;
			this.reset();
		} );
	}

	document.addEventListener( 'DOMContentLoaded', function () {
		var r = document.querySelector( '[data-recorder]' );
		if ( r ) { initRecorder( r ); }
		var s = document.querySelector( '[data-slider]' );
		if ( s ) { initSlider( s ); }
		initLanguage();
		var n = document.querySelector( '[data-newsletter]' );
		if ( n ) { initNewsletter( n ); }
	} );
}() );
