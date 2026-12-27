<?php get_header();
while (have_posts()): the_post();
  $uni_id   = get_the_ID();
  $city     = get_post_meta($uni_id, '_dh_city', true);
  $state    = get_post_meta($uni_id, '_dh_state', true);
  $website  = get_post_meta($uni_id, '_dh_website', true);
  $fee_url  = get_post_meta($uni_id, '_dh_official_fee_url', true);
  $note     = get_post_meta($uni_id, '_dh_source_note', true);
  $fees     = get_posts(array(
    'post_type'      => 'tuition_fee',
    'posts_per_page' => 100,
    'meta_query'     => array(array('key' => '_dh_university_id', 'value' => $uni_id)),
  ));
?>
<section class="dh-hero" style="padding:48px 0;">
  <div class="dh-container">
    <h1><?php the_title(); ?></h1>
    <p><?php echo esc_html(trim($city . ', ' . $state . ', Malaysia', ', ')); ?></p>
  </div>
</section>
<section class="dh-section">
  <div class="dh-container">
    <div class="dh-card" style="margin-bottom:28px;">
      <h2>University Overview</h2>
      <?php the_content(); ?>
      <?php if ($website || $fee_url): ?>
        <p style="margin-top:16px;">
          <?php if ($website): ?><a class="dh-btn dh-btn-outline" href="<?php echo esc_url($website); ?>" target="_blank" rel="noopener noreferrer">Official Website</a><?php endif; ?>
          <?php if ($fee_url): ?><a class="dh-btn dh-btn-primary" href="<?php echo esc_url($fee_url); ?>" target="_blank" rel="noopener noreferrer">Official Fee Page</a><?php endif; ?>
        </p>
      <?php endif; ?>
    </div>

    <h2>Tuition Fee Structure (International vs Malaysian)</h2>
    <?php if ($note): ?><p style="color:#5A6275;font-size:14px;"><?php echo esc_html($note); ?></p><?php endif; ?>
    <div class="dh-table-wrap">
      <table class="dh-table">
        <thead>
          <tr>
            <th>Programme</th>
            <th>Student Category</th>
            <th>Tuition Range</th>
            <th>Period</th>
            <th>6% SST</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          <?php if ($fees): foreach ($fees as $f):
            $cur = get_post_meta($f->ID, '_dh_currency', true) ?: 'MYR';
            $min = number_format((float) get_post_meta($f->ID, '_dh_fee_min', true));
            $max = number_format((float) get_post_meta($f->ID, '_dh_fee_max', true));
            $sst = get_post_meta($f->ID, '_dh_sst_applicable', true) === '1' ? 'Applicable (+6%)' : 'No';
            $src = get_post_meta($f->ID, '_dh_source_url', true);
          ?>
            <tr>
              <td><?php echo esc_html(get_post_meta($f->ID, '_dh_programme_name', true) ?: $f->post_title); ?></td>
              <td><span class="dh-badge dh-badge-navy"><?php echo esc_html(ucfirst(get_post_meta($f->ID, '_dh_student_cat', true) ?: 'international')); ?></span></td>
              <td><strong><?php echo esc_html($cur === 'USD' ? "USD {$min} – {$max}" : "RM {$min} – {$max}"); ?></strong></td>
              <td><?php echo esc_html(str_replace('_', ' ', get_post_meta($f->ID, '_dh_fee_period', true) ?: 'total_programme')); ?></td>
              <td><?php echo esc_html($sst); ?></td>
              <td><?php echo $src ? '<a href="' . esc_url($src) . '" target="_blank" rel="noopener noreferrer">Official Link</a>' : 'Verify with university'; ?></td>
            </tr>
          <?php endforeach; else: ?>
            <tr><td colspan="6">No tuition fee entries linked yet. Add fee records under <strong>Tuition Fees &rarr; Add New</strong>.</td></tr>
          <?php endif; ?>
        </tbody>
      </table>
    </div>
  </div>
</section>
<?php endwhile; get_footer(); ?>
