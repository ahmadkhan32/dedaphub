</main>
<?php
$phone = dedaphub_get_setting('contact_phone', '+60 11-6798 8719');
$wa = 'https://wa.me/' . preg_replace('/[^0-9]/', '', dedaphub_get_setting('whatsapp_number', '601167988719'));
$email = dedaphub_get_setting('contact_email', 'zulyca@dedaphub.com');
$logo = dedaphub_get_setting('logo_url', DEDAPHUB_URI . '/assets/images/dedaphub-light.webp');
$groups = [
    'Explore' => ['universities'=>'Universities', 'programmes'=>'Programmes', 'compare'=>'Compare programmes', 'countries'=>'Countries', 'study-levels'=>'Study levels', 'study-in-malaysia'=>'Study in Malaysia'],
    'Admissions' => ['eligibility'=>'Check eligibility', 'admission-requirements'=>'Requirements', 'application-process'=>'How to apply', 'intakes'=>'Intake dates', 'student-registration'=>'Student registration', 'track-application'=>'Track application'],
    'Study planning' => ['fees'=>'Tuition fees', 'study-cost'=>'Cost calculator', 'scholarships'=>'Scholarships', 'visa-guidance'=>'Visa guidance', 'study-in-malaysia-from-pakistan'=>'Guide for Pakistan', 'blog'=>'Student articles'],
    'Support' => ['student-guide'=>'Student guide', 'consultation'=>'Consultation', 'enquiry'=>'Enquiry', 'faq'=>'FAQs', 'about'=>'About us', 'contact'=>'Contact'],
];
?>
<footer class="dh-footer">
  <div class="dh-container dh-footer-grid">
    <div class="dh-footer-contact">
      <a class="dh-brand" href="<?php echo esc_url(home_url('/')); ?>">
        <img src="<?php echo esc_url($logo); ?>" alt="Dedap Hub" loading="lazy">
        <?php if (!dedaphub_get_setting('logo_url')): ?><span>Education consultancy</span><?php endif; ?>
      </a>
      <div>
        <a href="tel:<?php echo esc_attr(preg_replace('/[^+0-9]/', '', $phone)); ?>"><?php echo esc_html($phone); ?></a>
        <a href="mailto:<?php echo esc_attr($email); ?>"><?php echo esc_html($email); ?></a>
        <a href="<?php echo esc_url($wa); ?>" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        <?php foreach(['facebook_url'=>'Facebook','instagram_url'=>'Instagram'] as $key=>$label):
          if (dedaphub_get_setting($key)) echo '<a href="'.esc_url(dedaphub_get_setting($key)).'">'.esc_html($label).'</a>';
        endforeach; ?>
      </div>
    </div>
    <?php foreach ($groups as $title=>$items): ?>
      <nav aria-label="<?php echo esc_attr($title); ?>">
        <h3><?php echo esc_html($title); ?></h3>
        <div id="dh-links-<?php echo esc_attr(sanitize_title($title)); ?>">
          <?php foreach($items as $slug=>$label) echo dh_theme_link($slug, $label); ?>
        </div>
      </nav>
    <?php endforeach; ?>
  </div>
  <div class="dh-container"><div class="dh-footer-bottom">
    <span>&copy; <?php echo esc_html(gmdate('Y')); ?> Dedap Hub Education Consultancy</span>
    <?php echo dh_theme_link('privacy-policy','Privacy') . dh_theme_link('terms','Terms') . dh_theme_link('media-credits','Media credits'); ?>
  </div></div>
</footer>
<a class="dh-whatsapp-float" href="<?php echo esc_url($wa); ?>" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <?php /* Brand glyph shared with the public frontend. */ ?>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.05L2.3 22l5.1-1.33A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.18 8.18 0 0 1-4.17-1.14l-.3-.18-3.02.79.81-2.94-.2-.3A8.2 8.2 0 1 1 12.04 20.1zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.63.8-.78.96-.14.17-.29.19-.54.06a6.73 6.73 0 0 1-1.98-1.22 7.45 7.45 0 0 1-1.37-1.7c-.14-.25-.02-.38.1-.5.12-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.13.17 1.74 2.66 4.22 3.73.59.25 1.05.4 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.08.14-1.18-.06-.1-.23-.16-.47-.29z" />
  </svg>
</a>
<?php wp_footer(); ?>
</body>
</html>
