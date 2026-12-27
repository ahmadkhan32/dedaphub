<?php
defined('ABSPATH') || exit;

function dh_posts($type) {
    return get_posts(['post_type'=>$type,'post_status'=>'publish','posts_per_page'=>-1,
        'has_password'=>false,'orderby'=>['menu_order'=>'ASC','title'=>'ASC','ID'=>'ASC']]);
}
function dh_meta($id,$key) {
    return (string)get_post_meta($id,'_dh_'.$key,true);
}
function dh_url($value) {
    if (preg_match('~^/(?!/)[a-zA-Z0-9_./?&=#%+:-]*$~D',$value)) return $value;
    return wp_parse_url($value,PHP_URL_SCHEME)==='https' ? esc_url_raw($value,['https']) : '';
}
function dh_term($id,$taxonomy) {
    $terms=wp_get_post_terms($id,$taxonomy,['fields'=>'slugs']);
    return is_wp_error($terms)?'':($terms[0]??'');
}
function dh_fee_row($post,$programmes,$universities) {
    $id=$post->ID;
    $uid=(int)dh_meta($id,'university_id');
    $pid=(int)dh_meta($id,'programme_id');
    $p=$programmes[$pid]??null;
    $u=$universities[$uid]??null;
    if (!$u || !$p || $p['universityId']!==$uid || dh_meta($id,'verified')!=='1') return null;
    $year=dh_meta($id,'academic_year');
    $date=dh_meta($id,'verified_at');
    $url=dh_url(dh_meta($id,'source_url'));
    $host=wp_parse_url($url,PHP_URL_HOST);
    $official=false;
    foreach ([$u['website'],$u['officialFeeUrl']] as $site) {
        $domain=preg_replace('/^www\./','',(string)wp_parse_url($site,PHP_URL_HOST));
        if ($domain && $host && ($host===$domain || str_ends_with($host,'.'.$domain))) $official=true;
    }
    $min=(float)dh_meta($id,'fee_min');
    $max=(float)(dh_meta($id,'fee_max')?:$min);
    $category=dh_meta($id,'student_cat');
    $currency=dh_meta($id,'currency');
    $period=dh_meta($id,'fee_period');
    if (!$official || !preg_match('~^\d{4}(/\d{4})?$~D',$year)
        || !preg_match('/^\d{4}-\d{2}-\d{2}$/D',$date) || gmdate('Y-m-d',strtotime($date))!==$date
        || $date>gmdate('Y-m-d',time()+5*HOUR_IN_SECONDS) || $min<=0 || $max<$min
        || !in_array($category,['malaysian','international'],true) || !in_array($currency,['MYR','USD'],true)
        || !in_array($period,['per_year','per_semester','total_programme'],true)) return null;
    return [
        'universityId'=>$uid,'programmeId'=>$pid,'programme'=>$p['name'],'level'=>$p['level'],
        'category'=>$category,'period'=>$period,'min'=>$min,'max'=>$max,'currency'=>$currency,
        'sourceUrl'=>$url,'verifiedAt'=>$date,'academicYear'=>$year,'notes'=>dh_meta($id,'fee_notes'),
        'verificationStatus'=>'verified_official'
    ];
}
function dh_catalogue() {
    $universities=[];$programmes=[];$slides=[];$scholarships=[];
    foreach (dh_posts('university') as $post) {
        $id=$post->ID;
        $universities[$id]=[
            'id'=>$id,'slug'=>$post->post_name,'name'=>$post->post_title,'shortName'=>dh_meta($id,'short_name'),
            'description'=>wp_strip_all_tags($post->post_content),'city'=>dh_meta($id,'city'),'state'=>dh_meta($id,'state'),
            'starterSlug'=>dh_meta($id,'starter_key'),'established'=>dh_meta($id,'established'),
            'country'=>dh_meta($id,'country')?:'Malaysia','type'=>str_replace('-','_',dh_term($id,'university_type')),
            'logo'=>dh_url(dh_meta($id,'logo')),'video'=>dh_url(dh_meta($id,'video')),
            'poster'=>dh_url(dh_meta($id,'poster')?:get_the_post_thumbnail_url($id,'large')?:''),
            'website'=>dh_url(dh_meta($id,'website')),'officialFeeUrl'=>dh_url(dh_meta($id,'official_fee_url')),
            'intakes'=>array_values(array_filter(array_map('trim',explode(',',dh_meta($id,'intakes'))))),
            'programmes'=>[],'fees'=>[],'campuses'=>[],'admissions'=>[],'scholarships'=>[]
        ];
    }
    foreach (dh_posts('programme') as $post) {
        $id=$post->ID;
        $uid=(int)dh_meta($id,'university_id');
        $level=dh_term($id,'study_level');
        if (!isset($universities[$uid]) || !in_array($level,['foundation','diploma','bachelor','masters','phd'],true)) continue;
        $programmes[$id]=[
            'id'=>$id,'universityId'=>$uid,'slug'=>$post->post_name,'name'=>$post->post_title,'level'=>$level,
            'durationMonths'=>(int)dh_meta($id,'duration_months'),'course'=>dh_term($id,'faculty_area'),
            'description'=>wp_strip_all_tags($post->post_content),'url'=>dh_url(dh_meta($id,'source_url')),
            'entry'=>dh_meta($id,'entry_req'),'english'=>dh_meta($id,'english_req')
        ];
        $universities[$uid]['programmes'][]=$programmes[$id];
        if ($programmes[$id]['entry']) $universities[$uid]['admissions'][]=[
            'title'=>$post->post_title.' ·','detail'=>$programmes[$id]['entry'],'url'=>$programmes[$id]['url']
        ];
    }
    foreach (dh_posts('tuition_fee') as $post) {
        $fee=dh_fee_row($post,$programmes,$universities);
        if ($fee) $universities[$fee['universityId']]['fees'][]=$fee;
    }
    foreach (dh_posts('scholarship') as $post) {
        $id=$post->ID;
        $uid=(int)dh_meta($id,'university_id');
        if ($uid&&!isset($universities[$uid])) continue;
        $award=['name'=>$post->post_title,'slug'=>$post->post_name,'university'=>$universities[$uid]['name']??'',
            'eligibility'=>dh_meta($id,'eligibility'),'criteria'=>wp_strip_all_tags($post->post_content),
            'coverage'=>dh_meta($id,'coverage'),'deadline'=>dh_meta($id,'deadline'),'sourceUrl'=>dh_url(dh_meta($id,'source_url'))];
        $scholarships[]=$award;
        if ($uid) $universities[$uid]['scholarships'][]=$award;
    }
    foreach (['campus','dh_intake','dh_admission_req'] as $type) {
        foreach (dh_posts($type) as $post) {
            $id=$post->ID;
            $uid=(int)dh_meta($id,'university_id');
            if (!isset($universities[$uid])) continue;
            if ($type==='campus') $universities[$uid]['campuses'][]=$post->post_title;
            if ($type==='dh_intake') $universities[$uid]['intakes'][]=implode(' · ',array_filter([
                $post->post_title,dh_meta($id,'start_month'),dh_meta($id,'status'),dh_meta($id,'deadline')
            ]));
            if ($type==='dh_admission_req') $universities[$uid]['admissions'][]=[
                'title'=>$post->post_title,'detail'=>wp_strip_all_tags($post->post_content),'url'=>dh_url(dh_meta($id,'source_url'))];
        }
    }
    foreach (dh_posts('dh_slide') as $post) {
        $id=$post->ID;
        $slides[]=['heading'=>$post->post_title,'description'=>wp_strip_all_tags($post->post_content),
            'poster'=>dh_url(dh_meta($id,'poster')),'mobile'=>dh_url(dh_meta($id,'mobile')),
            'video'=>dh_url(dh_meta($id,'video')),'button'=>dh_meta($id,'button'),'url'=>dh_url(dh_meta($id,'url'))];
    }
    $settings=array_intersect_key(get_option('dedaphub_settings',[]),array_flip([
        'logo_url','contact_phone','whatsapp_number','contact_email','facebook_url','instagram_url','github_url',
        'color_navy','color_navy_dark','color_gold','color_gold_dark','color_canvas'
    ]));
    return ['universities'=>array_values($universities),'slides'=>$slides,'scholarships'=>$scholarships,
        'countries'=>array_values(dh_countries()),'settings'=>$settings];
}
add_action('rest_api_init',function () {
    foreach (['portal','universities','settings','fees'] as $key) {
        register_rest_route('dedaphub/v1','/'.$key,['methods'=>'GET','permission_callback'=>'__return_true',
            'callback'=>function ($req) use ($key) {
                $data=dh_catalogue();
                if ($key==='portal') return $data;
                if ($key!=='fees') return $data[$key];
                $fees=[];
                foreach ($data['universities'] as $u) {
                    if (!$req['university_id'] || (int)$req['university_id']===$u['id']) $fees=array_merge($fees,$u['fees']);
                }
                return $fees;
            }
        ]);
    }
});
