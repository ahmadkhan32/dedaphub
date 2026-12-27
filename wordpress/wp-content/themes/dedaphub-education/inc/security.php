<?php
/**
 * Basic WordPress Security Hardening for DedaHub theme.
 */
if (!defined('ABSPATH')) { exit; }

remove_action('wp_head', 'wp_generator');

add_action('send_headers', function () {
    if (!is_admin()) {
        header('X-Content-Type-Options: nosniff');
        header('X-Frame-Options: SAMEORIGIN');
        header('Referrer-Policy: strict-origin-when-cross-origin');
    }
});
