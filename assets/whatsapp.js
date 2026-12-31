document.querySelectorAll('a[data-msg]').forEach(a => {
  a.href = 'https://wa.me/558191319764?text=' + encodeURIComponent(a.dataset.msg);
});
