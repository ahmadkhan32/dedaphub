<?php
/**
 * Companion WordPress Plugin: DedaHub University Manager
 * Plugin Name: DedaHub University Manager
 * Description: Provides fee calculation helpers, CSV/JSON validation, and WP-CLI/Admin utilities for Malaysia public & private universities.
 * Version: 3.0.0
 * Author: DedaHub
 */
if (!defined('ABSPATH')) { exit; }

require_once plugin_dir_path(__FILE__) . 'includes/class-fee-calculator.php';
require_once plugin_dir_path(__FILE__) . 'includes/class-csv-importer.php';

/**
 * Shortcode [dedaphub_fee_estimator base="35000" sst="1" type="private"]
 */
add_shortcode('dedaphub_fee_estimator', function ($atts) {
    $a = shortcode_atts(array(
        'base' => 0,
        'sst'  => '0',
        'type' => 'private',
    ), $atts);

    $calc = DedaHub_Fee_Calculator::estimate($a['base'], $a['sst'] === '1', $a['type']);
    return sprintf(
        '<div class="dh-card"><strong>Estimated Total (incl. EMGS &amp; SST if applicable): RM %s</strong><br><small>Tuition: RM %s | 6%% SST: RM %s | EMGS + eVAL (incl. 8%% tax): RM %s</small></div>',
        number_format($calc['grand_total'], 2),
        number_format($calc['tuition'], 2),
        number_format($calc['sst_amount'], 2),
        number_format($calc['emgs_eval_total'], 2)
    );
});

require_once __DIR__ . '/includes/admin.php';
require_once __DIR__ . '/includes/catalogue.php';
require_once __DIR__ . '/includes/submissions.php';
require_once __DIR__ . '/includes/import.php';
require_once __DIR__ . '/includes/native-portal.php';
