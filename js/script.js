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

/**
 * Section: Compare Options
 */

// get input values
  const optionAInput = document.getElementById("option-a");
  const optionBInput = document.getElementById("option-b");
  const defaultA = "OptionA";
  const defaultB = "OptionB";

  // get rate table headers
  const rateOptionA = document.getElementById("rate-option-a");
  const rateOptionB = document.getElementById("rate-option-b");

  function syncOptions(){
    rateOptionA.textContent = optionAInput.value.trim() || defaultA;
    rateOptionB.textContent = optionBInput.value.trim() || defaultB;
  }

  // listen for typing
  optionAInput.addEventListener("input",syncOptions);
  optionBInput.addEventListener("input", syncOptions);


/**
 * Section: Rate your priorities 
 */

// slider cells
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


/**
 * Section: Contact Us
 */
function submitEmail(event){
  event.preventDefault();

  const fnameInput = document.getElementById("fname").value;
  const lnameInput = document.querySelector("#lname").value;
  const continentInput = document.querySelector("#continent").value;
  const textInput = document.querySelector("#subject").value;

  const email = "viwendlala806@gmail.com";
  const subject = `Contact Form = ${fnameInput} ${lnameInput}`;

  const body = 
  `First Name: ${fnameInput}%0D%0A` +
  `Last Name: ${lnameInput}%0D%0A` +
  `Continent: ${continentInput}%0D%0A%0D%0A` +
  `Message: ${textInput}`;

  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  alert(textInput);
}
