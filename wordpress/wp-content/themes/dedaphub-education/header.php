<!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open();
$phone = dedaphub_get_setting('contact_phone', '+60 11-6798 8719');
$wa    = dedaphub_get_setting('whatsapp_number', '601167988719');
$email = dedaphub_get_setting('contact_email', 'zulyca@dedaphub.com');
$fb    = dedaphub_get_setting('facebook_url', '');
$ig    = dedaphub_get_setting('instagram_url', '');
$gh    = dedaphub_get_setting('github_url', 'https://github.com/ahmadkhan32/dedaphub');
$logo  = dedaphub_get_setting('logo_url', DEDAPHUB_URI . '/assets/images/dedaphub-light.webp');
?>
<div class="dh-topbar">
  <div class="dh-container dh-topbar-inner">
    <div>
      <a href="tel:<?php echo esc_attr(preg_replace('/[^\d+]/', '', $phone)); ?>">Call: <?php echo esc_html($phone); ?></a>
      &nbsp;|&nbsp;
      <a href="mailto:<?php echo esc_attr($email); ?>"><?php echo esc_html($email); ?></a>
    </div>
    <div style="display:flex;gap:14px;align-items:center;">
      <a href="https://wa.me/<?php echo esc_attr($wa); ?>" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <?php if ($fb): ?><a href="<?php echo esc_url($fb); ?>" target="_blank" rel="noopener noreferrer">Facebook</a><?php endif; ?>
      <?php if ($ig): ?><a href="<?php echo esc_url($ig); ?>" target="_blank" rel="noopener noreferrer">Instagram</a><?php endif; ?>
      <a href="<?php echo esc_url($gh); ?>" target="_blank" rel="noopener noreferrer">GitHub</a>
    </div>
  </div>
</div>

<header class="dh-header">
  <div class="dh-container dh-header-inner">
    <a class="dh-brand" href="<?php echo esc_url(home_url('/')); ?>" aria-label="<?php bloginfo('name'); ?>">
      <img src="<?php echo esc_url($logo); ?>" alt="Dedap Hub" />
      <?php if (!dedaphub_get_setting('logo_url')): ?><span>Education consultancy</span><?php endif; ?>
    </a>

    <button class="dh-mobile-toggle" type="button" id="dhMobileToggle" aria-expanded="false" aria-controls="dhPrimaryNav">
      Menu
    </button>

    <nav class="dh-nav" id="dhPrimaryNav" aria-label="Primary Navigation">
      <?php
      if (has_nav_menu('primary')) {
          wp_nav_menu(array('theme_location' => 'primary', 'container' => false, 'depth' => 2));
      } else {
          ?>
          <ul>
            <li><a href="<?php echo esc_url(home_url('/')); ?>">Home</a></li>
            <li class="menu-item-has-children">
              <a href="<?php echo esc_url(get_post_type_archive_link('university')); ?>">Universities ▾</a>
              <ul class="sub-menu">
                <li><a href="<?php echo esc_url(home_url('/universities/')); ?>">All Universities</a></li>
                <li><a href="<?php echo esc_url(home_url('/universities-type/public/')); ?>">Public Universities</a></li>
                <li><a href="<?php echo esc_url(home_url('/universities-type/private/')); ?>">Private Universities</a></li>
                <li><a href="<?php echo esc_url(home_url('/universities-type/branch-campus/')); ?>">Branch Campuses</a></li>
              </ul>
            </li>
            <li class="menu-item-has-children">
              <a href="<?php echo esc_url(home_url('/programmes/')); ?>">Study Levels ▾</a>
              <ul class="sub-menu">
                <li><a href="<?php echo esc_url(home_url('/study-levels/foundation/')); ?>">Foundation</a></li>
                <li><a href="<?php echo esc_url(home_url('/study-levels/diploma/')); ?>">Diploma</a></li>
                <li><a href="<?php echo esc_url(home_url('/study-levels/bachelor/')); ?>">Bachelor's (BS)</a></li>
                <li><a href="<?php echo esc_url(home_url('/study-levels/masters/')); ?>">Master's</a></li>
                <li><a href="<?php echo esc_url(home_url('/study-levels/phd/')); ?>">PhD / Doctoral</a></li>
              </ul>
            </li>
            <li><a href="<?php echo esc_url(home_url('/fees/')); ?>">Fees &amp; Scholarships</a></li>
            <li class="menu-item-has-children"><a href="<?php echo esc_url(home_url('/eligibility/')); ?>">Student Tools ▾</a><ul class="sub-menu"><?php foreach(["eligibility"=>"Eligibility","study-cost"=>"Study Costs","compare"=>"Compare","student-guide"=>"Student Guidance","track-application"=>"Track Application"] as $slug=>$label) echo "<li>".dh_theme_link($slug,$label)."</li>"; ?></ul></li>
            <li><a href="<?php echo esc_url(home_url('/contact/')); ?>">Contact</a></li>
          </ul>
          <?php
      }
      ?>
    </nav>

    <a class="dh-btn dh-btn-gold" href="<?php echo esc_url(home_url('/apply-now/')); ?>">
      Apply Now
    </a>
  </div>
</header>
<main id="content">
