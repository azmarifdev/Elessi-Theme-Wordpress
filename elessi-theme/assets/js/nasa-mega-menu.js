/**
 * Premium Mega Menu — Hover Controller + Mobile Injector
 *
 * Desktop: Detects hover on the "Shop" menu item and toggles the mega menu.
 * Mobile:  Injects WooCommerce categories under "Shop" in the rendered
 *          accordion (#mobile-navigation) after init_menu_mobile() completes.
 *          Uses nasa_after_load_mobile_menu event (not template manipulation).
 * Data:    Reads from <script id="nasa-mm-mobile-data" type="application/json">.
 * Uses the existing Elessi jQuery environment.
 */
(function ($) {
    'use strict';

    /* =================================================================
     * DESKTOP: Mega Menu Hover
     * ================================================================= */

    var $shopItem = null;
    var $megaMenu = null;
    var megaTimeout = null;
    var megaDelay = 150;

    /**
     * Find the "Shop" menu item in the primary navigation.
     * Matches by: data-nasa-mm attribute, class, text content, or href.
     */
    function findShopMenuItem($nav) {
        if (!$nav || !$nav.length) return null;
        var $shop = null;
        $nav.children('li').each(function () {
            // Priority 1: explicit data attribute or class
            if ($(this).attr('data-nasa-mm') === 'shop' || $(this).hasClass('nasa-mm-shop')) {
                $shop = $(this);
                return false;
            }
            // Priority 2: anchor text or href matching
            var $link = $(this).find('> a');
            var text = $link.text().trim().toLowerCase();
            var href = ($link.attr('href') || '').replace(/\/$/, '');
            if (text === 'shop' || href === '/shop' || href.endsWith('/shop')) {
                $shop = $(this);
                return false;
            }
        });
        return $shop;
    }

    /**
     * Attach hover events for desktop mega menu.
     */
    function bindDesktopEvents() {
        if (!$shopItem || !$shopItem.length || !$megaMenu || !$megaMenu.length) return;

        $shopItem.off('.nasa-mm');
        $megaMenu.off('.nasa-mm');

        $shopItem.on('mouseenter.nasa-mm', function () {
            clearTimeout(megaTimeout);
            $megaMenu.addClass('nasa-mm-active');
        });

        $shopItem.on('mouseleave.nasa-mm', function () {
            megaTimeout = setTimeout(function () {
                $megaMenu.removeClass('nasa-mm-active');
            }, megaDelay);
        });

        $megaMenu.on('mouseenter.nasa-mm', function () {
            clearTimeout(megaTimeout);
            $megaMenu.addClass('nasa-mm-active');
        });

        $megaMenu.on('mouseleave.nasa-mm', function () {
            megaTimeout = setTimeout(function () {
                $megaMenu.removeClass('nasa-mm-active');
            }, megaDelay);
        });
    }

    /**
     * Init desktop mega menu.
     */
    function initDesktopMegaMenu() {
        if (window.innerWidth <= 767) {
            if ($megaMenu) $megaMenu.removeClass('nasa-mm-active');
            return;
        }

        $shopItem = findShopMenuItem($('#site-navigation'));
        $megaMenu = $('.nasa-mega-menu-wrap');

        if (!$shopItem || !$megaMenu || !$megaMenu.length) return;

        bindDesktopEvents();

        // Close on outside click
        $(document)
            .off('.nasa-mm-close')
            .on('click.nasa-mm-close', function (e) {
                if ($megaMenu && $megaMenu.hasClass('nasa-mm-active')) {
                    if (!$(e.target).closest($shopItem).length && !$(e.target).closest($megaMenu).length) {
                        $megaMenu.removeClass('nasa-mm-active');
                    }
                }
            });
    }

    /* =================================================================
     * MOBILE: Inject categories into rendered menu
     * ================================================================= */

    /**
     * Decode HTML entities in a string (safety net for encoded data).
     */
    function decodeHtmlEntities(str) {
        if (!str) return '';
        var txt = document.createElement('textarea');
        txt.innerHTML = str;
        return txt.value;
    }

    /**
     * Build one category <li> element with optional children.
     * Uses safe jQuery DOM methods (no HTML string concatenation for user data).
     */
    function buildCategoryLi(cat) {
        var name = decodeHtmlEntities(cat.name || '');
        var $li = $('<li class="menu-item nasa-mm-mobile-item"></li>');
        var $a = $('<a class="nasa-title-menu"></a>');
        $a.attr('href', cat.url || '#');
        $a.attr('title', name);
        $a.text(name);

        if (cat.children && cat.children.length) {
            $a.append(
                '<span class="nasa-has-items-child">' +
                    '<svg width="10" height="10" viewBox="0 0 32 32" fill="currentColor">' +
                    '<path d="M15.233 19.175l0.754 0.754 6.035-6.035-0.754-0.754-5.281 5.281-5.256-5.256-0.754 0.754 3.013 3.013z">' +
                    '</path></svg></span>',
            );

            var $subUl = $('<ul class="sub-menu"></ul>');
            $.each(cat.children, function (j, child) {
                var childName = decodeHtmlEntities(child.name || '');
                var $childLi = $('<li class="menu-item nasa-mm-mobile-item"></li>');
                var $childA = $('<a class="nasa-title-menu"></a>');
                $childA.attr('href', child.url || '#');
                $childA.attr('title', childName);
                $childA.text(childName);
                $childLi.append($childA);
                $subUl.append($childLi);
            });
            $li.append($subUl);
        }

        $li.prepend($a);
        return $li;
    }

    /**
     * Inject WC categories into the already-built mobile menu (#mobile-navigation).
     *
     * Runs AFTER init_menu_mobile() has built the DOM, so we manipulate
     * the rendered menu directly — no template serialization issues.
     */
    function injectCategoriesIntoRenderedMenu() {
        console.log('[NASA-MM] injectCategoriesIntoRenderedMenu() called');

        var $data = $('#nasa-mm-mobile-data');
        console.log('[NASA-MM] #nasa-mm-mobile-data found:', $data.length);
        if (!$data.length) return;

        // Read JSON from <script type="application/json"> tag content
        var cats;
        try {
            cats = JSON.parse($data.text());
        } catch (e) {
            console.log('[NASA-MM] ERROR parsing categories JSON:', e);
            return;
        }
        console.log('[NASA-MM] Categories data:', cats ? cats.length + ' items' : 'null/empty');
        if (!cats || !cats.length) return;

        var $nav = $('#mobile-navigation');
        console.log('[NASA-MM] #mobile-navigation found:', $nav.length);
        if (!$nav.length) return;

        // Find "Shop" <li> in the rendered mobile menu
        var $shopLi = null;
        $nav.children('li').each(function () {
            // Priority 1: explicit data attribute or class
            if ($(this).attr('data-nasa-mm') === 'shop' || $(this).hasClass('nasa-mm-shop')) {
                $shopLi = $(this);
                return false;
            }
            // Priority 2: anchor text or href matching
            var $link = $(this).children('a').first();
            var text = $link.text().trim().toLowerCase();
            var href = ($link.attr('href') || '').replace(/\/$/, '');
            console.log('[NASA-MM] Menu item:', text, '| href:', href);
            if (text === 'shop' || href === '/shop' || href.endsWith('/shop')) {
                $shopLi = $(this);
                return false;
            }
        });

        console.log('[NASA-MM] Shop <li> found:', $shopLi ? $shopLi.length : 0);
        if (!$shopLi || !$shopLi.length) {
            console.log('[NASA-MM] ERROR: Could not find "Shop" menu item in mobile navigation!');
            return;
        }

        // Remove any previously injected items (clean re-injection)
        $shopLi.find('.nasa-mm-mobile-item').remove();

        // Build all category <li> elements
        var $catItems = $();
        $.each(cats, function (i, cat) {
            $catItems = $catItems.add(buildCategoryLi(cat));
        });
        if (!$catItems.length) return;

        // Wrap categories in proper dropdown structure
        var $existingDropdown = $shopLi.children('.nav-dropdown-mobile').first();

        if ($existingDropdown.length) {
            // Reuse existing dropdown — append into its <ul>
            var $existingUl = $existingDropdown.children('ul.sub-menu').first();
            if ($existingUl.length) {
                $existingUl.append($catItems);
            } else {
                $existingDropdown.append($catItems);
            }
        } else {
            // No dropdown yet — create one with accordion elements
            var $catUl = $('<ul class="sub-menu"></ul>').append($catItems);
            var $newDropdown = $('<div class="nav-dropdown-mobile"></div>').append($catUl);

            // Insert after the Shop link (not a.accordion if it exists)
            var $shopLink = $shopLi.children('a').not('.accordion').first();
            if ($shopLink.length) {
                $shopLink.after($newDropdown);
            } else {
                // Fallback: just append
                $shopLi.append($newDropdown);
            }

            // Add accordion toggle (only if not already present from theme)
            if (!$shopLi.children('a.accordion').length) {
                $shopLi.prepend('<a href="javascript:void(0);" class="accordion"></a>');
            }
            $shopLi.addClass('li_accordion');
            $newDropdown.hide();
        }

        // Process child categories that have their own children:
        // wrap sub-menus in nav-dropdown-mobile and add accordion toggles
        // NOTE: Use .children().find() instead of .find('> ...') for cross-version jQuery safety
        $shopLi
            .children('.nav-dropdown-mobile')
            .find('li')
            .each(function () {
                var $li = $(this);
                var $subMenu = $li.children('ul.sub-menu');
                if ($subMenu.length) {
                    $li.addClass('li_accordion');
                    if (!$li.children('a.accordion').length) {
                        $li.prepend('<a href="javascript:void(0);" class="accordion"></a>');
                    }
                    if (!$subMenu.parent('.nav-dropdown-mobile').length) {
                        $subMenu.wrap('<div class="nav-dropdown-mobile"></div>');
                    }
                    $li.children('.nav-dropdown-mobile').hide();
                }
            });

        // Add expand/collapse arrow to the Shop link itself
        var $shopLinkEl = $shopLi.children('a').not('.accordion').first();
        if ($shopLinkEl.length && !$shopLinkEl.find('.nasa-has-items-child').length) {
            $shopLinkEl.append(
                '<span class="nasa-has-items-child">' +
                    '<svg width="10" height="10" viewBox="0 0 32 32" fill="currentColor">' +
                    '<path d="M15.233 19.175l0.754 0.754 6.035-6.035-0.754-0.754-5.281 5.281-5.256-5.256-0.754 0.754 3.013 3.013z">' +
                    '</path></svg></span>',
            );
        }

        console.log('[NASA-MM] ✅ Categories injected successfully into mobile menu');
        console.log('[NASA-MM] Shop children after injection:', $shopLi.children().length);
    }

    /* =================================================================
     * INITIALIZATION
     * ================================================================= */

    $(document).ready(function () {
        console.log('[NASA-MM] Script loaded, jQuery ready');

        initDesktopMegaMenu();

        // Inject categories AFTER init_menu_mobile completes building the DOM
        $('body').on('nasa_after_load_mobile_menu', function () {
            console.log('[NASA-MM] nasa_after_load_mobile_menu fired');
            injectCategoriesIntoRenderedMenu();
        });

        // Make arrow icon toggle accordion instead of navigating
        $('body').on('click', '#mobile-navigation .nasa-has-items-child', function (e) {
            console.log('[NASA-MM] Arrow clicked');
            e.preventDefault();
            e.stopPropagation();
            var $li = $(this).closest('li.li_accordion');
            console.log('[NASA-MM] Closest li.li_accordion:', $li.length);
            if ($li.length) {
                var $toggle = $li.children('a.accordion').first();
                console.log('[NASA-MM] a.accordion found:', $toggle.length);
                if ($toggle.length) {
                    $toggle.trigger('click');
                }
            }
        });

        // Touch support for tablet: close mega menu when tapping outside
        // on touch devices in the 768-991px range (where mega menu is now visible)
        $(document).on('touchstart.nasa-mm-close', function (e) {
            if ($megaMenu && $megaMenu.hasClass('nasa-mm-active')) {
                if (!$(e.target).closest($shopItem).length && !$(e.target).closest($megaMenu).length) {
                    $megaMenu.removeClass('nasa-mm-active');
                }
            }
        });
    });

    // Debounced resize handler
    var resizeTimer;
    $(window).on('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            initDesktopMegaMenu();
        }, 250);
    });
})(jQuery);
