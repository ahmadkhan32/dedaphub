<?php
defined('ABSPATH') || exit;

add_action('init', function () {
    register_post_type('dh_slide', [
        'label'=>'Hero slides', 'public'=>false, 'show_ui'=>true, 'menu_icon'=>'dashicons-slides',
        'supports'=>['title','editor','page-attributes'],
        'labels'=>['add_new_item'=>'Add hero slide', 'edit_item'=>'Edit hero slide']
    ]);
});
add_filter('manage_dh_slide_posts_columns', function ($columns) {
    $columns['sort_number'] = 'Order';
    return $columns;
});
add_action('manage_dh_slide_posts_custom_column', function ($column,$id) {
    if ($column==='sort_number') echo (int)get_post_field('menu_order',$id);
},10,2);
add_action('admin_enqueue_scripts', function ($hook) {
    if (!in_array($hook,['post.php','post-new.php','toplevel_page_dedaphub-settings'],true)) return;
    wp_enqueue_media();
    wp_enqueue_script('dh-media', plugins_url('media.js',__FILE__),['jquery'],'2.0',true);
});

function dh_fields() {
    $media=['poster'=>['Poster image','image'],'video'=>['MP4 or WebM','video']];
    $school=['university_id'=>['University','university']];
    $source=['source_url'=>['Official page','url']];
    $student=['country'=>['Country'],'country_code'=>['ISO code'],'dial_code'=>['Dialing code'],
        'enquiry_type'=>['Request type'],'preferred_course'=>['Programme'],'preferred_intake'=>['Preferred intake']];
    return [
        'dh_slide'=>$media+['mobile'=>['Mobile poster','image'],'button'=>['Button label'],'url'=>['Destination (HTTPS or /path)','link']],
        'university'=>$media+['logo'=>['University logo','image'],'country'=>['Campus country']],
        'programme'=>$source,
        'tuition_fee'=>['programme_id'=>['Programme','programme'],'verified'=>['Checked against the official source','checkbox']],
        'dh_admission_req'=>$school+$source,
        'scholarship'=>$school+['eligibility'=>['Eligible students']],
        'campus'=>$school,
        'dh_intake'=>$school,
        'dh_enquiry'=>$student,'dh_application'=>$student
    ];
}
add_action('add_meta_boxes', function () {
    foreach (dh_fields() as $type=>$fields) {
        add_meta_box('dh_portal','Portal details','dh_fields_ui',$type,'normal','high');
    }
});
function dh_fields_ui($post) {
    wp_nonce_field('dh_portal_save','dh_portal_nonce');
    if ($post->post_type==='dh_slide') echo '<p>Use the title as the heading and the editor for plain text. Lower Order numbers appear first.</p>';
    echo '<table class="form-table">';
    foreach (dh_fields()[$post->post_type] as $key=>$field) {
        $kind=$field[1]??'text';
        $name='portal_'.$key;
        $value=get_post_meta($post->ID,'_dh_'.$key,true);
        echo '<tr><th><label for="'.esc_attr($name).'">'.esc_html($field[0]).'</label></th><td>';
        if (in_array($kind,['university','programme'],true)) {
            echo '<select name="'.$name.'" id="'.$name.'"><option value="">Choose…</option>';
            foreach (dh_posts($kind) as $entry) {
                $prefix=$kind==='programme' ? get_the_title((int)get_post_meta($entry->ID,'_dh_university_id',true)).' — ' : '';
                echo '<option value="'.intval($entry->ID).'" '.selected($value,$entry->ID,false).'>'.esc_html($prefix.$entry->post_title).'</option>';
            }
            echo '</select>';
        } elseif ($kind==='checkbox') {
            echo '<input type="checkbox" id="'.$name.'" name="'.$name.'" value="1" '.checked($value,'1',false).'>';
        } else {
            echo '<input class="regular-text" id="'.$name.'" name="'.$name.'" value="'.esc_attr($value).'">';
            if (in_array($kind,['image','video'],true)) echo ' <button class="button dh-pick" type="button" data-field="'.$name.'" data-type="'.$kind.'">Media Library</button>';
        }
        echo '</td></tr>';
    }
    echo '</table>';
}
add_action('save_post',function ($id,$post) {
    if (wp_is_post_revision($id)||wp_is_post_autosave($id)||!current_user_can('edit_post',$id)
        ||!wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['dh_portal_nonce']??'')),'dh_portal_save')) return;
    foreach ((dh_fields()[$post->post_type]??[]) as $key=>$field) {
        $value=sanitize_text_field(wp_unslash($_POST['portal_'.$key]??''));
        $kind=$field[1]??'text';
        if (in_array($kind,['university','programme'],true)) $value=absint($value);
        if (in_array($kind,['image','video','url','link'],true)) $value=dh_url($value);
        if ($kind==='checkbox') $value=$value==='1'?'1':'0';
        update_post_meta($id,'_dh_'.$key,$value);
    }
},20,2);

function dh_country_base() {
    static $rows;
    if (!$rows) $rows=array_column(json_decode(file_get_contents(__DIR__.'/countries.json'),true),null,'iso');
    return $rows;
}
function dh_countries() {
    return array_replace(dh_country_base(),get_option('dh_country_overrides',[]));
}
add_action('admin_menu',function () {
    add_menu_page('Countries','Countries','manage_options','dh-countries','dh_country_admin','dashicons-admin-site-alt3',34);
});
function dh_country_admin() {
    if (!current_user_can('manage_options')) return;
    $base=dh_country_base();
    if (isset($_POST['dh_save_country'])) {
        check_admin_referer('dh_country');
        $iso=sanitize_key($_POST['iso']??'');
        $iso=strtoupper($iso);
        $dial=trim(sanitize_text_field(wp_unslash($_POST['dial']??'')));
        $name=sanitize_text_field(wp_unslash($_POST['country_name']??''));
        $changes=get_option('dh_country_overrides',[]);
        if (isset($base[$iso]) && $_POST['dh_save_country']==='reset') {
            unset($changes[$iso]);
        } elseif (isset($base[$iso]) && $name && (preg_match('/^\+[1-9][0-9]{0,2}$/D',$dial)||(!$dial&&!$base[$iso]['dial']))) {
            $changes[$iso]=compact('iso','name','dial');
        } else {
            echo '<div class="notice notice-error"><p>Check the country name and international dialing code.</p></div>';
        }
        update_option('dh_country_overrides',$changes);
    }
    echo '<div class="wrap"><h1>Countries and territories</h1><p>Change a display name or dialing prefix. Reset restores the original entry.</p>';
    echo '<table class="widefat striped"><thead><tr><th>ISO</th><th>Name and prefix</th></tr></thead>';
    foreach (dh_countries() as $c) {
        echo '<tr><td>'.esc_html($c['iso']).'</td><td><form method="post">';
        wp_nonce_field('dh_country','_wpnonce',false);
        echo '<input type="hidden" name="iso" value="'.esc_attr($c['iso']).'">';
        echo '<input aria-label="Country name" class="regular-text" name="country_name" value="'.esc_attr($c['name']).'"> ';
        echo '<input aria-label="Dial code" size="6" name="dial" value="'.esc_attr($c['dial']).'"> ';
        echo '<button class="button" name="dh_save_country" value="save">Save</button> <button class="button" name="dh_save_country" value="reset">Reset</button></form></td></tr>';
    }
    echo '</table></div>';
}
