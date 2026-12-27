<?php get_header(); ?>
<section class="dh-section">
  <div class="dh-container">
    <?php while (have_posts()): the_post(); ?>
      <article class="dh-card">
        <span class="dh-badge dh-badge-navy"><?php echo esc_html(get_the_date()); ?></span>
        <h1 style="margin-top:12px;"><?php the_title(); ?></h1>
        <div><?php the_content(); ?></div>
      </article>
    <?php endwhile; ?>
  </div>
</section>
<?php get_footer(); ?>
