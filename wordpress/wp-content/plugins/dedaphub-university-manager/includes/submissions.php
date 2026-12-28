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
    $request_id=$values['request_id']??wp_generate_uuid4();
    if (!is_string($request_id) || !wp_is_uuid($request_id,4)) {
        return new WP_Error('invalid_id','Invalid form reference.',['status'=>400]);
    }
    // Keep one private record when a browser retries a submission after a lost response.
    $lock='dh_saving_'.$request_id;
    if (!add_option($lock,time(),'',false)) {
        return new WP_Error('saving','Please retry shortly.',['status'=>409]);
    }
    try {
        $saved=get_posts([
            'post_type'=>['dh_application','dh_enquiry'],'post_status'=>['private','draft','pending','publish','trash'],
            'meta_key'=>'_dh_request_id','meta_value'=>$request_id,'numberposts'=>1,'fields'=>'ids'
        ]);
        if ($saved) return new WP_REST_Response(['ok'=>true,'id'=>$saved[0]],200);
        $meta['_dh_request_id']=$request_id;
        $id=wp_insert_post(wp_slash([
            'post_type'=>$type==='application'?'dh_application':'dh_enquiry',
            'post_title'=>$name.' — '.$type,'post_status'=>'private','meta_input'=>$meta
        ]),true);
    } finally {
        delete_option($lock);
    }
    if (!$id||is_wp_error($id)) return new WP_Error('save_failed','Could not save submission.',['status'=>500]);
    return new WP_REST_Response(['ok'=>true,'id'=>$id],201);
}

function dh_private_application_status($reference) {
    if (!is_string($reference) || !wp_is_uuid($reference,4)) return new WP_Error('invalid_reference','Enter your private reference.',['status'=>400]);
    $records=get_posts(['post_type'=>['dh_enquiry','dh_application'],'post_status'=>'private',
        'meta_key'=>'_dh_request_id','meta_value'=>$reference,'numberposts'=>1,'fields'=>'ids']);
    if (!$records) return new WP_Error('not_found','No matching private reference.',['status'=>404]);
    $status=get_post_meta($records[0],'_dh_status',true);
    if (!in_array($status,['new','contacted','shortlisting','applied','visa_stage','closed'],true)) return new WP_Error('status_unavailable','Contact your counsellor.',['status'=>404]);
    return new WP_REST_Response(['status'=>$status],200,['Cache-Control'=>'no-store']);
}
add_action('rest_api_init',function(){
    register_rest_route('dedaphub/v1','/application-status',[
        'methods'=>'POST','permission_callback'=>function($req){
            return defined('DEDAPHUB_API_TOKEN')&&DEDAPHUB_API_TOKEN!==''&&hash_equals(DEDAPHUB_API_TOKEN,(string)$req->get_header('X-DedaHub-Token'));
        },'callback'=>function($req){return dh_private_application_status($req->get_param('reference'));}
    ]);
});
