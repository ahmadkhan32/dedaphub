<?php get_header();
$unis = get_posts(array('post_type' => 'university', 'posts_per_page' => 6, 'post_status' => 'publish'));
?>
<section class="dh-hero">
  <div class="dh-container">
    <span class="dh-badge dh-badge-gold" style="margin-bottom:14px;">Study in Malaysia — Public &amp; Private</span>
    <h1>Find the right university in Malaysia</h1>
    <p>Compare Foundation, Diploma, Bachelor's (BS), Master's, and PhD programmes across Malaysian public research universities, private institutions, and international branch campuses.</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px;">
      <a class="dh-btn dh-btn-gold" href="<?php echo esc_url(home_url('/universities/')); ?>">Explore Universities</a>
      <a class="dh-btn dh-btn-outline" style="border-color:#FFFFFF;color:#FFFFFF;" href="https://wa.me/<?php echo esc_attr(dedaphub_get_setting('whatsapp_number', '601167988719')); ?>" target="_blank" rel="noopener noreferrer">Free WhatsApp Counselling</a>
    </div>
  </div>
</section>

<section class="dh-section"><div class="dh-container"><?php dh_theme_tool_links(); ?></div></section>
<section class="dh-section">
  <div class="dh-container">
    <h2>Featured Malaysian Universities</h2>
    <?php if ($unis): ?>
      <div class="dh-grid dh-grid-3">
        <?php foreach ($unis as $u):
          $city = get_post_meta($u->ID, '_dh_city', true);
          $state = get_post_meta($u->ID, '_dh_state', true);
          $terms = wp_get_post_terms($u->ID, 'university_type', array('fields' => 'names'));
        ?>
          <article class="dh-card">
            <span class="dh-badge dh-badge-navy"><?php echo esc_html($terms[0] ?? 'University'); ?></span>
            <h3 style="margin-top:12px;"><?php echo esc_html($u->post_title); ?></h3>
            <p style="color:#5A6275;font-size:14px;"><?php echo esc_html(trim($city . ', ' . $state, ', ')); ?></p>
            <a class="dh-btn dh-btn-primary" href="<?php echo esc_url(get_permalink($u)); ?>">View Details &amp; Fees</a>
          </article>
        <?php endforeach; ?>
      </div>
    <?php else: ?>
      <div class="dh-card">
        <p>Import the Malaysia university dataset via <strong>DedaHub Settings &rarr; Data Import</strong> in the WordPress Admin Dashboard using <code>scraper/output/universities.json</code>.</p>
      </div>
    <?php endif; ?>
  </div>
</section>
<section class="dh-section dh-section-alt"><div class="dh-container"><h2>Request student guidance</h2><?php dh_theme_form("counselling"); ?></div></section>
<?php get_footer(); ?>
