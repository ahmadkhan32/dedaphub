<?php
/**
 * Custom Post Types providing FULL WordPress Admin CRUD for DedaHub.
 */
if (!defined('ABSPATH')) { exit; }

function dedaphub_register_post_types() {
    $definitions = array(
        'university' => array(
            'label' => 'Universities', 'singular' => 'University', 'slug' => 'university',
            'icon' => 'dashicons-building', 'supports' => array('title', 'editor', 'thumbnail', 'excerpt'),
            'has_archive' => 'universities', 'menu_pos' => 20, 'taxonomies' => array('university_type', 'study_level')
        ),
        'campus' => array(
            'label' => 'Campuses', 'singular' => 'Campus', 'slug' => 'campus',
            'icon' => 'dashicons-location-alt', 'supports' => array('title', 'editor'),
            'has_archive' => false, 'menu_pos' => 21, 'taxonomies' => array()
        ),
        'programme' => array(
            'label' => 'Programmes', 'singular' => 'Programme', 'slug' => 'programme',
            'icon' => 'dashicons-welcome-learn-more', 'supports' => array('title', 'editor', 'excerpt'),
            'has_archive' => 'programmes', 'menu_pos' => 22, 'taxonomies' => array('study_level', 'faculty_area')
        ),
        'tuition_fee' => array(
            'label' => 'Tuition Fees', 'singular' => 'Tuition Fee', 'slug' => 'tuition-fee',
            'icon' => 'dashicons-money-alt', 'supports' => array('title'),
            'has_archive' => false, 'menu_pos' => 23, 'taxonomies' => array('study_level', 'student_category')
        ),
        'dh_intake' => array(
            'label' => 'Intakes', 'singular' => 'Intake', 'slug' => 'intake',
            'icon' => 'dashicons-calendar-alt', 'supports' => array('title'),
            'has_archive' => false, 'menu_pos' => 24, 'taxonomies' => array('study_level')
        ),
        'scholarship' => array(
            'label' => 'Scholarships', 'singular' => 'Scholarship', 'slug' => 'scholarship',
            'icon' => 'dashicons-awards', 'supports' => array('title', 'editor'),
            'has_archive' => 'scholarships', 'menu_pos' => 25, 'taxonomies' => array('study_level', 'student_category')
        ),
        'dh_admission_req' => array(
            'label' => 'Admission Reqs', 'singular' => 'Admission Requirement', 'slug' => 'admission-req',
            'icon' => 'dashicons-clipboard', 'supports' => array('title', 'editor'),
            'has_archive' => false, 'menu_pos' => 26, 'taxonomies' => array('study_level')
        ),
        'course_area' => array(
            'label' => 'Courses', 'singular' => 'Course Area', 'slug' => 'course',
            'icon' => 'dashicons-book-alt', 'supports' => array('title', 'editor', 'thumbnail'),
            'has_archive' => 'courses', 'menu_pos' => 27, 'taxonomies' => array('faculty_area')
        ),
        'dh_application' => array(
            'label' => 'Applications', 'singular' => 'Application', 'slug' => 'application',
            'icon' => 'dashicons-id-alt', 'supports' => array('title'),
            'has_archive' => false, 'menu_pos' => 28, 'public' => false, 'show_ui' => true, 'taxonomies' => array()
        ),
        'dh_enquiry' => array(
            'label' => 'Enquiries', 'singular' => 'Enquiry', 'slug' => 'enquiry',
            'icon' => 'dashicons-email-alt', 'supports' => array('title'),
            'has_archive' => false, 'menu_pos' => 29, 'public' => false, 'show_ui' => true, 'taxonomies' => array()
        ),
        'testimonial' => array(
            'label' => 'Testimonials', 'singular' => 'Testimonial', 'slug' => 'testimonial',
            'icon' => 'dashicons-format-quote', 'supports' => array('title', 'editor', 'thumbnail'),
            'has_archive' => false, 'menu_pos' => 30, 'taxonomies' => array()
        ),
        'fee_source' => array(
            'label' => 'Fee Sources', 'singular' => 'Fee Source', 'slug' => 'fee-source',
            'icon' => 'dashicons-admin-links', 'supports' => array('title'),
            'has_archive' => false, 'menu_pos' => 31, 'public' => false, 'show_ui' => true, 'taxonomies' => array()
        ),
        'scraping_log' => array(
            'label' => 'Scraping Reports', 'singular' => 'Scraping Report', 'slug' => 'scraping-report',
            'icon' => 'dashicons-chart-bar', 'supports' => array('title', 'editor'),
            'has_archive' => false, 'menu_pos' => 32, 'public' => false, 'show_ui' => true, 'taxonomies' => array()
        ),
    );

    foreach ($definitions as $key => $cfg) {
        $is_public = isset($cfg['public']) ? (bool) $cfg['public'] : true;
        register_post_type($key, array(
            'labels' => array(
                'name'          => $cfg['label'],
                'singular_name' => $cfg['singular'],
                'add_new_item'  => 'Add New ' . $cfg['singular'],
                'edit_item'     => 'Edit ' . $cfg['singular'],
                'view_item'     => 'View ' . $cfg['singular'],
                'search_items'  => 'Search ' . $cfg['label'],
            ),
            'public'        => $is_public,
            'show_ui'       => isset($cfg['show_ui']) ? (bool) $cfg['show_ui'] : true,
            'show_in_rest'  => $is_public && $key !== 'tuition_fee',
            'capabilities' => in_array($key, ['dh_enquiry','dh_application'], true)
                ? array_fill_keys(['edit_post','read_post','delete_post','edit_posts','edit_others_posts','publish_posts','read_private_posts','delete_posts','delete_others_posts','edit_private_posts','edit_published_posts','delete_private_posts','delete_published_posts','create_posts'], 'manage_options') : [],
            'has_archive'   => $cfg['has_archive'],
            'rewrite'       => array('slug' => $cfg['slug']),
            'menu_icon'     => $cfg['icon'],
            'menu_position' => $cfg['menu_pos'],
            'supports'      => $cfg['supports'],
            'taxonomies'    => $cfg['taxonomies'],
        ));
    }
}
add_action('init', 'dedaphub_register_post_types');
