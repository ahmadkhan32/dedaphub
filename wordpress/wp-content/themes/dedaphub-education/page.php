<?php get_header(); ?>
<section class="dh-section">
  <div class="dh-container">
    <?php while (have_posts()): the_post(); ?>
      <article class="dh-card">
        <h1><?php the_title(); ?></h1>
        <div><?php the_content(); ?></div>
      </article>
    <?php endwhile; ?>
  </div>
</section>
<?php get_footer(); ?>
