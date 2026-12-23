/**
* @license Apache-2.0
*
* Copyright (c) 2026 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/

/* eslint-disable no-restricted-syntax */

'use strict';

/*
* This script turns section headings into links to themselves.
*
* ## Notes
*
* -   Ghost generates an `id` for each heading from the heading text. By default, a heading links to that `id`.
*
* -   Authors can override the default by placing an empty anchor (e.g., `<a name="constructor"></a>`) on its own line before a heading or at the start of a heading. The heading then links to the anchor.
*
* -   An overriding anchor is moved into its heading, and the generated `id` is left in place, so links to either one resolve.
*
* -   The link wraps the heading text, rather than sitting beside it, so that the accessible name of the heading does not change. The `#` symbol is added in `css/heading_anchors.css`.
*/
(function main() {
	var HEADINGS = '.gh-content > h2, .gh-content > h3, .gh-content > h4';

	var headings;
	var i;

	headings = document.querySelectorAll( HEADINGS );
	for ( i = 0; i < headings.length; i++ ) {
		processHeading( headings[ i ] );
	}

	/**
	* Links a heading to itself.
	*
	* ## Notes
	*
	* -   Links cannot be nested, so a heading which already contains a link is left alone.
	*
	* @private
	* @param {Element} heading - heading element
	*/
	function processHeading( heading ) {
		var anchor;
		var hash;

		if ( heading.querySelector( 'a[href]' ) ) {
			return;
		}
		anchor = findAnchor( heading );
		hash = ( anchor ) ? anchorName( anchor ) : generatedId( heading );
		if ( hash ) {
			linkHeading( heading, anchor, hash );
		}
	}

	/**
	* Finds an author-provided anchor for a heading.
	*
	* ## Notes
	*
	* -   An anchor on its own line is a sibling of the heading when written in an HTML card and is wrapped in a paragraph when written in a Markdown card.
	*
	* @private
	* @param {Element} heading - heading element
	* @returns {(Element|null)} anchor element
	*/
	function findAnchor( heading ) {
		var prev;

		if ( isAnchor( heading.firstElementChild ) ) {
			return heading.firstElementChild;
		}
		prev = heading.previousElementSibling;
		if ( isAnchor( prev ) ) {
			return prev;
		}
		if (
			prev &&
			prev.tagName === 'P' &&
			prev.children.length === 1 &&
			prev.textContent.trim() === '' &&
			isAnchor( prev.firstElementChild )
		) {
			return prev.firstElementChild;
		}
		return null;
	}

	/**
	* Tests whether an element is an empty, named anchor.
	*
	* @private
	* @param {(Element|null)} el - element to test
	* @returns {boolean} boolean result
	*/
	function isAnchor( el ) {
		return (
			el !== null &&
			el.tagName === 'A' &&
			!el.hasAttribute( 'href' ) &&
			el.childNodes.length === 0 &&
			anchorName( el ) !== ''
		);
	}

	/**
	* Returns the name of an anchor.
	*
	* @private
	* @param {Element} anchor - anchor element
	* @returns {string} name
	*/
	function anchorName( anchor ) {
		return anchor.id || anchor.getAttribute( 'name' ) || '';
	}

	/**
	* Returns the generated `id` of a heading, if the `id` resolves to the heading.
	*
	* ## Notes
	*
	* -   Markdown cards do not de-duplicate heading ids, and a fragment only ever resolves to the first match.
	*
	* @private
	* @param {Element} heading - heading element
	* @returns {string} `id` or an empty string
	*/
	function generatedId( heading ) {
		return ( document.getElementById( heading.id ) === heading ) ? heading.id : '';
	}

	/**
	* Wraps the contents of a heading in a link.
	*
	* @private
	* @param {Element} heading - heading element
	* @param {(Element|null)} anchor - author-provided anchor
	* @param {string} hash - link target (without `#`)
	*/
	function linkHeading( heading, anchor, hash ) {
		var parent;
		var link;

		if ( anchor ) {
			parent = anchor.parentElement;
			heading.insertBefore( anchor, heading.firstChild );

			// Remove the emptied paragraph, which would otherwise add space above the heading...
			if ( parent.tagName === 'P' ) {
				parent.remove();
			}
		}
		link = document.createElement( 'a' );
		link.className = 'gh-heading-anchor';
		link.setAttribute( 'href', '#' + hash );
		while ( heading.lastChild && heading.lastChild !== anchor ) {
			link.insertBefore( heading.lastChild, link.firstChild );
		}
		heading.appendChild( link );
	}
})();
