<script>
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', !expanded);
  siteNav.classList.toggle('open');
});

/* Dropdowns */
document.querySelectorAll('.dropdown-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const parent = btn.closest('.dropdown');
    const open = parent.classList.contains('open');

    document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));
    btn.setAttribute('aria-expanded', !open);

    if(!open) parent.classList.add('open');
  });
});
</script>
