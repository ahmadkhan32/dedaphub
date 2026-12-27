<?php
/**
 * Complete WordPress Admin Meta Boxes & Save Handlers for CRUD Operations.
 * Includes nonce verification, capability checks, and strict sanitization.
 */
if (!defined('ABSPATH')) { exit; }

function dedaphub_add_meta_boxes() {
    add_meta_box('dh_university_meta', 'University Details', 'dedaphub_render_university_meta', 'university', 'normal', 'high');
    add_meta_box('dh_programme_meta', 'Programme Details', 'dedaphub_render_programme_meta', 'programme', 'normal', 'high');
    add_meta_box('dh_fee_meta', 'University-Specific Tuition Fee (International vs Malaysian)', 'dedaphub_render_fee_meta', 'tuition_fee', 'normal', 'high');
    add_meta_box('dh_enquiry_meta', 'Enquiry / Application Data & Status', 'dedaphub_render_enquiry_meta', array('dh_enquiry', 'dh_application'), 'normal', 'high');
    add_meta_box('dh_intake_meta', 'Intake Schedule', 'dedaphub_render_intake_meta', 'dh_intake', 'normal', 'high');
    add_meta_box('dh_scholarship_meta', 'Scholarship Details', 'dedaphub_render_scholarship_meta', 'scholarship', 'normal', 'high');
    add_meta_box('dh_source_meta', 'Fee Source Audit Trail', 'dedaphub_render_source_meta', 'fee_source', 'normal', 'high');
}
add_action('add_meta_boxes', 'dedaphub_add_meta_boxes');

function dedaphub_field_row($label, $name, $value, $type = 'text', $placeholder = '') {
    echo '<tr><th style="width:220px;"><label for="' . esc_attr($name) . '">' . esc_html($label) . '</label></th><td>';
    if ($type === 'textarea') {
        echo '<textarea class="large-text" rows="3" id="' . esc_attr($name) . '" name="' . esc_attr($name) . '" placeholder="' . esc_attr($placeholder) . '">' . esc_textarea($value) . '</textarea>';
    } else {
        echo '<input class="regular-text" step="any" type="' . esc_attr($type) . '" id="' . esc_attr($name) . '" name="' . esc_attr($name) . '" value="' . esc_attr($value) . '" placeholder="' . esc_attr($placeholder) . '" />';
    }
    echo '</td></tr>';
}

function dedaphub_render_university_meta($post) {
    wp_nonce_field('dh_save_meta', 'dh_meta_nonce');
    $get = fn($k) => get_post_meta($post->ID, '_dh_' . $k, true);
    echo '<table class="form-table">';
    dedaphub_field_row('Short Name', 'dh_short_name', $get('short_name'), 'text', 'e.g., UM, APU, Monash MY');
    dedaphub_field_row('City', 'dh_city', $get('city'), 'text', 'Kuala Lumpur');
    dedaphub_field_row('State', 'dh_state', $get('state'), 'text', 'WP Kuala Lumpur');
    dedaphub_field_row('Established Year', 'dh_established', $get('established'), 'number', '1993');
    dedaphub_field_row('Official Website URL', 'dh_website', $get('website'), 'url', 'https://www.apu.edu.my/');
    dedaphub_field_row('Official Fee Schedule URL', 'dh_official_fee_url', $get('official_fee_url'), 'url', 'https://...');
    dedaphub_field_row('Intakes (comma-separated)', 'dh_intakes', $get('intakes'), 'text', 'January, May, September');
    echo '<tr><th><label for="dh_verification_status">Fee Verification Status</label></th><td><select name="dh_verification_status" id="dh_verification_status">';
    foreach (array('verified_official' => 'Verified Official', 'estimated_range' => 'Estimated Range', 'pending_verification' => 'Pending Verification') as $val => $lbl) {
        echo '<option value="' . esc_attr($val) . '" ' . selected($get('verification_status'), $val, false) . '>' . esc_html($lbl) . '</option>';
    }
    echo '</select></td></tr>';
    dedaphub_field_row('Source Note', 'dh_source_note', $get('source_note'), 'textarea', 'Cite official fee schedule and SST note.');
    echo '</table>';
}

function dedaphub_render_programme_meta($post) {
    wp_nonce_field('dh_save_meta', 'dh_meta_nonce');
    $get = fn($k) => get_post_meta($post->ID, '_dh_' . $k, true);
    $unis = get_posts(array('post_type' => 'university', 'posts_per_page' => -1, 'orderby' => 'title', 'order' => 'ASC'));
    echo '<table class="form-table">';
    echo '<tr><th><label for="dh_university_id">University</label></th><td><select name="dh_university_id" id="dh_university_id"><option value="">— Select University —</option>';
    foreach ($unis as $u) {
        echo '<option value="' . esc_attr($u->ID) . '" ' . selected($get('university_id'), $u->ID, false) . '>' . esc_html($u->post_title) . '</option>';
    }
    echo '</select></td></tr>';
    dedaphub_field_row('Faculty / School', 'dh_faculty', $get('faculty'), 'text', 'School of Computing');
    dedaphub_field_row('Duration (Months)', 'dh_duration_months', $get('duration_months'), 'number', '36');
    dedaphub_field_row('Study Mode', 'dh_study_mode', $get('study_mode'), 'text', 'Full-Time / Coursework / Research');
    dedaphub_field_row('Entry Requirements', 'dh_entry_req', $get('entry_req'), 'textarea', 'Minimum academic grade / CGPA');
    dedaphub_field_row('English Requirement', 'dh_english_req', $get('english_req'), 'text', 'IELTS 5.5–6.5 or equivalent');
    echo '</table>';
}

function dedaphub_render_fee_meta($post) {
    wp_nonce_field('dh_save_meta', 'dh_meta_nonce');
    $get = fn($k) => get_post_meta($post->ID, '_dh_' . $k, true);
    $unis = get_posts(array('post_type' => 'university', 'posts_per_page' => -1, 'orderby' => 'title', 'order' => 'ASC'));
    echo '<table class="form-table">';
    echo '<tr><th><label for="dh_university_id">University</label></th><td><select name="dh_university_id" id="dh_university_id"><option value="">— Select University —</option>';
    foreach ($unis as $u) {
        echo '<option value="' . esc_attr($u->ID) . '" ' . selected($get('university_id'), $u->ID, false) . '>' . esc_html($u->post_title) . '</option>';
    }
    echo '</select></td></tr>';
    echo '<tr><th>Programme</th><td>Select the matching programme in Portal details. The site checks its university before displaying fees.</td></tr>';
    echo '<tr><th><label for="dh_student_cat">Student Category</label></th><td><select name="dh_student_cat" id="dh_student_cat">';
    foreach (array('international' => 'International Student', 'malaysian' => 'Malaysian Citizen') as $v => $l) {
        echo '<option value="' . esc_attr($v) . '" ' . selected($get('student_cat'), $v, false) . '>' . esc_html($l) . '</option>';
    }
    echo '</select></td></tr>';
    dedaphub_field_row('Tuition Fee Min', 'dh_fee_min', $get('fee_min'), 'number', '35000');
    dedaphub_field_row('Tuition Fee Max', 'dh_fee_max', $get('fee_max'), 'number', '50000');
    echo '<tr><th><label for="dh_currency">Currency</label></th><td><select name="dh_currency" id="dh_currency">';
    echo '<option value="MYR" ' . selected($get('currency'), 'MYR', false) . '>MYR (RM)</option>';
    echo '<option value="USD" ' . selected($get('currency'), 'USD', false) . '>USD ($)</option>';
    echo '</select></td></tr>';
    echo '<tr><th><label for="dh_fee_period">Billing Period</label></th><td><select name="dh_fee_period" id="dh_fee_period">';
    foreach (array('total_programme' => 'Total Programme', 'per_year' => 'Per Year', 'per_semester' => 'Per Semester') as $v => $l) {
        echo '<option value="' . esc_attr($v) . '" ' . selected($get('fee_period'), $v, false) . '>' . esc_html($l) . '</option>';
    }
    echo '</select></td></tr>';
    dedaphub_field_row('Registration Fee (one-time)', 'dh_reg_fee', $get('reg_fee'), 'number', '1800');
    echo '<tr><th><label for="dh_sst_applicable">6% SST Applicable?</label></th><td><input type="checkbox" id="dh_sst_applicable" name="dh_sst_applicable" value="1" ' . checked($get('sst_applicable'), '1', false) . ' /> Non-Malaysian private/IBC tuition (effective mid-2025)</td></tr>';
    dedaphub_field_row('Academic Year', 'dh_academic_year', $get('academic_year'), 'text', '2025/2026');
    dedaphub_field_row('Official Source URL', 'dh_source_url', $get('source_url'), 'url', 'https://...');
    dedaphub_field_row('Verified on', 'dh_verified_at', $get('verified_at'), 'date');
    dedaphub_field_row('Fee Notes', 'dh_fee_notes', $get('fee_notes'), 'textarea', 'Specify inclusions/exclusions or EMGS fees.');
    echo '</table>';
}

function dedaphub_render_enquiry_meta($post) {
    wp_nonce_field('dh_save_meta', 'dh_meta_nonce');
    $get = fn($k) => get_post_meta($post->ID, '_dh_' . $k, true);
    echo '<table class="form-table">';
    dedaphub_field_row('Full Name', 'dh_full_name', $get('full_name'));
    dedaphub_field_row('Email', 'dh_email', $get('email'), 'email');
    dedaphub_field_row('Phone / WhatsApp', 'dh_phone', $get('phone'));
    dedaphub_field_row('Preferred University', 'dh_preferred_uni', $get('preferred_uni'));
    dedaphub_field_row('Preferred Study Level', 'dh_preferred_level', $get('preferred_level'));
    dedaphub_field_row('Student Category', 'dh_student_cat', $get('student_cat'));
    echo '<tr><th><label for="dh_status">Workflow Status</label></th><td><select name="dh_status" id="dh_status">';
    foreach (array('new' => 'New', 'contacted' => 'Contacted', 'shortlisting' => 'Shortlisting', 'applied' => 'Applied', 'visa_stage' => 'EMGS / Visa Stage', 'closed' => 'Closed') as $v => $l) {
        echo '<option value="' . esc_attr($v) . '" ' . selected($get('status'), $v, false) . '>' . esc_html($l) . '</option>';
    }
    echo '</select></td></tr>';
    dedaphub_field_row('Message', 'dh_message', $get('message'), 'textarea');
    echo '</table>';
}

function dedaphub_render_intake_meta($post) {
    wp_nonce_field('dh_save_meta', 'dh_meta_nonce');
    $get = fn($k) => get_post_meta($post->ID, '_dh_' . $k, true);
    echo '<table class="form-table">';
    dedaphub_field_row('Start Month', 'dh_start_month', $get('start_month'), 'text', 'September 2026');
    dedaphub_field_row('Deadline Date', 'dh_deadline', $get('deadline'), 'date');
    dedaphub_field_row('Status', 'dh_status', $get('status') ?: 'Open', 'text', 'Open / Upcoming / Closed');
    echo '</table>';
}

function dedaphub_render_scholarship_meta($post) {
    wp_nonce_field('dh_save_meta', 'dh_meta_nonce');
    $get = fn($k) => get_post_meta($post->ID, '_dh_' . $k, true);
    echo '<table class="form-table">';
    dedaphub_field_row('Coverage / Value', 'dh_coverage', $get('coverage'), 'text', '10%–30% tuition waiver');
    dedaphub_field_row('Deadline', 'dh_deadline', $get('deadline'), 'text', 'Prior to intake');
    dedaphub_field_row('Source URL', 'dh_source_url', $get('source_url'), 'url', 'https://...');
    echo '</table>';
}

function dedaphub_render_source_meta($post) {
    wp_nonce_field('dh_save_meta', 'dh_meta_nonce');
    $get = fn($k) => get_post_meta($post->ID, '_dh_' . $k, true);
    echo '<table class="form-table">';
    dedaphub_field_row('Official URL', 'dh_source_url', $get('source_url'), 'url', 'https://...');
    dedaphub_field_row('Publication Year', 'dh_academic_year', $get('academic_year'), 'text', '2025/2026');
    dedaphub_field_row('Verification Date', 'dh_verified_at', $get('verified_at'), 'date');
    echo '</table>';
}

function dedaphub_save_meta($post_id) {
    if (!isset($_POST['dh_meta_nonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['dh_meta_nonce'])), 'dh_save_meta')) {
        return;
    }
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
    if (!current_user_can('edit_post', $post_id)) return;

    $text_fields = array(
        'short_name', 'city', 'state', 'established', 'intakes', 'verification_status',
        'university_id', 'faculty', 'duration_months', 'study_mode', 'english_req',
        'programme_name', 'student_cat', 'fee_min', 'fee_max', 'currency', 'fee_period',
        'reg_fee', 'academic_year', 'full_name', 'phone', 'preferred_uni', 'preferred_level',
        'status', 'start_month', 'deadline', 'coverage', 'verified_at'
    );
    foreach ($text_fields as $f) {
        if (isset($_POST['dh_' . $f])) {
            update_post_meta($post_id, '_dh_' . $f, sanitize_text_field(wp_unslash($_POST['dh_' . $f])));
        }
    }
    foreach (array('website', 'official_fee_url', 'source_url') as $u) {
        if (isset($_POST['dh_' . $u])) {
            update_post_meta($post_id, '_dh_' . $u, esc_url_raw(wp_unslash($_POST['dh_' . $u])));
        }
    }
    foreach (array('source_note', 'entry_req', 'fee_notes', 'message') as $ta) {
        if (isset($_POST['dh_' . $ta])) {
            update_post_meta($post_id, '_dh_' . $ta, sanitize_textarea_field(wp_unslash($_POST['dh_' . $ta])));
        }
    }
    if (isset($_POST['dh_email'])) {
        update_post_meta($post_id, '_dh_email', sanitize_email(wp_unslash($_POST['dh_email'])));
    }
    update_post_meta($post_id, '_dh_sst_applicable', isset($_POST['dh_sst_applicable']) ? '1' : '0');
}
add_action('save_post', 'dedaphub_save_meta');
