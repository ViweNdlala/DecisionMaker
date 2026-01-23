/**
 * JavaScript file for all actions in the desicion app
 */

// NAVIGATION
function showSidebar(){
    const sidebar = document.querySelector(".sidebar");
    sidebar.style.display = "flex";
}

function hideSidebar(){
    const sidebar = document.querySelector(".sidebar");
    sidebar.style.display = "none";
}


/**Rating */
document.querySelectorAll('.slider-cell').forEach(cell => {
  const slider = cell.querySelector('input');
  const bubble = cell.querySelector('.bubble');
  const ticks = cell.querySelectorAll('.ticks span');

  function updateUI() {
    const value = Number(slider.value);
    const percent = ((value - 1) / 4) * 100;

    bubble.textContent = value;
    bubble.style.left = `${percent}%`;

    ticks.forEach((tick, i) => {
      tick.style.background = i + 1 === value ? '#2563eb' : '#fff';
    });
  }

  slider.addEventListener('input', updateUI);
  updateUI();
});
