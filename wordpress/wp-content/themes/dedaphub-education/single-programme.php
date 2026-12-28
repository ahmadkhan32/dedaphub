<?php get_header(); ?>
<section class="dh-section"><div class="dh-container">
<?php while(have_posts()):the_post();$id=get_the_ID(); ?>
<article class="dh-card"><h1><?php the_title();?></h1><?php the_content();?>
<?php foreach(dh_theme_planner()['programmes'] as $p):if($p['id']!==$id)continue;?>
<p><a href="<?php echo esc_url($p['universityHref']); ?>"><?php echo esc_html($p['universityName']);?></a></p>
<p><strong>Duration:</strong> <?php echo esc_html($p['durationMonths']?$p['durationMonths'].' months':'Confirm with university');?></p>
<h2>Admission and English requirements</h2><p><?php echo esc_html($p['entry']?:'Confirm academic requirements with the university.'); ?></p><p><?php echo esc_html($p['english']?:'Confirm accepted English evidence.'); ?></p>
<h2>Published tuition fees</h2><?php dh_theme_fees($p['fees']);?>
<p><?php if($p['source'])echo '<a href="'.esc_url($p['source']).'">Official programme information</a>';?></p>
<?php endforeach;dh_theme_tool_links();?>
</article><?php endwhile;?>
</div></section><?php get_footer();?>
