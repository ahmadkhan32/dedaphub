<?php
/**
 * WordPress Admin Settings Page + CSV/JSON Data Importer (with duplicate checking!).
 */
if (!defined('ABSPATH')) { exit; }

function dedaphub_register_admin_menus() {
    add_menu_page(
        'DedaHub Settings',
        'DedaHub Settings',
        'manage_options',
        'dedaphub-settings',
        'dedaphub_render_settings_page',
        'dashicons-admin-generic',
        58
    );
    add_submenu_page(
        'dedaphub-settings',
        'CSV / JSON Data Import',
        'Data Import',
        'manage_options',
        'dedaphub-import',
        'dedaphub_render_import_page'
    );
}
add_action('admin_menu', 'dedaphub_register_admin_menus');

function dedaphub_register_settings() {
    register_setting('dedaphub_settings_group', 'dedaphub_settings', 'dedaphub_sanitize_settings');
}
add_action('admin_init', 'dedaphub_register_settings');

function dedaphub_sanitize_settings($input) {
    return array(
        'logo_url'        => esc_url_raw($input['logo_url'] ?? ''),
        'contact_phone'   => sanitize_text_field($input['contact_phone'] ?? '+60 11-6798 8719'),
        'whatsapp_number' => preg_replace('/[^\d]/', '', $input['whatsapp_number'] ?? '601167988719'),
        'contact_email'   => sanitize_email($input['contact_email'] ?? 'zulyca@dedaphub.com'),
        'facebook_url'    => esc_url_raw($input['facebook_url'] ?? ''),
        'instagram_url'   => esc_url_raw($input['instagram_url'] ?? ''),
        'github_url'      => esc_url_raw($input['github_url'] ?? 'https://github.com/ahmadkhan32/dedaphub'),
        'color_navy'      => sanitize_hex_color($input['color_navy'] ?? '#222E68') ?: '#222E68',
        'color_navy_dark' => sanitize_hex_color($input['color_navy_dark'] ?? '#151D44') ?: '#151D44',
        'color_gold'      => sanitize_hex_color($input['color_gold'] ?? '#CCA847') ?: '#CCA847',
        'color_gold_dark' => sanitize_hex_color($input['color_gold_dark'] ?? '#B08A35') ?: '#B08A35',
        'color_canvas'    => sanitize_hex_color($input['color_canvas'] ?? '#F9F9F7') ?: '#F9F9F7',
    );
}

function dedaphub_render_settings_page() {
    if (!current_user_can('manage_options')) return;
    $opts = get_option('dedaphub_settings', array());
    ?>
    <div class="wrap">
      <h1>DedaHub Website & Brand Settings</h1>
      <p>Manage logo, contact phone, WhatsApp (+60 11-6798 8719), social URLs (Facebook, Instagram, GitHub), and exact flat brand colors — no gradients.</p>
      <form method="post" action="options.php">
        <?php settings_fields('dedaphub_settings_group'); ?>
        <table class="form-table">
          <tr><th>Logo Image URL</th><td><input class="regular-text" type="url" id="dh_site_logo" name="dedaphub_settings[logo_url]" value="<?php echo esc_attr($opts['logo_url'] ?? ''); ?>" placeholder="Leave blank for bundled DedaHub logo" /><button type="button" class="button dh-pick" data-field="dh_site_logo" data-type="image">Media Library</button></td></tr>
          <tr><th>Contact Phone Display</th><td><input class="regular-text" type="text" name="dedaphub_settings[contact_phone]" value="<?php echo esc_attr($opts['contact_phone'] ?? '+60 11-6798 8719'); ?>" /></td></tr>
          <tr><th>WhatsApp Number (digits only)</th><td><input class="regular-text" type="text" name="dedaphub_settings[whatsapp_number]" value="<?php echo esc_attr($opts['whatsapp_number'] ?? '601167988719'); ?>" /></td></tr>
          <tr><th>Public Email</th><td><input class="regular-text" type="email" name="dedaphub_settings[contact_email]" value="<?php echo esc_attr($opts['contact_email'] ?? 'zulyca@dedaphub.com'); ?>" /></td></tr>
          <tr><th>Facebook Page URL</th><td><input class="regular-text" type="url" name="dedaphub_settings[facebook_url]" value="<?php echo esc_attr($opts['facebook_url'] ?? ''); ?>" placeholder="https://facebook.com/yourpage" /></td></tr>
          <tr><th>Instagram Profile URL</th><td><input class="regular-text" type="url" name="dedaphub_settings[instagram_url]" value="<?php echo esc_attr($opts['instagram_url'] ?? ''); ?>" placeholder="https://instagram.com/yourprofile" /></td></tr>
          <tr><th>GitHub Repository URL</th><td><input class="regular-text" type="url" name="dedaphub_settings[github_url]" value="<?php echo esc_attr($opts['github_url'] ?? 'https://github.com/ahmadkhan32/dedaphub'); ?>" /></td></tr>
          <tr><th>Primary Navy (Logo Exact)</th><td><input type="color" name="dedaphub_settings[color_navy]" value="<?php echo esc_attr($opts['color_navy'] ?? '#222E68'); ?>" /> <code>#222E68</code></td></tr>
          <tr><th>Dark Navy (Header/Footer)</th><td><input type="color" name="dedaphub_settings[color_navy_dark]" value="<?php echo esc_attr($opts['color_navy_dark'] ?? '#151D44'); ?>" /> <code>#151D44</code></td></tr>
          <tr><th>Academic Gold (Logo Exact)</th><td><input type="color" name="dedaphub_settings[color_gold]" value="<?php echo esc_attr($opts['color_gold'] ?? '#CCA847'); ?>" /> <code>#CCA847</code></td></tr>
          <tr><th>Deep Gold (Hover/Border)</th><td><input type="color" name="dedaphub_settings[color_gold_dark]" value="<?php echo esc_attr($opts['color_gold_dark'] ?? '#B08A35'); ?>" /> <code>#B08A35</code></td></tr>
          <tr><th>Canvas Background</th><td><input type="color" name="dedaphub_settings[color_canvas]" value="<?php echo esc_attr($opts['color_canvas'] ?? '#F9F9F7'); ?>" /> <code>#F9F9F7</code></td></tr>
        </table>
        <?php submit_button('Save DedaHub Settings'); ?>
      </form>
    </div>
    <?php
}

function dedaphub_render_import_page() {
    if (!current_user_can('manage_options')) return;
    $notice = '';
    if (isset($_POST['dh_import_nonce']) && wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['dh_import_nonce'])), 'dh_import_data')) {
        if (!empty($_FILES['dh_import_file']['tmp_name'])) {
            $result = dedaphub_handle_university_import($_FILES['dh_import_file']);
            $notice = '<div class="notice notice-success"><p>' . esc_html($result) . '</p></div>';
        }
    }
    ?>
    <div class="wrap">
      <h1>Import Universities (JSON / CSV) with Duplicate Checking</h1>
      <?php echo $notice; ?>
      <p>Upload <code>scraper/output/universities.json</code> or <code>universities.csv</code>. Existing universities matching the original slug or the same name and city are skipped to avoid duplicates.</p>
      <form method="post" enctype="multipart/form-data">
        <?php wp_nonce_field('dh_import_data', 'dh_import_nonce'); ?>
        <input type="file" name="dh_import_file" accept=".json,.csv" required />
        <?php submit_button('Import Dataset'); ?>
      </form>
    </div>
    <?php
}

function dedaphub_handle_university_import($file) {
    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $raw = file_get_contents($file['tmp_name']);
    $rows = array();

    if ($ext === 'json') {
        $decoded = json_decode($raw, true);
        if (is_array($decoded)) $rows = $decoded;
    } elseif ($ext === 'csv') {
        $lines = array_map('str_getcsv', preg_split('/\r\n|\n|\r/', trim($raw)));
        $headers = array_shift($lines);
        foreach ($lines as $line) {
            if (count($line) === count($headers)) {
                $rows[] = array_combine($headers, $line);
            }
        }
    } else {
        return 'Unsupported file type. Upload .json or .csv.';
    }

    $created = 0; $skipped = 0;
    foreach ($rows as $row) {
        $name = sanitize_text_field($row['name'] ?? '');
        $slug = sanitize_title($row['slug'] ?? $name);
        if (!$name || !$slug) continue;

        $city = sanitize_text_field($row['city'] ?? '');
        $existing = function_exists('dh_existing_starter')
            ? dh_existing_starter('university', $slug, $name, ['city'=>$city])
            : get_page_by_path($slug, OBJECT, ['university']);
        if ($existing) {
            $skipped++;
            continue;
        }
        $post_id = wp_insert_post(array(
            'post_type'    => 'university',
            'post_title'   => $name,
            'post_name'    => $slug,
            'post_content' => sanitize_textarea_field($row['description'] ?? ''),
            'post_status'  => 'publish',
        ));
        if (!is_wp_error($post_id)) {
            add_post_meta($post_id, '_dh_starter_key', $slug, true);
            update_post_meta($post_id, '_dh_city', $city);
            update_post_meta($post_id, '_dh_state', sanitize_text_field($row['state'] ?? ''));
            update_post_meta($post_id, '_dh_website', esc_url_raw($row['website'] ?? ''));
            update_post_meta($post_id, '_dh_official_fee_url', esc_url_raw($row['official_fee_url'] ?? ''));
            if (!empty($row['university_type'])) {
                wp_set_object_terms($post_id, sanitize_title($row['university_type']), 'university_type');
            }
            $created++;
        }
    }
    return "Import complete: {$created} university record(s) created, {$skipped} duplicate(s) skipped.";
}
