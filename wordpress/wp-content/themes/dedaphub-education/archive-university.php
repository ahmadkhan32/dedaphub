<?php get_header(); ?>
<section class="dh-hero" style="padding:48px 0;">
  <div class="dh-container">
    <h1>Malaysian Universities Directory</h1>
    <p>Browse Public Universities (IPTA), Private Universities (IPTS), and International Branch Campuses managed via DedaHub Admin CRUD.</p>
  </div>
</section>
<section class="dh-section">
  <div class="dh-container dh-grid dh-grid-3">
    <?php if (have_posts()): while (have_posts()): the_post();
      $city = get_post_meta(get_the_ID(), '_dh_city', true);
      $state = get_post_meta(get_the_ID(), '_dh_state', true);
      $types = wp_get_post_terms(get_the_ID(), 'university_type', array('fields' => 'names'));
    ?>
      <article class="dh-card">
        <span class="dh-badge dh-badge-navy"><?php echo esc_html($types[0] ?? 'University'); ?></span>
        <h2 style="font-size:20px;margin-top:10px;"><?php the_title(); ?></h2>
        <p style="color:#5A6275;font-size:14px;"><?php echo esc_html(trim($city . ', ' . $state, ', ')); ?></p>
        <p><?php echo esc_html(wp_trim_words(get_the_excerpt() ?: get_the_content(), 20)); ?></p>
        <a class="dh-btn dh-btn-primary" href="<?php the_permalink(); ?>">View University &amp; Fees</a>
      </article>
    <?php endwhile; else: ?>
      <div class="dh-card"><p>No universities added yet. Use <strong>Universities &rarr; Add New</strong> or <strong>DedaHub Settings &rarr; Data Import</strong>.</p></div>
    <?php endif; ?>
  </div>
</section>
<?php get_footer(); ?>
