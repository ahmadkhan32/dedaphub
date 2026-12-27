<?php
defined('ABSPATH') || exit;

// Match the current and previous importer formats without changing editorial fields.
function dh_existing_starter($type,$slug,$title,$meta,$level='') {
    $statuses=['publish','draft','pending','future','private','trash'];
    $query=['post_type'=>$type,'post_status'=>$statuses,'numberposts'=>-1,'orderby'=>'ID','order'=>'ASC'];
    $known=get_posts($query+['meta_key'=>'_dh_starter_key','meta_value'=>$slug]);
    if ($known) return $known[0]->ID;
    $existing=get_page_by_path($slug,OBJECT,[$type]);
    if ($existing) return $existing->ID;

    // Older installations can have a custom slug. Never match a programme by name alone.
    if ($type==='tuition_fee') {
        $conditions=[];
        foreach (['university_id','programme_id','student_cat','academic_year','currency','fee_period'] as $key) {
            $conditions[]=['key'=>'_dh_'.$key,'value'=>$meta[$key]];
        }
        $fees=get_posts($query+['meta_query'=>$conditions]);
        return $fees ? $fees[0]->ID : 0;
    }
    foreach (get_posts($query+['title'=>$title]) as $post) {
        $id=$post->ID;
        if ($type==='university' && strcasecmp(trim(dh_meta($id,'city')),trim($meta['city']))!==0) continue;
        if (isset($meta['university_id']) && (int)dh_meta($id,'university_id')!==$meta['university_id']) continue;
        if ($type==='programme' && dh_term($id,'study_level')!==$level) continue;
        if ($type==='dh_slide' && (dh_meta($id,'video')!==$meta['video'] || dh_meta($id,'poster')!==$meta['poster'])) continue;
        return $id;
    }
    return 0;
}
function dh_insert_starter($type,$slug,$title,$meta=[],$body='',$order=0,$level='') {
    $slug=sanitize_title($slug);
    $existing=dh_existing_starter($type,$slug,$title,$meta,$level);
    if ($existing) {
        add_post_meta($existing,'_dh_starter_key',$slug,true);
        return $existing;
    }
    $fields=['_dh_starter_key'=>$slug];
    foreach ($meta as $key=>$value) $fields['_dh_'.$key]=$value;
    $id=wp_insert_post(wp_slash([
        'post_type'=>$type,'post_name'=>$slug,'post_status'=>'publish','post_title'=>$title,
        'post_content'=>$body,'meta_input'=>$fields,'menu_order'=>$order
    ]),true);
    if (is_wp_error($id)) wp_die(esc_html($id->get_error_message()));
    return $id;
}
function dh_seed_catalogue() {
    if (!current_user_can('manage_options') || !function_exists('dedaphub_seed_default_terms')) {
        wp_die('Activate DedaHub Education and sign in as an administrator.');
    }
    dedaphub_seed_default_terms();
    $data=json_decode(file_get_contents(__DIR__.'/starter.json'),true);
    $ids=[];
    foreach ($data['universities'] as $i=>$u) {
        $slug=$u['slug'];
        $uid=dh_insert_starter('university',$slug,$u['name'],[
            'short_name'=>$u['shortName'],'country'=>'Malaysia','city'=>$u['city'],'state'=>$u['state'],
            'website'=>$u['website'],'official_fee_url'=>$u['officialFeeUrl'],'established'=>$u['established'],
            'intakes'=>implode(', ',$u['intakes'])
        ],$u['description'],$i);
        $ids[$slug]=$uid;
        if (!dh_term($uid,'university_type')) wp_set_object_terms($uid,str_replace('_','-',$u['type']),'university_type');
        foreach ($u['campuses'] as $j=>$name) {
            dh_insert_starter('campus',$slug.'-campus-'.$j,$name,['university_id'=>$uid]);
        }
        $programmes=[];
        foreach ($u['programmes'] as $p) {
            $key=sanitize_title($p['name']);
            $id=dh_insert_starter('programme',$key.'-'.$slug,$p['name'],['university_id'=>$uid,'duration_months'=>$p['durationMonths'],'entry_req'=>$p['entry']??'','source_url'=>$p['url']??''],'',0,$p['level']);
            $programmes[$p['level']][$p['name']]=$id;
            if (!dh_term($id,'study_level')) wp_set_object_terms($id,$p['level'],'study_level');
            if (!dh_term($id,'faculty_area')) wp_set_object_terms($id,$p['course'],'faculty_area');
        }
        foreach ($u['fees'] as $f) {
            $key=$slug.'-'.$f['programme'].'-'.$f['category'].'-'.$f['academicYear'];
            dh_insert_starter('tuition_fee',$key,$u['shortName'].' · '.$f['programme'].' · '.$f['category'],[
                'university_id'=>$uid,'programme_id'=>$programmes[$f['level']][$f['programme']],'student_cat'=>$f['category'],
                'fee_min'=>$f['min'],'fee_max'=>$f['max'],'currency'=>$f['currency'],'fee_period'=>$f['period'],
                'academic_year'=>$f['academicYear'],'source_url'=>$f['sourceUrl'],'verified_at'=>$f['verifiedAt'],'verified'=>'1','fee_notes'=>$f['notes']??''
            ]);
        }
    }
    foreach ($data['scholarships'] as $s) {
        dh_insert_starter('scholarship',$s['slug'],$s['name'],[
            'university_id'=>$ids[$s['universitySlug']??'']??0,'coverage'=>$s['coverage'],
            'eligibility'=>$s['eligibility'],'deadline'=>$s['deadline'],'source_url'=>$s['sourceUrl']
        ],$s['criteria']);
    }
    foreach ($data['slides'] as $i=>$slide) {
        $title=$slide['heading'];$body=$slide['description'];
        unset($slide['heading'],$slide['description']);
        dh_insert_starter('dh_slide','portal-slide-'.$i,$title,$slide,$body,($i+1)*10);
    }
}
add_action('admin_menu',function () {
    add_submenu_page('dedaphub-settings','Starter catalogue','Starter catalogue','manage_options','dh-starter',function () {
        if (!current_user_can('manage_options')) return;
        echo '<div class="wrap"><h1>Starter catalogue</h1>';
        if (isset($_POST['dh_import_starter'])) {
            check_admin_referer('dh_starter');
            dh_seed_catalogue();
            echo '<div class="notice notice-success"><p>Import complete. Review the published entries.</p></div>';
        }
        echo '<p>Publish the bundled Malaysian directory, linked programmes, sourced fees, scholarships and five slides. Reimports preserve matching records, including renamed starter entries. Run this on a fresh site before connecting the portal.</p>';
        echo '<form method="post">';
        wp_nonce_field('dh_starter');
        submit_button('Import and publish starter catalogue','primary','dh_import_starter');
        echo '</form></div>';
    });
},20);
