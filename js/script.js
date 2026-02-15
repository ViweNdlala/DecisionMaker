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

  // get best choice header
  const bestOptionA = document.querySelector(".bchoice-1");
  const bestOptionB = document.querySelector(".bchoice-2");

  function syncOptions(){
    rateOptionA.textContent = optionAInput.value.trim() || defaultA;
    rateOptionB.textContent = optionBInput.value.trim() || defaultB;
    bestOptionA.textContent = optionAInput.value.trim() || defaultA;
    bestOptionB.textContent = optionBInput.value.trim() || defaultB;
  }

  // listen for typing
  optionAInput.addEventListener("input",syncOptions);
  optionBInput.addEventListener("input", syncOptions);


/**
 * Section: Rate your priorities 
 */

// Show and hide rating description
const ratingSections = document.querySelectorAll(".rating-expand");

ratingSections.forEach(section => {
  const arrowDown = section.querySelector(".arrow-down");
  const arrowUp = section.querySelector(".arrow-up");
  const ratingDescription = section.nextElementSibling;

  // Initial state of arrows
  arrowUp.style.display = "none";
  ratingDescription.style.display = "none";

  // Show description
  arrowDown.addEventListener("click", () => {
    arrowDown.style.display = "none";
    arrowUp.style.display = "inline-block";
    ratingDescription.style.display = "block";
  });

  // Hide description
  arrowUp.addEventListener("click", () => {
    arrowUp.style.display = "none";
    arrowDown.style.display = "inline-block";
    ratingDescription.style.display = "none";
  });

});


// updateSliderProgress: show slider track color
function updateSliderProgress(slider){
  let min = slider.min;
  let max= slider.max;
  let value = slider.value;
  let percentage = ((value-min) / (max-min)) *100;

  slider.style.background =
    "linear-gradient(to right, #4c66af " +
    percentage +
    "%, #ddd " +
    percentage +
    "%)";

}

const sliderCells = document.querySelectorAll(".slider-cell");
const recommendationEl = document.querySelector("#recommendation");
// const rateOptionA = document.querySelector("#rate-option-a");
// const rateOptionB = document.querySelector("#rate-option-b");

// Store values properly
let options = {
  optionA: {
    importance: 0,
    urgency: 0,
    longTerm: 0,
    effort: 0,
    stress: 0
  },
  optionB: {
    importance: 0,
    urgency: 0,
    longTerm: 0,
    effort: 0,
    stress: 0
  }
};

// function to translate numbers to words
function getLevel(value){
  if(value >= 4) return "High";
  if(value >=2) return "Medium";
  return "Low";
}

// function to generateSummary data within table
function generateSummary(optionData) {
  let summary = [];
  summary.push(`${getLevel(optionData.importance)} Importance`);
  summary.push(`${getLevel(optionData.urgency)} Urgency`);
  summary.push(`${getLevel(optionData.effort)} Effort Required`);
  summary.push(`${getLevel(optionData.longTerm)} Long Term Benefit`);
  summary.push(`${getLevel(optionData.stress)} Stress Level`);

  return summary;
}

// update table details function
function updateChoiceTable(scoreA, scoreB){
  // const totalScoreA = scoreA;
  // const totalScoreB = scoreB;
  const totalScoreAEl = document.querySelector(".total-score-a");
  const totalScoreBEl = document.querySelector(".total-score-b");
  const summaryAEl = document.querySelector(".summary-a");
  const summaryBEl = document.querySelector(".summary-b");

  totalScoreAEl.textContent = `Total Score: ${scoreA}`;
  totalScoreBEl.textContent = `Total Score: ${scoreB}`;

  // generate summaries
  const summaryA = generateSummary(options.optionA);
  const summaryB = generateSummary(options.optionB);

  // Convert array to HTML list
  summaryAEl.innerHTML = summaryA.map(item => `<p>
                                                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e2c20cfb"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>
                                                  ${item}</p>`).join("");
  summaryBEl.innerHTML = summaryB.map(item => `<p>
                                                  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e2c20cfb""><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>
                                                  ${item}</p>`).join("");
}

// Update recommendation function
function updateRecommendation() {

  let scoreA = 0;
  let scoreB = 0;

  // Positive criteria
  scoreA += options.optionA.importance;
  scoreA += options.optionA.urgency;
  scoreA += options.optionA.longTerm;

  scoreB += options.optionB.importance;
  scoreB += options.optionB.urgency;
  scoreB += options.optionB.longTerm;

  // Negative criteria (subtract)
  scoreA -= options.optionA.effort;
  scoreA -= options.optionA.stress;

  scoreB -= options.optionB.effort;
  scoreB -= options.optionB.stress;

  updateChoiceTable(scoreA, scoreB);

  if (scoreA > scoreB) {
    recommendationEl.textContent = rateOptionA.textContent;
  } else if (scoreB > scoreA) {
    recommendationEl.textContent = rateOptionB.textContent;
  } else {
    // recommendationEl.textContent = "Tie";
    recommendationEl.textContent = "Ask someone you trust";
  }
}


// Loop through sliders
sliderCells.forEach(cell => {

  const slider = cell.querySelector("input[type='range']");
  const valueDisplay = cell.querySelector(".value");

  valueDisplay.textContent = slider.value;
  updateSliderProgress(slider);

  slider.addEventListener("input", function () {

    valueDisplay.textContent = slider.value;
    updateSliderProgress(slider);

    const option = slider.dataset.option;
    const criterion = slider.dataset.criterion;
    const value = Number(slider.value);

    if (option === "A") {
      options.optionA[criterion] = value;
    } else {
      options.optionB[criterion] = value;
    }

    updateRecommendation();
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
