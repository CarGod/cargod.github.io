const grid = document.getElementById('works-grid');
const buttons = document.querySelectorAll('[data-work-filter]');

for (const button of buttons) {
  button.addEventListener('click', event => {
    event.stopPropagation();
    const category = button.dataset.workFilter;
    grid.dataset.filter = category;
    for (const control of buttons) control.setAttribute('aria-pressed', String(control === button));
    for (const item of grid.children) {
      item.hidden = category !== 'all' && category !== item.dataset.workCategory;
    }
  });
}
