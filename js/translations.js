// Interface texts and currency symbols.

const TRANSLATIONS = {
  en: {
    locale: "en-US",
    language: "Language",
    reset: "Reset",
    currency: "Currency",
    usd: "US Dollar",
    eur: "Euro",
    gbp: "British Pound",
    campaignStart: "Campaign Start",
    campaignEnd: "Campaign End",
    totalRevenue: "Total Revenue",
    orderValue: "Avg. Order Value",
    prospects: "Prospects",
    leads: "Leads",
    customers: "Customers",
    leadRate: "Lead Response Rate",
    prospectRate: "Prospect Response Rate",
    month: "Month",
    months: "Months",
    people: "people",
    chartLabel: "Monthly forecast",
    invalidDates: "Choose an end date that is after the start date.",
    campaignTooLong: "Choose a campaign of 10 years or less.",
    missingAmounts: "Enter a revenue and an order value above 0.",
  },
  bg: {
    locale: "bg-BG",
    language: "Език",
    reset: "Нулиране",
    currency: "Валута",
    usd: "Щатски долар",
    eur: "Евро",
    gbp: "Британска лира",
    campaignStart: "Начало на кампанията",
    campaignEnd: "Край на кампанията",
    totalRevenue: "Общ оборот",
    orderValue: "Средна стойност на поръчка",
    prospects: "Контакти",
    leads: "Потенциални клиенти",
    customers: "Клиенти",
    leadRate: "Процент на отговорите от потенциални клиенти",
    prospectRate: "Процент на отговорите от контакти",
    month: "Месец",
    months: "Месеци",
    people: "души",
    chartLabel: "Месечна прогноза",
    invalidDates: "Изберете крайна дата, която е след началната.",
    campaignTooLong: "Изберете кампания до 10 години.",
    missingAmounts: "Въведете оборот и стойност на поръчка над 0.",
  },
};

const CURRENCY_SYMBOLS = { USD: "$", EUR: "€", GBP: "£" };

let currentLanguage = "en";

function translate(key) {
  return TRANSLATIONS[currentLanguage][key];
}

// Fills every element that has a data-text attribute.
function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;

  for (const element of document.querySelectorAll("[data-text]")) {
    element.textContent = translate(element.dataset.text);
  }

  for (const option of document.querySelectorAll("#currency option")) {
    const name = translate(option.value.toLowerCase());
    option.textContent = `${CURRENCY_SYMBOLS[option.value]} ${name}`;
  }
}

// Changes the symbol only: amounts are not converted.
function setCurrency(currency) {
  for (const element of document.querySelectorAll(".money-symbol")) {
    element.textContent = CURRENCY_SYMBOLS[currency];
  }
}
