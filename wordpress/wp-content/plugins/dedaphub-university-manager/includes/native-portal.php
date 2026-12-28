<?php
defined('ABSPATH') || exit;

function dh_native_submission() {
    if (!isset($_POST['dh_native_submit'])) return;
    if (!wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['dh_native_nonce']??'')),'dh_native_enquiry')) return new WP_Error('expired','Reload the page and try again.');
    if (!empty($_POST['website'])) return new WP_Error('invalid','Check the form.');
    $posted=wp_unslash($_POST);
    $data=[];
    foreach (['country_code','full_name','email','phone','enquiry_type','preferred_level','preferred_course','preferred_intake','preferred_university_name','student_category','message','request_id'] as $key) {
        $value=$posted[$key]??'';
        if (!is_string($value) || strlen($value)>($key==='message'?8000:1000)) return new WP_Error('invalid','Check your details.');
        $data[$key]=$key==='message'?sanitize_textarea_field($value):sanitize_text_field($value);
    }
    if (strlen($data['full_name'])>480 || strlen($data['email'])>254) return new WP_Error('invalid','Check your name and email.');
    // The browser offers courses from the selected institution. Recheck the pair
    // before saving and never store the internal Other marker as a course name.
    if (isset($posted['programme_choice'])) {
        if (!is_string($posted['programme_choice'])) return new WP_Error('course','Check your programme.');
        $choice=sanitize_text_field($posted['programme_choice']);
        if ($choice==='__other__') {
            if (trim($data['preferred_course'])==='') return new WP_Error('course','Enter your course name.');
        } elseif ($choice!=='') {
            $matched=false;
            foreach (dh_catalogue()['universities'] as $u) {
                if ($u['name']!==$data['preferred_university_name']) continue;
                foreach ($u['programmes'] as $p) {
                    if ($p['name']!==$choice || ($data['preferred_level'] && $p['level']!==$data['preferred_level'])) continue;
                    $data['preferred_course']=$p['name'];
                    $data['preferred_level']=$p['level'];
                    $matched=true;
                    break 2;
                }
            }
            if (!$matched) return new WP_Error('course','Choose a programme from this university or enter your own course.');
        } else $data['preferred_course']='';
    }
    $country=dh_countries()[$data['country_code']]??null;
    if (!$country) return new WP_Error('invalid','Select a country.');
    $phone=preg_replace('/[\s().-]/','',$data['phone']);
    if ($phone!==''&&!str_starts_with($phone,'+')) $phone=$country['dial'].ltrim($phone,'0');
    $data['phone']=$phone;
    $ip=hash_hmac('sha256',(string)($_SERVER['REMOTE_ADDR']??''),wp_salt('nonce'));
    $key='dh_submit_'.substr($ip,0,32);
    $count=(int)get_transient($key);
    if ($count>=8) return new WP_Error('rate_limit','Please wait before sending another enquiry.');
    set_transient($key,$count+1,10*MINUTE_IN_SECONDS);
    $req=new WP_REST_Request('POST');$req->set_header('Content-Type','application/json');$req->set_body(wp_json_encode($data));
    $response=dh_store_submission($req);
    if (is_wp_error($response)) return $response;
    return ['reference'=>$data['request_id']];
}

foreach (['dh_enquiry','dh_application'] as $type) {
    add_filter('manage_'.$type.'_posts_columns',function($columns){
        $columns['dh_workflow']='Workflow';$columns['dh_next']='Next follow-up';return $columns;
    });
    add_action('manage_'.$type.'_posts_custom_column',function($column,$id){
        if ($column==='dh_workflow') echo esc_html(get_post_meta($id,'_dh_status',true)?:'new');
        if ($column==='dh_next') echo esc_html(get_post_meta($id,'_dh_next_followup',true));
    },10,2);
    add_action('add_meta_boxes_'.$type,function($post){
        add_meta_box('dh_followup','Counsellor follow-up',function($p){
            wp_nonce_field('dh_followup','dh_followup_nonce');
            echo '<p><label>Next follow-up date <input type="date" name="dh_next_followup" value="'.esc_attr(get_post_meta($p->ID,'_dh_next_followup',true)).'"></label></p>';
            echo '<p><label>Assigned counsellor <input name="dh_assigned_counsellor" value="'.esc_attr(get_post_meta($p->ID,'_dh_assigned_counsellor',true)).'"></label></p>';
            echo '<p><label>Private notes<textarea class="widefat" name="dh_private_notes" rows="5">'.esc_textarea(get_post_meta($p->ID,'_dh_private_notes',true)).'</textarea></label></p>';
            echo '<p>Private tracking reference: <code>'.esc_html(get_post_meta($p->ID,'_dh_request_id',true)).'</code></p>';
        },$post->post_type,'normal');
    });
    add_action('save_post_'.$type,function($id){
        if (!current_user_can('manage_options')||!wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['dh_followup_nonce']??'')),'dh_followup')) return;
        foreach (['next_followup','assigned_counsellor','private_notes'] as $key) if (isset($_POST['dh_'.$key])) update_post_meta($id,'_dh_'.$key,sanitize_textarea_field(wp_unslash($_POST['dh_'.$key])));
    });
}
