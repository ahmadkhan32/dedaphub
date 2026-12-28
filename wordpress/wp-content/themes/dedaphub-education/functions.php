<?php
/**
 * DedaHub Education Consultancy — Theme Functions
 *
 * @package DedaHub_Education
 */

if (!defined('ABSPATH')) {
    exit;
}

define('DEDAPHUB_VERSION', '3.1.0');
define('DEDAPHUB_DIR', get_template_directory());
define('DEDAPHUB_URI', get_template_directory_uri());

function dedaphub_theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo', array(
        'height'      => 120,
        'width'       => 320,
        'flex-width'  => true,
        'flex-height' => true,
    ));
    add_theme_support('html5', array('search-form', 'comment-form', 'gallery', 'caption', 'style', 'script'));

    register_nav_menus(array(
        'primary'   => __('Primary Header Menu', 'dedaphub-education'),
        'footer_1'  => __('Footer Quick Links', 'dedaphub-education'),
        'footer_2'  => __('Footer Study Levels', 'dedaphub-education'),
    ));
}
add_action('after_setup_theme', 'dedaphub_theme_setup');

function dedaphub_enqueue_assets() {
    wp_enqueue_style(
        'dedaphub-google-fonts',
        'https://fonts.googleapis.com/css2?family=Heebo:wght@600;700;800&family=Open+Sans:wght@400;500;600;700&display=swap',
        array(),
        null
    );
    wp_enqueue_style('dedaphub-style', get_stylesheet_uri(), array('dedaphub-google-fonts'), DEDAPHUB_VERSION);
    wp_enqueue_script('dedaphub-main', DEDAPHUB_URI . '/assets/js/main.js', array(), DEDAPHUB_VERSION, true);
}
add_action('wp_enqueue_scripts', 'dedaphub_enqueue_assets');

/**
 * Inject custom brand colors configured via WordPress Admin Settings.
 */
function dedaphub_dynamic_brand_css() {
    $opts = get_option('dedaphub_settings', array());
    $navy      = sanitize_hex_color($opts['color_navy'] ?? '#222E68') ?: '#222E68';
    $navy_dark = sanitize_hex_color($opts['color_navy_dark'] ?? '#151D44') ?: '#151D44';
    $gold      = sanitize_hex_color($opts['color_gold'] ?? '#CCA847') ?: '#CCA847';
    $gold_dark = sanitize_hex_color($opts['color_gold_dark'] ?? '#B08A35') ?: '#B08A35';
    $canvas    = sanitize_hex_color($opts['color_canvas'] ?? '#F9F9F7') ?: '#F9F9F7';

    echo "<style id='dedaphub-brand-vars'>:root{--dh-navy:{$navy};--dh-navy-dark:{$navy_dark};--dh-gold:{$gold};--dh-gold-dark:{$gold_dark};--dh-canvas:{$canvas};}</style>\n";
}
add_action('wp_head', 'dedaphub_dynamic_brand_css', 20);

function dedaphub_get_setting($key, $default = '') {
    $opts = get_option('dedaphub_settings', array());
    return isset($opts[$key]) && $opts[$key] !== '' ? $opts[$key] : $default;
}

// Load modular CRUD, CPT, Taxonomy, Settings, REST API, and Security files
require_once DEDAPHUB_DIR . '/inc/security.php';
require_once DEDAPHUB_DIR . '/inc/taxonomies.php';
require_once DEDAPHUB_DIR . '/inc/post-types.php';
require_once DEDAPHUB_DIR . '/inc/custom-fields.php';
require_once DEDAPHUB_DIR . '/inc/admin-settings.php';
require_once DEDAPHUB_DIR . '/inc/rest-api.php';
require_once DEDAPHUB_DIR . '/inc/student-portal.php';

// Upgrade the old bundled contact defaults while retaining custom settings.
add_filter('option_dedaphub_settings', static function ($settings) {
    if (!is_array($settings)) return $settings;
    foreach (['contact_phone' => '+60 11-6798 8719', 'whatsapp_number' => '601167988719'] as $key => $new) {
        if (preg_replace('/[^0-9]/', '', $settings[$key] ?? '') === '923320809686') $settings[$key] = $new;
    }
    if (strtolower(trim($settings['contact_email'] ?? '')) === 'info@dedaphub.com') {
        $settings['contact_email'] = 'zulyca@dedaphub.com';
    }
    return $settings;
});
