jQuery(function ($) {
  $(document).on('click', '.dh-pick', function () {
    const target = document.getElementById(this.dataset.field);
    const type = this.dataset.type;
    const frame = wp.media({
      title: 'Select ' + type,
      library: { type: type === 'video' ? ['video/mp4', 'video/webm'] : 'image' },
      multiple: false,
    });
    frame.on('select', function () {
      target.value = frame.state().get('selection').first().toJSON().url;
      $(target).trigger('change');
    });
    frame.open();
  });
});
