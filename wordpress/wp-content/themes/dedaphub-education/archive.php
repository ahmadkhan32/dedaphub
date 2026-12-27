<?php get_header(); ?>
<section class="dh-section">
  <div class="dh-container">
    <h1><?php the_archive_title(); ?></h1>
    <div class="dh-grid dh-grid-3">
      <?php if (have_posts()): while (have_posts()): the_post(); ?>
        <article class="dh-card">
          <h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
          <p><?php echo esc_html(wp_trim_words(get_the_excerpt(), 22)); ?></p>
          <a class="dh-btn dh-btn-primary" href="<?php the_permalink(); ?>">View Details</a>
        </article>
      <?php endwhile; endif; ?>
    </div>
    <div style="margin-top:28px;"><?php the_posts_pagination(); ?></div>
  </div>
</section>
<?php get_footer(); ?>
