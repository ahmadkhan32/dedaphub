<?php
/**
 * Taxonomies: University Type, Study Levels (Foundation to PhD), Student Category, Faculty Area.
 */
if (!defined('ABSPATH')) { exit; }

function dedaphub_register_taxonomies() {
    register_taxonomy('university_type', array('university'), array(
        'labels' => array('name' => 'University Types', 'singular_name' => 'University Type'),
        'hierarchical' => true, 'show_in_rest' => true, 'rewrite' => array('slug' => 'universities-type'),
    ));

    register_taxonomy('study_level', array('university', 'programme', 'tuition_fee', 'dh_intake', 'scholarship', 'dh_admission_req'), array(
        'labels' => array('name' => 'Study Levels', 'singular_name' => 'Study Level'),
        'hierarchical' => true, 'show_in_rest' => true, 'rewrite' => array('slug' => 'study-levels'),
    ));

    register_taxonomy('student_category', array('tuition_fee', 'scholarship'), array(
        'labels' => array('name' => 'Student Categories', 'singular_name' => 'Student Category'),
        'hierarchical' => true, 'show_in_rest' => true, 'rewrite' => array('slug' => 'student-category'),
    ));

    register_taxonomy('faculty_area', array('programme', 'course_area'), array(
        'labels' => array('name' => 'Faculty / Course Areas', 'singular_name' => 'Faculty Area'),
        'hierarchical' => true, 'show_in_rest' => true, 'rewrite' => array('slug' => 'faculty'),
    ));
}
add_action('init', 'dedaphub_register_taxonomies');

/**
 * Seed default taxonomy terms on theme activation.
 */
function dedaphub_seed_default_terms() {
    $levels = array(
        'foundation' => 'Foundation',
        'diploma'    => 'Diploma',
        'bachelor'   => "Bachelor's (BS)",
        'masters'    => "Master's",
        'phd'        => 'PhD / Doctoral',
    );
    foreach ($levels as $slug => $name) {
        if (!term_exists($slug, 'study_level')) {
            wp_insert_term($name, 'study_level', array('slug' => $slug));
        }
    }

    $types = array(
        'public'        => 'Public Universities (IPTA)',
        'private'       => 'Private Universities (IPTS)',
        'branch-campus' => 'International Branch Campuses',
    );
    foreach ($types as $slug => $name) {
        if (!term_exists($slug, 'university_type')) {
            wp_insert_term($name, 'university_type', array('slug' => $slug));
        }
    }

    $categories = array(
        'international' => 'International Student',
        'malaysian'     => 'Malaysian Citizen',
    );
    foreach ($categories as $slug => $name) {
        if (!term_exists($slug, 'student_category')) {
            wp_insert_term($name, 'student_category', array('slug' => $slug));
        }
    }
}
add_action('after_switch_theme', 'dedaphub_seed_default_terms');
