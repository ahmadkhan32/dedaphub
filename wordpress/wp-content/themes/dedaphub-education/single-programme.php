<?php get_header(); ?>
<section class="dh-section">
  <div class="dh-container">
    <?php while (have_posts()): the_post(); ?>
      <article class="dh-card">
        <h1><?php the_title(); ?></h1>
        <p><strong>Duration:</strong> <?php echo esc_html(get_post_meta(get_the_ID(), '_dh_duration_months', true) ?: '—'); ?> months</p>
        <p><strong>Entry Requirements:</strong> <?php echo esc_html(get_post_meta(get_the_ID(), '_dh_entry_req', true) ?: 'Verify with university.'); ?></p>
        <p><strong>English Requirement:</strong> <?php echo esc_html(get_post_meta(get_the_ID(), '_dh_english_req', true) ?: 'IELTS 5.5–6.5 or equivalent.'); ?></p>
        <div><?php the_content(); ?></div>
      </article>
    <?php endwhile; ?>
  </div>
</section>
<?php get_footer(); ?>
