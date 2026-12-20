// Formulas for the sales funnel: prospects -> leads -> customers.

function calculateFunnel(revenue, orderValue, leadRate, prospectRate) {
  const isValid =
    revenue > 0 && orderValue > 0 && leadRate > 0 && prospectRate > 0;

  if (!isValid) {
    return { customers: 0, leads: 0, prospects: 0 };
  }

  const customers = revenue / orderValue;
  const leads = (customers * 100) / leadRate;
  const prospects = (leads * 100) / prospectRate;

  return { customers, leads, prospects };
}

// Each group as a percentage of all prospects.
function calculatePercentages(funnel, leadRate, prospectRate) {
  if (funnel.prospects === 0) {
    return { customers: 0, leads: 0, prospects: 0 };
  }

  return {
    customers: (leadRate * prospectRate) / 100,
    leads: prospectRate,
    prospects: 100,
  };
}
