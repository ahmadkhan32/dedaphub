<?php
defined('ABSPATH') || exit;

add_action('rest_api_init',function () {
    register_rest_route('dedaphub/v1','/enquiries',[
        'methods'=>'POST',
        'permission_callback'=>function ($req) {
            return defined('DEDAPHUB_API_TOKEN') && DEDAPHUB_API_TOKEN!==''
                && hash_equals(DEDAPHUB_API_TOKEN,(string)$req->get_header('X-DedaHub-Token'));
        },
        'callback'=>'dh_store_submission'
    ]);
});
function dh_store_submission($req) {
    $values=$req->get_json_params();
    $c=dh_countries()[$values['country_code']??'']??null;
    $type=$values['enquiry_type']??'';
    $name=sanitize_text_field($values['full_name']??'');
    $email=trim($values['email']??'');
    $phone=trim($values['phone']??'');
    if (!$name || !$c || !in_array($type,['registration','application','contact','counselling','fee_quote','partner_agent'],true)
        || ($email!==''&&!is_email($email)) || ($phone!==''&&(!preg_match('/^\+[1-9][0-9]{3,14}$/D',$phone)
        || ($c['dial']&&!str_starts_with($phone,$c['dial']))))) {
        return new WP_Error('invalid_student','Check the student details.',['status'=>400]);
    }
    $meta=['_dh_full_name'=>$name,'_dh_status'=>'new','_dh_country'=>$c['name'],'_dh_country_code'=>$c['iso'],
        '_dh_dial_code'=>$c['dial'],'_dh_email'=>$email,'_dh_phone'=>$phone,'_dh_enquiry_type'=>$type,
        '_dh_message'=>sanitize_textarea_field($values['message']??'')];
    foreach (['preferred_level','preferred_course','preferred_intake','preferred_university_name','student_category'] as $key) {
        $field=['preferred_university_name'=>'preferred_uni','student_category'=>'student_cat'][$key]??$key;
        $meta['_dh_'.$field]=sanitize_text_field($values[$key]??'');
    }
    $id=wp_insert_post(wp_slash([
        'post_type'=>$type==='application'?'dh_application':'dh_enquiry',
        'post_title'=>$name.' — '.$type,'post_status'=>'private','meta_input'=>$meta
    ]),true);
    if (!$id||is_wp_error($id)) return new WP_Error('save_failed','Could not save submission.',['status'=>500]);
    return new WP_REST_Response(['ok'=>true,'id'=>$id],201);
}
