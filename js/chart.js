// Draws the monthly forecast as an SVG bar chart.

const MAX_MONTHS = 120;
const CHART = { width: 560, height: 420, left: 44, right: 24, top: 8, bottom: 32 };

// Number of campaign months. A started month counts as a full one.
// Returns 0 when a date is missing or the end is before the start.
function countMonths(startText, endText) {
  if (!startText || !endText || endText < startText) {
    return 0;
  }

  const [startYear, startMonth, startDay] = startText.split("-").map(Number);
  const [endYear, endMonth, endDay] = endText.split("-").map(Number);

  let months = (endYear - startYear) * 12 + (endMonth - startMonth);
  if (endDay > startDay) {
    months += 1;
  }

  return Math.max(months, 1);
}

// Running totals: the last month equals the final result.
function buildMonthlyData(funnel, months) {
  const data = [];

  for (let month = 1; month <= months; month++) {
    data.push({
      month,
      prospects: (funnel.prospects * month) / months,
      leads: (funnel.leads * month) / months,
      customers: (funnel.customers * month) / months,
    });
  }

  return data;
}

// A round step (1, 2, 5, 10, 20, 50...) that gives at most 7 steps.
function getTickStep(max) {
  const roughStep = Math.max(max / 7, 1);
  const power = 10 ** Math.floor(Math.log10(roughStep));
  const factor = [1, 2, 5, 10].find((item) => item * power >= roughStep);

  return factor * power;
}

function createSvg(tag, attributes, text = "") {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);

  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
  element.textContent = text;

  return element;
}

function showChartMessage(container, message) {
  const paragraph = document.createElement("p");
  paragraph.className = "chart-message";
  paragraph.textContent = message;
  container.replaceChildren(paragraph);
}

function drawAxis(svg, max, scale) {
  const bottom = CHART.height - CHART.bottom;
  const format = new Intl.NumberFormat(translate("locale"), { notation: "compact" });

  for (let tick = 0; tick <= max; tick += getTickStep(max)) {
    const x = CHART.left + tick * scale;
    svg.append(
      createSvg("line", { x1: x, x2: x, y1: CHART.top, y2: bottom + 5, class: "chart-grid" }),
      createSvg("text", { x, y: bottom + 18, "text-anchor": "middle" }, `${format.format(tick)} ${translate("people")}`)
    );
  }

  const middle = (CHART.top + bottom) / 2;
  svg.append(
    createSvg("text", { x: 12, y: middle, "text-anchor": "middle", transform: `rotate(-90 12 ${middle})` }, translate("months"))
  );
}

function drawMonth(svg, item, rowHeight, scale, labelStep) {
  const y = CHART.top + (item.month - 1) * rowHeight;
  const group = createSvg("g", { class: "chart-month" });

  // Each bar is a little thinner than the one behind it.
  const bars = { prospects: 0.9, leads: 0.78, customers: 0.66 };
  for (const [name, size] of Object.entries(bars)) {
    group.append(
      createSvg("rect", {
        x: CHART.left,
        y: y + (rowHeight * (1 - size)) / 2,
        width: item[name] * scale,
        height: rowHeight * size,
        class: `bar-${name}`,
      })
    );
  }

  if (item.month % labelStep === 0) {
    svg.append(
      createSvg("text", { x: CHART.left - 8, y: y + rowHeight / 2 + 4, "text-anchor": "end" }, item.month)
    );
  }
  svg.append(group);

  return group;
}

function addTooltip(container, group, item, tooltip) {
  group.addEventListener("pointermove", (event) => {
    const area = container.getBoundingClientRect();

    tooltip.textContent = [
      `${translate("month")} #${item.month}`,
      `${translate("prospects")}: ${Math.round(item.prospects)}`,
      `${translate("leads")}: ${Math.round(item.leads)}`,
      `${translate("customers")}: ${Math.round(item.customers)}`,
    ].join("\n");
    tooltip.hidden = false;

    const x = event.clientX - area.left + 14;
    const y = event.clientY - area.top - tooltip.offsetHeight / 2;
    tooltip.style.left = Math.min(x, area.width - tooltip.offsetWidth) + "px";
    tooltip.style.top = Math.max(y, 0) + "px";
  });

  group.addEventListener("pointerleave", () => {
    tooltip.hidden = true;
  });
}

function drawChart(container, funnel, months) {
  if (months === 0) {
    showChartMessage(container, translate("invalidDates"));
    return;
  }
  if (months > MAX_MONTHS) {
    showChartMessage(container, translate("campaignTooLong"));
    return;
  }
  if (funnel.prospects === 0) {
    showChartMessage(container, translate("missingAmounts"));
    return;
  }

  const svg = createSvg("svg", {
    viewBox: `0 0 ${CHART.width} ${CHART.height}`,
    role: "img",
    "aria-label": `${translate("chartLabel")}: ${months}`,
  });
  const tooltip = document.createElement("div");
  tooltip.className = "chart-tooltip";
  tooltip.hidden = true;

  const scale = (CHART.width - CHART.left - CHART.right) / funnel.prospects;
  const rowHeight = (CHART.height - CHART.top - CHART.bottom) / months;
  const labelStep = Math.ceil(months / 24);

  drawAxis(svg, funnel.prospects, scale);
  for (const item of buildMonthlyData(funnel, months)) {
    const group = drawMonth(svg, item, rowHeight, scale, labelStep);
    addTooltip(container, group, item, tooltip);
  }

  container.replaceChildren(svg, tooltip);
}
