// Connects the form and sliders to the result cards and the chart.

const settingsForm = document.getElementById("settings");
const languageSelect = document.getElementById("language");
const currencySelect = document.getElementById("currency");
const revenueInput = document.getElementById("total-revenue");
const orderValueInput = document.getElementById("order-value");
const leadRateInput = document.getElementById("lead-rate");
const prospectRateInput = document.getElementById("prospect-rate");
const startInput = document.getElementById("campaign-start");
const endInput = document.getElementById("campaign-end");
const chartContainer = document.getElementById("chart");

function updateSlider(slider) {
  const output = document.getElementById(slider.id + "-value");

  output.textContent = Number(slider.value).toFixed(2) + "%";
  slider.style.setProperty("--fill", slider.value + "%");
}

function updateCard(name, people, percent) {
  const value = document.getElementById(name + "-value");
  const percentLabel = document.getElementById(name + "-percent");
  const bar = document.getElementById(name + "-bar");

  value.textContent = Math.round(people).toLocaleString(translate("locale"));
  percentLabel.textContent = Math.round(percent) + "%";
  bar.style.width = percent + "%";
}

function update() {
  setLanguage(languageSelect.value);
  setCurrency(currencySelect.value);

  const leadRate = Number(leadRateInput.value);
  const prospectRate = Number(prospectRateInput.value);

  const funnel = calculateFunnel(
    Number(revenueInput.value),
    Number(orderValueInput.value),
    leadRate,
    prospectRate
  );
  const percentages = calculatePercentages(funnel, leadRate, prospectRate);

  updateSlider(leadRateInput);
  updateSlider(prospectRateInput);

  for (const name of ["prospects", "leads", "customers"]) {
    updateCard(name, funnel[name], percentages[name]);
  }

  drawChart(chartContainer, funnel, countMonths(startInput.value, endInput.value));
}

// Restores the starting values but keeps the chosen language.
function resetCalculator() {
  const language = languageSelect.value;

  settingsForm.reset();
  languageSelect.value = language;
  leadRateInput.value = leadRateInput.defaultValue;
  prospectRateInput.value = prospectRateInput.defaultValue;
  update();
}

document.getElementById("reset-button").addEventListener("click", resetCalculator);

// Pressing Enter in a field should not reload the page.
settingsForm.addEventListener("submit", (event) => event.preventDefault());

settingsForm.addEventListener("input", update);
leadRateInput.addEventListener("input", update);
prospectRateInput.addEventListener("input", update);

update();
