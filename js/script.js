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
document.querySelectorAll(".slider-cell").forEach(cell => {
        const slider = cell.querySelector("input[type='range']");
        const value = cell.querySelector(".value");

        // Initialize value
        value.textContent = slider.value;

        // Update on move
        slider.addEventListener("input", () => {
            value.textContent = slider.value;
        });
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
}
