<?php
defined('ABSPATH') || exit;
function dh_theme_pages() {
 return [
 'eligibility'=>'Free eligibility assessment','compare'=>'Compare programmes','study-cost'=>'Study cost calculator','student-guide'=>'Student guidance assistant','consultation'=>'Request a consultation','track-application'=>'Track your application','apply-now'=>'Apply now','contact'=>'Contact us','enquiry'=>'Student enquiry','student-registration'=>'Student registration','fees'=>'Tuition fees','admission-requirements'=>'Admission requirements','intakes'=>'University intakes','study-in-malaysia'=>'Study in Malaysia','study-in-malaysia-from-pakistan'=>'Study in Malaysia from Pakistan','application-process'=>'Application process','visa-guidance'=>'Student visa guidance','about'=>'About Dedap Hub','faq'=>'Frequently asked questions','privacy-policy'=>'Privacy policy','terms'=>'Terms of use','countries'=>'Countries and territories','study-levels'=>'Study levels','media-credits'=>'Media credits','blog'=>'Student guides and news'
 ];
}
function dh_theme_link($slug,$label) {return '<a href="'.esc_url(home_url('/'.$slug.'/')).'">'.esc_html($label).'</a>';}
function dh_theme_catalogue() {static $data; if(!isset($data)) $data=function_exists('dh_catalogue')?dh_catalogue():['universities'=>[],'countries'=>[],'scholarships'=>[],'slides'=>[]];return $data;}
function dh_theme_planner() {
 $d=dh_theme_catalogue();$programmes=[];$courses=[];
 foreach($d['universities'] as $u) foreach($u['programmes'] as $p) {
  $course=$p['course'];
  if($course) $courses[$course]=['slug'=>$course,'name'=>ucwords(str_replace('-',' ',$course))];
  $programmes[]=array_merge($p,['type'=>$u['type'],'city'=>$u['city'],'universityName'=>$u['name'],'source'=>$p['url']?:$u['website'],'intakes'=>$u['intakes'],'awards'=>array_map(function($a){return ['name'=>$a['name'],'source'=>$a['sourceUrl']];},$u['scholarships']),'href'=>get_permalink($p['id']),'universityHref'=>get_permalink($u['id']),'fees'=>array_values(array_filter($u['fees'],function($f)use($p){return $f['programmeId']===$p['id'];}))]);
 }
 $links=[];foreach(['contact'=>'enquiry','fees'=>'fees','visa'=>'visa-guidance','intakes'=>'intakes','scholarships'=>'scholarships','programmes'=>'programmes','eligibility'=>'eligibility','cost'=>'study-cost','compare'=>'compare','guide'=>'student-guide','tracking'=>'track-application'] as $k=>$v) $links[$k]=home_url('/'.$v.'/');
 return ['countries'=>$d['countries'],'courses'=>array_values($courses),'programmes'=>$programmes,'whatsapp'=>'https://wa.me/'.preg_replace('/[^0-9]/','',dedaphub_get_setting('whatsapp_number','601167988719')),'links'=>$links];
}
add_action('wp_enqueue_scripts',function(){
 wp_enqueue_style('dh-student-tools',DEDAPHUB_URI.'/assets/student-tools.css',[],DEDAPHUB_VERSION);
 wp_enqueue_script('dh-student-tools',DEDAPHUB_URI.'/assets/js/student-bootstrap.mjs',[],DEDAPHUB_VERSION,true);
});
add_filter('script_loader_tag',function($tag,$handle){return $handle==='dh-student-tools'?str_replace('<script ','<script type="module" ',$tag):$tag;},10,2);
function dh_theme_tools($kind) {
 echo '<div class="dh-student-tool" data-kind="'.esc_attr($kind).'"><script type="application/json">'.wp_json_encode(dh_theme_planner(),JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT).'</script><div class="student-tool">Loading student tools…</div><noscript>Enable JavaScript to use this tool.</noscript></div>';
}
function dh_theme_tool_links(){
 $items=['eligibility'=>['Find your study options','Shortlist by level, subject and budget.'],'study-cost'=>['Calculate study costs','Plan tuition and living expenses.'],'compare'=>['Compare programmes','Compare fees and entry requirements.'],'consultation'=>['Talk to a counsellor','Request guidance for your next step.']];
 echo '<div class="tool-entry"><h2>How can we help you?</h2><div class="tool-entry-grid">';
 foreach($items as $slug=>$item) echo '<a href="'.esc_url(home_url('/'.$slug.'/')).'"><strong>'.esc_html($item[0]).'</strong><small>'.esc_html($item[1]).'</small></a>';
 echo '</div><p>'.dh_theme_link('student-guide','Student guidance').' · '.dh_theme_link('study-in-malaysia-from-pakistan','Pakistan student guide').' · '.dh_theme_link('track-application','Track application').'</p></div>';
}
add_action('template_redirect',function(){
 if(is_page(['enquiry','contact','apply-now','student-registration','consultation','track-application'])||is_front_page()) {
  nocache_headers();
  if(isset($_POST['dh_native_submit'])&&function_exists('dh_native_submission')) $GLOBALS['dh_native_result']=dh_native_submission();
 }
});
function dh_theme_form($type) {
 $countries=dh_theme_catalogue()['countries'];
 if(!$countries||!function_exists('dh_native_submission')){echo '<p>Online forms require the companion DedaHub University Manager plugin.</p>';return;}
 $result=$GLOBALS['dh_native_result']??null;
 if(is_wp_error($result)) echo '<p role="alert">'.esc_html($result->get_error_message()).'</p>';
 elseif(is_array($result)&&isset($result['reference'])){echo '<div class="tool-note" role="status">Your request has been saved. Keep your private reference: <strong>'.esc_html($result['reference']).'</strong> · '.dh_theme_link('track-application','Check status').'</div>';return;}
 $reference=isset($_POST['request_id'])&&is_string($_POST['request_id'])&&wp_is_uuid($_POST['request_id'],4)?$_POST['request_id']:wp_generate_uuid4();
 ?>
 <form method="post" class="tool-form dh-native-form">
 <?php wp_nonce_field('dh_native_enquiry','dh_native_nonce'); ?>
 <input type="hidden" name="request_id" value="<?php echo esc_attr($reference); ?>"><input type="hidden" name="enquiry_type" value="<?php echo esc_attr($type); ?>">
 <div class="dh-honeypot" aria-hidden="true"><label>Leave blank<input name="website" tabindex="-1" autocomplete="off"></label></div>
 <label>Search country or territory<input type="search" data-country-search placeholder="Search countries"></label>
 <label>Country<select name="country_code" required><?php foreach($countries as $c):?><option value="<?php echo esc_attr($c['iso']); ?>" data-dial="<?php echo esc_attr($c['dial']); ?>" <?php selected($c['iso'],'PK'); ?>><?php echo esc_html($c['name'].' '.$c['dial']); ?></option><?php endforeach;?></select></label>
 <label>Full name<input name="full_name" required maxlength="120" autocomplete="name"></label>
 <label>Phone (optional) · <span data-dial>+92</span><input name="phone" type="tel" maxlength="30" autocomplete="tel"></label>
 <label>Email (optional)<input name="email" type="email" maxlength="254" autocomplete="email"></label>
 <label>Study level<select name="preferred_level"><option value="">Not decided</option><?php foreach(['foundation','diploma','bachelor','masters','phd'] as $l) echo '<option value="'.esc_attr($l).'">'.esc_html(ucfirst($l)).'</option>';?></select></label>
 <label class="tool-action">Preferred university
   <select name="preferred_university_name">
     <option value="">Help me choose</option>
     <?php foreach(dh_theme_catalogue()['universities'] as $school):
       $options = array_map(function($p){return [$p['level'], $p['name']];}, $school['programmes']); ?>
       <option value="<?php echo esc_attr($school['name']); ?>" data-courses="<?php echo esc_attr(wp_json_encode($options)); ?>"><?php echo esc_html($school['name']); ?></option>
     <?php endforeach; ?>
   </select>
 </label>
 <label class="tool-action" data-course-picker hidden>Programme<select name="programme_choice" disabled></select></label>
 <label data-course-manual>Course name<input name="preferred_course" maxlength="200" placeholder="Enter a course or subject"></label>
 <label>Target intake<input name="preferred_intake" maxlength="100" placeholder="Month and year"></label>
 <label class="tool-action">Tell us what you need (qualification, budget, intake or preferred consultation time)<textarea name="message" rows="5" maxlength="2000"></textarea></label>
 <div class="tool-action"><p class="tool-muted">Your information is private and used to respond to your request. Do not upload passports or sensitive documents here. <?php echo dh_theme_link('privacy-policy','Privacy policy'); ?></p><button name="dh_native_submit" value="1" class="tool-primary">Send request</button></div>
 </form>
 <?php
}
function dh_theme_fees($fees) {
 if(!$fees){echo '<p class="tool-note">No verified fee published for this selection. Request the official fee schedule.</p>';return;}
 echo '<div class="dh-table-wrap"><table class="dh-table"><thead><tr><th>Programme</th><th>Student category</th><th>Tuition</th><th>Period</th><th>Academic year / source</th></tr></thead><tbody>';
 foreach($fees as $f) echo '<tr><td>'.esc_html($f['programme']).'</td><td>'.esc_html($f['category']).'</td><td>'.esc_html($f['currency'].' '.number_format($f['min']).($f['max']!=$f['min']?' – '.number_format($f['max']):'')).'</td><td>'.esc_html(str_replace('_',' ',$f['period'])).'</td><td>'.esc_html($f['academicYear'].' · '.$f['verifiedAt']).' <a href="'.esc_url($f['sourceUrl']).'">Official source</a></td></tr>';
 echo '</tbody></table></div>';
}
function dh_theme_page($atts) {
 $key=shortcode_atts(['key'=>''],$atts)['key'];$data=dh_theme_catalogue();
 ob_start();
 $tools=['eligibility'=>'eligibility','compare'=>'compare','study-cost'=>'cost','student-guide'=>'guide'];
 $forms=['consultation'=>'counselling','contact'=>'contact','enquiry'=>'counselling','apply-now'=>'application','student-registration'=>'registration'];
 if(isset($tools[$key])){echo '<p>Explore study options using published catalogue information. Final eligibility and costs must be confirmed by the university.</p>';dh_theme_tools($tools[$key]);}
 elseif(isset($forms[$key])){echo '<p>Share your study goals for personal guidance. Requests are not admission offers or confirmed bookings.</p>';dh_theme_form($forms[$key]);}
 elseif($key==='track-application'){
  echo '<p>Use the private reference from your saved enquiry or application. Only the workflow status is shown.</p>';
  if(isset($_POST['dh_track'])&&function_exists('dh_private_application_status')&&wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['dh_track_nonce']??'')),'dh_track')){
   $r=dh_private_application_status(sanitize_text_field(wp_unslash($_POST['reference']??'')));
   echo '<p class="tool-note">'.esc_html(is_wp_error($r)?$r->get_error_message():'Current status: '.str_replace('_',' ',$r->get_data()['status'])).'</p>';
  }
  echo '<form method="post" class="tool-form">';wp_nonce_field('dh_track','dh_track_nonce');echo '<label>Private reference<input required name="reference" maxlength="36" autocomplete="off"></label><button class="tool-primary" name="dh_track" value="1">Check status</button></form>';
 }
 elseif(in_array($key,['fees','intakes','admission-requirements'],true)){
  foreach($data['universities'] as $u){echo '<section class="dh-card dh-record"><h2><a href="'.esc_url(get_permalink($u['id'])).'">'.esc_html($u['name']).'</a></h2>';
   if($key==='fees')dh_theme_fees($u['fees']);
   if($key==='intakes')echo '<p>'.esc_html(implode(' · ',$u['intakes'])?:'Confirm intake availability and application deadlines with the university.').'</p>';
   if($key==='admission-requirements'){foreach($u['programmes'] as $p)echo '<h3><a href="'.esc_url(get_permalink($p['id'])).'">'.esc_html($p['name']).'</a></h3><p>'.esc_html($p['entry']?:'Confirm academic requirements.').'</p><p>'.esc_html($p['english']?:'Confirm English requirements.').'</p>';}
   echo '</section>';
  }
 }
 elseif($key==='countries'){echo '<ul class="dh-country-list">';foreach($data['countries'] as $c)echo '<li>'.esc_html($c['name'].' · '.$c['iso'].' · '.$c['dial']).'</li>';echo '</ul>';}
 elseif($key==='study-levels'){foreach(['foundation','diploma','bachelor','masters','phd'] as $l)echo '<p>'.dh_theme_link('study-levels/'.$l,ucfirst($l)).'</p>';}
 elseif($key==='blog'){foreach(get_posts(['numberposts'=>12,'post_status'=>'publish']) as $p)echo '<article><h2><a href="'.esc_url(get_permalink($p)).'">'.esc_html($p->post_title).'</a></h2></article>';echo '<p>'.dh_theme_link('study-in-malaysia-from-pakistan','Study in Malaysia from Pakistan').'</p>';}
 else{
  $copy=[
   'study-in-malaysia'=>'Explore Malaysian public, private and international branch campuses. Compare each programme’s published academic requirements, tuition, campus and intake before applying.',
   'study-in-malaysia-from-pakistan'=>'Start with your latest academic qualification (Matric, Intermediate, A Levels or degree), subject preferences and budget in MYR. Confirm subject grades and equivalency with the university. Compare tuition, housing, transport, visa and insurance costs. Prepare academic transcripts and English evidence where required. Admission and student pass decisions are separate.',
   'application-process'=>'1. Shortlist suitable programmes. 2. Confirm published entry and English requirements. 3. Obtain the official fee schedule and intake deadline. 4. Prepare required documents. 5. Submit through the authorised university process. 6. Track your offer and student pass with your counsellor.',
   'visa-guidance'=>'Ask the university and Education Malaysia Global Services (EMGS) about current student pass requirements, required documents, fees and processing. Never assume approval is guaranteed.',
   'about'=>'Dedap Hub is an education consultancy focused on helping students understand university options, study costs and the application process. Contact us for personalised guidance.',
   'faq'=>'Are fees guaranteed? No; published fee schedules may change. Is IELTS mandatory? It depends on the programme and accepted English evidence. Can I get a scholarship? Check individual award criteria and deadlines. Does submitting this form guarantee admission? No; the university decides.',
   'privacy-policy'=>'Enquiry details are stored privately to support your request. Optional contact details can be omitted. Keep tracking references private. Contact the consultancy to request correction or deletion. Do not submit sensitive documents through general enquiry forms.',
   'terms'=>'Catalogue information is informational and may change. Verify fees, admission decisions, scholarship dates and student pass requirements directly with official sources. Sending an enquiry is not an offer or a payment agreement.',
   'media-credits'=>'University media are provided through the site’s configured catalogue and media library. Administrators should upload only media they are authorised to use.'
  ];
  echo '<p>'.esc_html($copy[$key]??'Explore the student portal.').'</p>';
  if($key==='visa-guidance')echo '<p><a href="https://educationmalaysia.gov.my/">Official EMGS guidance</a></p>';
  if(in_array($key,['study-in-malaysia','study-in-malaysia-from-pakistan','application-process','about','faq','visa-guidance'],true))dh_theme_tool_links();
 }
 return ob_get_clean();
}
add_shortcode('dedaphub_page','dh_theme_page');
add_action('admin_menu',function(){add_theme_page('Dedap Hub Portal Setup','Dedap Hub Portal Setup','manage_options','dh-portal-setup',function(){
 if(isset($_POST['dh_create_pages'])){check_admin_referer('dh_create_pages');$count=0;foreach(dh_theme_pages() as $slug=>$title)if(!get_page_by_path($slug)){ $id=wp_insert_post(['post_type'=>'page','post_status'=>'publish','post_title'=>$title,'post_name'=>$slug,'post_content'=>'[dedaphub_page key="'.$slug.'"]'],true);if(!is_wp_error($id)&&$id)$count++;}flush_rewrite_rules();echo '<div class="notice notice-success"><p>'.esc_html($count).' new pages created. Existing pages were preserved.</p></div>';}
 echo '<div class="wrap"><h1>Dedap Hub Portal Setup</h1><p>Activate the companion manager plugin and import the starter catalogue from its admin screen. Create missing public pages below; existing pages will not be overwritten. Add the relevant [dedaphub_page key="eligibility"] shortcode to existing pages as needed. Use pretty permalinks.</p><form method="post">';wp_nonce_field('dh_create_pages');submit_button('Create missing portal pages','primary','dh_create_pages');echo '</form></div>';
 });});
