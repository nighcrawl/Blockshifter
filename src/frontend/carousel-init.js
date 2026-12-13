import Splide from '@splidejs/splide';
import { __ } from '@wordpress/i18n';
import '@splidejs/splide/css/core';
import './carousel-nav.css';
import './carousel-layout.css';

/**
 * Splide's own ARIA labels, translated through WordPress (Splide ships them
 * in English only). Built lazily so translations loaded by
 * `wp_set_script_translations()` are in place when the strings are read.
 */
export function getSplideI18n() {
	return {
		prev: __( 'Previous slide', 'blockshifter' ),
		next: __( 'Next slide', 'blockshifter' ),
		first: __( 'Go to first slide', 'blockshifter' ),
		last: __( 'Go to last slide', 'blockshifter' ),
		/* translators: %s: slide number. */
		slideX: __( 'Go to slide %s', 'blockshifter' ),
		/* translators: %s: page number. */
		pageX: __( 'Go to page %s', 'blockshifter' ),
		play: __( 'Start autoplay', 'blockshifter' ),
		pause: __( 'Pause autoplay', 'blockshifter' ),
		/* translators: ARIA role description of the carousel container. */
		carousel: __( 'carousel', 'blockshifter' ),
		/* translators: ARIA role description of a single slide. */
		slide: __( 'slide', 'blockshifter' ),
		select: __( 'Select a slide to show', 'blockshifter' ),
		/* translators: 1: current slide number, 2: total number of slides. */
		slideLabel: __( '%s of %s', 'blockshifter' ),
	};
}

/**
 * Mount a Splide instance on every carousel wrapper found in `root`.
 * Default settings only (ADR-driven per-carousel config lands in a later
 * ticket) — Splide provides its own keyboard/ARIA behaviour out of the box.
 */
export function mountCarousels( root = document ) {
	const i18n = getSplideI18n();

	root.querySelectorAll( '.splide' ).forEach( ( element ) => {
		new Splide( element, { i18n } ).mount();
	} );
}

if ( typeof document !== 'undefined' ) {
	document.addEventListener( 'DOMContentLoaded', () => mountCarousels() );
}
