<?php
/**
 * Custom WordPress REST API Endpoints for Next.js Headless Frontend.
 * Namespace: /wp-json/dedaphub/v1/
 */
if (!defined('ABSPATH')) { exit; }

add_action('rest_api_init', function () {
    register_rest_route('dedaphub/v1', '/universities', array(
        'methods'  => 'GET',
        'permission_callback' => '__return_true',
        'callback' => function () {
            $posts = get_posts(array('post_type' => 'university', 'posts_per_page' => 100, 'post_status' => 'publish'));
            return array_map(function ($p) {
                $terms = wp_get_post_terms($p->ID, 'university_type', array('fields' => 'slugs'));
                return array(
                    'id'               => $p->ID,
                    'name'             => $p->post_title,
                    'slug'             => $p->post_name,
                    'type'             => $terms[0] ?? 'private',
                    'shortName'        => get_post_meta($p->ID, '_dh_short_name', true),
                    'city'             => get_post_meta($p->ID, '_dh_city', true),
                    'state'            => get_post_meta($p->ID, '_dh_state', true),
                    'website'          => get_post_meta($p->ID, '_dh_website', true),
                    'officialFeeUrl'   => get_post_meta($p->ID, '_dh_official_fee_url', true),
                    'verification'     => get_post_meta($p->ID, '_dh_verification_status', true) ?: 'estimated_range',
                    'description'      => wp_strip_all_tags($p->post_content),
                );
            }, $posts);
        }
    ));

    register_rest_route('dedaphub/v1', '/fees', array(
        'methods'  => 'GET',
        'permission_callback' => '__return_true',
        'callback' => function ($req) {
            $args = array('post_type' => 'tuition_fee', 'posts_per_page' => 200, 'post_status' => 'publish');
            $uni_id = absint($req->get_param('university_id'));
            if ($uni_id) {
                $args['meta_query'] = array(array('key' => '_dh_university_id', 'value' => $uni_id));
            }
            $posts = get_posts($args);
            return array_map(function ($p) {
                return array(
                    'id'              => $p->ID,
                    'title'           => $p->post_title,
                    'universityId'    => (int) get_post_meta($p->ID, '_dh_university_id', true),
                    'programme'       => get_post_meta($p->ID, '_dh_programme_name', true),
                    'studentCategory' => get_post_meta($p->ID, '_dh_student_cat', true),
                    'min'             => (float) get_post_meta($p->ID, '_dh_fee_min', true),
                    'max'             => (float) get_post_meta($p->ID, '_dh_fee_max', true),
                    'currency'        => get_post_meta($p->ID, '_dh_currency', true) ?: 'MYR',
                    'period'          => get_post_meta($p->ID, '_dh_fee_period', true) ?: 'total_programme',
                    'sstApplicable'   => get_post_meta($p->ID, '_dh_sst_applicable', true) === '1',
                    'academicYear'    => get_post_meta($p->ID, '_dh_academic_year', true),
                    'sourceUrl'       => get_post_meta($p->ID, '_dh_source_url', true),
                );
            }, $posts);
        }
    ));

    register_rest_route('dedaphub/v1', '/enquiries', array(
        'methods'  => 'POST',
        'permission_callback' => '__return_true',
        'callback' => function ($req) {
            $params = $req->get_json_params() ?: $req->get_params();
            $name  = sanitize_text_field($params['full_name'] ?? '');
            $email = sanitize_email($params['email'] ?? '');
            $phone = sanitize_text_field($params['phone'] ?? '');
            if (!$name || !$email || !$phone) {
                return new WP_Error('missing_fields', 'Full name, email, and phone are required.', array('status' => 400));
            }
            $id = wp_insert_post(array(
                'post_type'   => 'dh_enquiry',
                'post_title'  => $name . ' — ' . sanitize_text_field($params['preferred_level'] ?? 'Enquiry'),
                'post_status' => 'publish',
            ));
            if (is_wp_error($id)) {
                return new WP_Error('save_failed', 'Could not save enquiry.', array('status' => 500));
            }
            update_post_meta($id, '_dh_full_name', $name);
            update_post_meta($id, '_dh_email', $email);
            update_post_meta($id, '_dh_phone', $phone);
            update_post_meta($id, '_dh_preferred_uni', sanitize_text_field($params['preferred_university_name'] ?? ''));
            update_post_meta($id, '_dh_preferred_level', sanitize_text_field($params['preferred_level'] ?? ''));
            update_post_meta($id, '_dh_student_cat', sanitize_text_field($params['student_category'] ?? 'international'));
            update_post_meta($id, '_dh_message', sanitize_textarea_field($params['message'] ?? ''));
            update_post_meta($id, '_dh_status', 'new');
            return array('ok' => true, 'id' => $id);
        }
    ));

    register_rest_route('dedaphub/v1', '/settings', array(
        'methods'  => 'GET',
        'permission_callback' => '__return_true',
        'callback' => function () {
            $opts = get_option('dedaphub_settings', array());
            return array(
                'contactPhone'   => $opts['contact_phone'] ?? '+92 332 0809686',
                'whatsappNumber' => $opts['whatsapp_number'] ?? '923320809686',
                'facebookUrl'    => $opts['facebook_url'] ?? '',
                'instagramUrl'   => $opts['instagram_url'] ?? '',
                'githubUrl'      => $opts['github_url'] ?? 'https://github.com/ahmadkhan32/dedaphub',
                'colors'         => array(
                    'navy'     => $opts['color_navy'] ?? '#222E68',
                    'navyDark' => $opts['color_navy_dark'] ?? '#151D44',
                    'gold'     => $opts['color_gold'] ?? '#CCA847',
                    'goldDark' => $opts['color_gold_dark'] ?? '#B08A35',
                    'canvas'   => $opts['color_canvas'] ?? '#F9F9F7',
                ),
            );
        }
    ));
});
