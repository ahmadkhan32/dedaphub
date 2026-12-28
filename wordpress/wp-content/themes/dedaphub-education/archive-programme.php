<?php get_header(); ?>
<section class="dh-section">
  <div class="dh-container">
    <h1>Programmes (Foundation to PhD)</h1>
    <div class="dh-grid dh-grid-3">
      <?php if (have_posts()): while (have_posts()): the_post(); ?>
        <article class="dh-card">
          <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
          <?php $months = (int) get_post_meta(get_the_ID(), '_dh_duration_months', true); ?>
          <p><?php echo esc_html(get_the_title((int)get_post_meta(get_the_ID(), '_dh_university_id', true))); ?></p>
          <?php if ($months): ?><p>Duration: <?php echo esc_html($months); ?> months</p><?php endif; ?>
          <a class="dh-btn dh-btn-primary" href="<?php the_permalink(); ?>">View Programme</a>
        </article>
      <?php endwhile; endif; ?>
    </div>
    <?php the_posts_pagination(); ?>
  </div>
</section>
<?php get_footer(); ?>
