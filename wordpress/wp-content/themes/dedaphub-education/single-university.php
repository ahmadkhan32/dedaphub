<?php get_header();
while (have_posts()): the_post();
  $uni_id   = get_the_ID();
  $city     = get_post_meta($uni_id, '_dh_city', true);
  $state    = get_post_meta($uni_id, '_dh_state', true);
  $website  = get_post_meta($uni_id, '_dh_website', true);
  $fee_url  = get_post_meta($uni_id, '_dh_official_fee_url', true);
  $note     = get_post_meta($uni_id, '_dh_source_note', true);
  $fees = []; $university = null;
  if (function_exists('dh_catalogue')) {
      foreach (dh_catalogue()['universities'] as $school) {
          if ($school['id']===$uni_id) { $fees=$school['fees']; $university=$school; }
      }
  }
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

    <?php if($university): ?><h2>Available programmes</h2><div class="dh-grid dh-grid-3"><?php foreach($university["programmes"] as $p): ?><article class="dh-card"><h3><a href="<?php echo esc_url(get_permalink($p["id"])); ?>"><?php echo esc_html($p["name"]); ?></a></h3><p><?php echo esc_html($p["entry"]?: "Confirm academic requirements."); ?></p></article><?php endforeach; ?></div><h2>Intakes</h2><p><?php echo esc_html(implode(" · ",$university["intakes"])?: "Confirm intake availability."); ?></p><h2>Scholarships</h2><?php foreach($university["scholarships"] as $a): ?><p><a href="<?php echo esc_url($a["sourceUrl"]); ?>"><?php echo esc_html($a["name"]); ?></a> — <?php echo esc_html($a["eligibility"]); ?></p><?php endforeach; endif; ?>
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
            <th>Year and verification</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          <?php if ($fees): foreach ($fees as $f): ?>
            <tr>
              <td><?php echo esc_html($f['programme']); ?></td>
              <td><?php echo esc_html($f['category']); ?></td>
              <td><?php echo esc_html($f['currency'].' '.number_format($f['min'],2).($f['min']===$f['max']?'':' – '.number_format($f['max'],2))); ?></td>
              <td><?php echo esc_html(str_replace('_',' ',$f['period'])); ?></td>
              <td><?php echo esc_html($f['academicYear'].' · Checked '.$f['verifiedAt']); ?></td>
              <td><a href="<?php echo esc_url($f['sourceUrl']); ?>">Official schedule</a></td>
            </tr>
          <?php endforeach; else: ?>
            <tr><td colspan="6">Confirm fees with the university for your programme and intake.</td></tr>
          <?php endif; ?>
        </tbody>
      </table>
    </div>
    <?php dh_theme_tool_links(); ?>
  </div>
</section>
<?php endwhile; get_footer(); ?>
