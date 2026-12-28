</main>
<?php
$phone = dedaphub_get_setting('contact_phone', '+92 332 0809686');
$wa    = dedaphub_get_setting('whatsapp_number', '923320809686');
$email = dedaphub_get_setting('contact_email', 'info@dedaphub.com');
$fb    = dedaphub_get_setting('facebook_url', '');
$ig    = dedaphub_get_setting('instagram_url', '');
$gh    = dedaphub_get_setting('github_url', 'https://github.com/ahmadkhan32/dedaphub');
$logo  = dedaphub_get_setting('logo_url', DEDAPHUB_URI . '/assets/images/dedaphub-light.webp');
?>
<footer class="dh-footer">
  <div class="dh-container dh-grid dh-grid-4">
    <div>
      <img src="<?php echo esc_url($logo); ?>" alt="DedaHub" style="width:174px;height:auto;margin-bottom:14px;" />
      <p style="font-size:14px;">Malaysia University Admission &amp; Fee Portal — transparent public, private, and branch campus pathways from Foundation to PhD.</p>
    </div>
    <div>
      <h3>Universities &amp; Levels</h3>
      <ul style="list-style:none;padding:0;margin:0;line-height:2;">
        <li><a href="<?php echo esc_url(home_url('/universities/')); ?>">All Malaysian Universities</a></li>
        <li><a href="<?php echo esc_url(home_url('/study-levels/foundation/')); ?>">Foundation Programmes</a></li>
        <li><a href="<?php echo esc_url(home_url('/study-levels/diploma/')); ?>">Diploma Programmes</a></li>
        <li><a href="<?php echo esc_url(home_url('/study-levels/bachelor/')); ?>">Bachelor's (BS)</a></li>
        <li><a href="<?php echo esc_url(home_url('/study-levels/masters/')); ?>">Master's</a></li>
        <li><a href="<?php echo esc_url(home_url('/study-levels/phd/')); ?>">PhD / Doctoral</a></li>
      </ul>
    </div>
    <div>
      <h3>Consultancy</h3>
      <ul style="list-style:none;padding:0;margin:0;line-height:2;">
        <li><?php echo dh_theme_link("eligibility","Free assessment"); ?></li><li><?php echo dh_theme_link("study-cost","Study cost planner"); ?></li><li><?php echo dh_theme_link("compare","Compare programmes"); ?></li>
        <li><a href="<?php echo esc_url(home_url('/fees/')); ?>">Fee Comparison</a></li>
        <li><a href="<?php echo esc_url(home_url('/scholarships/')); ?>">Scholarships</a></li>
        <li><a href="<?php echo esc_url(home_url('/contact/')); ?>">Contact &amp; Free Counselling</a></li>
      </ul>
    </div>
    <div>
      <h3>Contact DedaHub</h3>
      <p style="margin:0 0 8px;">Phone / WhatsApp:<br><a href="tel:<?php echo esc_attr(preg_replace('/[^\d+]/', '', $phone)); ?>"><?php echo esc_html($phone); ?></a></p>
      <p style="margin:0 0 8px;">Email: <a href="mailto:<?php echo esc_attr($email); ?>"><?php echo esc_html($email); ?></a></p>
      <p style="margin:12px 0 0;display:flex;gap:12px;flex-wrap:wrap;">
        <a href="https://wa.me/<?php echo esc_attr($wa); ?>" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <?php if ($fb): ?><a href="<?php echo esc_url($fb); ?>" target="_blank" rel="noopener noreferrer">Facebook</a><?php endif; ?>
        <?php if ($ig): ?><a href="<?php echo esc_url($ig); ?>" target="_blank" rel="noopener noreferrer">Instagram</a><?php endif; ?>
        <a href="<?php echo esc_url($gh); ?>" target="_blank" rel="noopener noreferrer">GitHub</a>
      </p>
    </div>
  </div>
  <div class="dh-container dh-footer-bottom">
    <span>&copy; <?php echo esc_html(gmdate('Y')); ?> DedaHub Education Consultancy (www.dedaphub.com). All rights reserved.</span>
    <span><?php echo dh_theme_link("privacy-policy","Privacy Policy")." · ".dh_theme_link("terms","Terms")." · ".dh_theme_link("about","About us"); ?></span>
  </div>
</footer>

<a class="dh-whatsapp-float" href="https://wa.me/<?php echo esc_attr($wa); ?>" target="_blank" rel="noopener noreferrer" aria-label="Chat with DedaHub on WhatsApp">
  WhatsApp: <?php echo esc_html($phone); ?>
</a>

<?php wp_footer(); ?>
</body>
</html>
