<?php
/**
 * Premium WooCommerce Dynamic Mega Menu
 *
 * Fully dynamic mega menu loaded from WooCommerce product categories.
 * No hardcoded data. Compact auto-width panel. Premium typography.
 * Columns automatically equal the number of parent categories.
 *
 * @package nasatheme - elessi-theme
 */

defined('ABSPATH') or die(); // Exit if accessed directly

/**
 * Render the complete mega menu HTML
 *
 * Fetches all WooCommerce parent categories and their children,
 * then renders them as a compact, auto-width multi-column layout.
 *
 * @return string HTML output of the mega menu
 */
if (!function_exists('elessi_mega_menu_content')) :
    function elessi_mega_menu_content()
    {
        if (!NASA_WOO_ACTIVED) {
            return '';
        }

        // Get all top-level WooCommerce product categories
        $parent_cats = get_terms(array(
            'taxonomy' => 'product_cat',
            'parent' => 0,
            'hide_empty' => false,
            'orderby' => 'name',
            'order' => 'ASC',
        ));

        if (empty($parent_cats) || is_wp_error($parent_cats)) {
            return '';
        }

        $column_count = count($parent_cats);

        // Adaptive grid: template and modifier based on count
        $grid_mod = '';
        if ($column_count >= 8) {
            $grid_tpl = 'repeat(auto-fit, minmax(180px, 1fr))';
            $grid_mod = ' nasa-mm-grid--many';
        } elseif ($column_count >= 6) {
            $grid_tpl = 'repeat(' . esc_attr($column_count) . ', 1fr)';
            $grid_mod = ' nasa-mm-grid--compact';
        } else {
            $grid_tpl = 'repeat(' . esc_attr($column_count) . ', 1fr)';
        }

        // Start building the mega menu
        $output = '<div class="nasa-mega-menu-container nasa-hide-for-mobile">';
        $output .= '<div class="nasa-mega-menu-wrap">';
        $output .= '<div class="nasa-mm-inner">';
        $output .= '<div class="nasa-mm-grid' . $grid_mod . '" style="--nasa-mm-grid: ' . $grid_tpl . ';">';

        foreach ($parent_cats as $parent) {
            $parent_link = get_term_link($parent, 'product_cat');
            if (is_wp_error($parent_link)) {
                continue;
            }
            
            $output .= '<div class="nasa-mm-col">';
            
            // Parent category heading (clickable)
            $output .= '<h3 class="nasa-mm-parent">';
            $output .= '<a href="' . esc_url($parent_link) . '" title="' . esc_attr($parent->name) . '">';
            $output .= esc_html($parent->name);
            $output .= '</a>';
            $output .= '</h3>';

            // Get child categories
            $child_cats = get_terms(array(
                'taxonomy' => 'product_cat',
                'parent' => $parent->term_id,
                'hide_empty' => false,
                'orderby' => 'name',
                'order' => 'ASC',
            ));

            if (!empty($child_cats) && !is_wp_error($child_cats)) {
                $output .= '<ul class="nasa-mm-children">';
                
                foreach ($child_cats as $child) {
                    $child_link = get_term_link($child, 'product_cat');
                    if (is_wp_error($child_link)) {
                        continue;
                    }
                    $output .= '<li class="nasa-mm-child-item">';
                    $output .= '<a href="' . esc_url($child_link) . '" title="' . esc_attr($child->name) . '">';
                    $output .= esc_html($child->name);
                    $output .= '</a>';
                    $output .= '</li>';
                }
                
                $output .= '</ul>';
            }

            $output .= '</div><!-- .nasa-mm-col -->';
        }

        $output .= '</div><!-- .nasa-mm-grid -->';
        $output .= '</div><!-- .nasa-mm-inner -->';
        $output .= '</div><!-- .nasa-mega-menu-wrap -->';
        $output .= '</div><!-- .nasa-mega-menu-container -->';

        return $output;
    }
endif;

/**
 * Get WooCommerce categories as a JSON array for mobile menu injection.
 *
 * The JS reads this data and injects category <li> items under
 * the "Shop" nav item in the mobile hamburger accordion.
 *
 * @return string JSON-encoded array of {name, url}
 */
if (!function_exists('elessi_mega_menu_mobile_json')) :
    function elessi_mega_menu_mobile_json()
    {
        if (!NASA_WOO_ACTIVED) {
            return '[]';
        }

        $parent_cats = get_terms(array(
            'taxonomy' => 'product_cat',
            'parent' => 0,
            'hide_empty' => false,
            'orderby' => 'name',
            'order' => 'ASC',
        ));

        if (empty($parent_cats) || is_wp_error($parent_cats)) {
            return '[]';
        }

        $data = array();

        foreach ($parent_cats as $parent) {
            $parent_link = get_term_link($parent, 'product_cat');
            
            $entry = array(
                'name' => html_entity_decode($parent->name, ENT_QUOTES, 'UTF-8'),
                'url'  => is_wp_error($parent_link) ? '' : esc_url_raw($parent_link),
            );

            // Get child categories
            $child_cats = get_terms(array(
                'taxonomy' => 'product_cat',
                'parent' => $parent->term_id,
                'hide_empty' => false,
                'orderby' => 'name',
                'order' => 'ASC',
            ));

            if (!empty($child_cats) && !is_wp_error($child_cats)) {
                $children = array();
                foreach ($child_cats as $child) {
                    $child_link = get_term_link($child, 'product_cat');
                    $children[] = array(
                        'name' => html_entity_decode($child->name, ENT_QUOTES, 'UTF-8'),
                        'url'  => is_wp_error($child_link) ? '' : esc_url_raw($child_link),
                    );
                }
                $entry['children'] = $children;
            }

            $data[] = $entry;
        }

        return wp_json_encode($data);
    }
endif;
