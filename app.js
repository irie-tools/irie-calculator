const form = document.querySelector("#calculatorForm");
const teslaPresetButtons = Array.from(document.querySelectorAll("[data-tesla-preset]"));
const teslaFinderNote = document.querySelector("#teslaFinderNote");
const siteHeader = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primaryNav");
const navLinks = Array.from(document.querySelectorAll(".primary-nav a, .brand, .header-cta"));
const pageViews = Array.from(document.querySelectorAll(".page-view"));
const calculatorSeries = document.querySelector(".calculator-series-grid");
const shareButtons = Array.from(document.querySelectorAll(".share-trigger"));
const shareStatus = document.querySelector("#shareStatus");
const zipCode = document.querySelector("#zipCode");
const applyZipDefaults = document.querySelector("#applyZipDefaults");
const inputTabs = Array.from(document.querySelectorAll(".input-tab"));
const inputSections = Array.from(document.querySelectorAll(".input-section"));

const fuelIds = ["fuelMiles", "fuelMpg", "fuelPrice"];
const everydayIds = [
  "homePrice",
  "homeDownPct",
  "homeRate",
  "homeTerm",
  "homeTaxPct",
  "homeInsHoa",
  "rentIncome",
  "rentDebt",
  "rentUtilities",
  "rentMonthly",
  "rentBuyYears",
  "rentIncrease",
  "debtOneBalance",
  "debtOneApr",
  "debtOneMin",
  "debtTwoBalance",
  "debtTwoApr",
  "debtExtra",
  "simpleLoanAmount",
  "simpleLoanRate",
  "simpleLoanTerm",
  "emergencyBills",
  "emergencyMonths",
  "emergencySaved",
  "commuteMiles",
  "commuteDays",
  "commuteMpg",
  "commuteGas",
  "commuteFees",
  "commuteBetterMpg",
  "roadTripMiles",
  "roadTripMpg",
  "roadTripGas",
  "roadTripFees",
  "roadTripNights",
  "roadTripHotel",
];
const ids = [
  "msrp",
  "price",
  "taxRate",
  "fees",
  "leaseTerm",
  "residualPct",
  "moneyFactor",
  "quotedLeasePayment",
  "leaseIncentives",
  "leaseDown",
  "acquisitionFee",
  "dispositionFee",
  "financeTerm",
  "apr",
  "financeIncentives",
  "financeDown",
  "resalePct",
  "annualMiles",
  "allowedMiles",
  "overageRate",
  "maintenance",
];

const fields = Object.fromEntries(ids.map((id) => [id, document.querySelector(`#${id}`)]));
const fuelFields = Object.fromEntries(fuelIds.map((id) => [id, document.querySelector(`#${id}`)]));
const everydayFields = Object.fromEntries(everydayIds.map((id) => [id, document.querySelector(`#${id}`)]));
const shareableFields = { ...fields, ...fuelFields, ...everydayFields };

const output = {
  recommendation: document.querySelector("#recommendation"),
  dealBadge: document.querySelector("#dealBadge"),
  leasePayment: document.querySelector("#leasePayment"),
  financePayment: document.querySelector("#financePayment"),
  leaseApr: document.querySelector("#leaseApr"),
  loanAmount: document.querySelector("#loanAmount"),
  leaseCash: document.querySelector("#leaseCash"),
  financeCash: document.querySelector("#financeCash"),
  leaseExtras: document.querySelector("#leaseExtras"),
  financeEquity: document.querySelector("#financeEquity"),
  leaseNet: document.querySelector("#leaseNet"),
  financeNet: document.querySelector("#financeNet"),
  insights: document.querySelector("#insights"),
  autoMeaning: document.querySelector("#autoMeaning"),
  leaseScore: document.querySelector("#leaseScore"),
  effectiveApr: document.querySelector("#effectiveApr"),
  breakEven: document.querySelector("#breakEven"),
  ruleStatus: document.querySelector("#ruleStatus"),
  zeroDown: document.querySelector("#zeroDown"),
  leaseBuyout: document.querySelector("#leaseBuyout"),
  fuelCost: document.querySelector("#fuelCost"),
  homeMonthly: document.querySelector("#homeMonthly"),
  homeLoan: document.querySelector("#homeLoan"),
  homeIncome: document.querySelector("#homeIncome"),
  homeCash: document.querySelector("#homeCash"),
  rentMax: document.querySelector("#rentMax"),
  rentSafe: document.querySelector("#rentSafe"),
  rentLeft: document.querySelector("#rentLeft"),
  rentMoveIn: document.querySelector("#rentMoveIn"),
  rentBuyWinner: document.querySelector("#rentBuyWinner"),
  rentTotal: document.querySelector("#rentTotal"),
  buyTotal: document.querySelector("#buyTotal"),
  rentBuyGap: document.querySelector("#rentBuyGap"),
  homeMeaning: document.querySelector("#homeMeaning"),
  debtMonths: document.querySelector("#debtMonths"),
  debtInterest: document.querySelector("#debtInterest"),
  debtTarget: document.querySelector("#debtTarget"),
  debtGap: document.querySelector("#debtGap"),
  financeMeaning: document.querySelector("#financeMeaning"),
  simpleLoanPayment: document.querySelector("#simpleLoanPayment"),
  simpleLoanTotal: document.querySelector("#simpleLoanTotal"),
  simpleLoanInterest: document.querySelector("#simpleLoanInterest"),
  simpleLoanDate: document.querySelector("#simpleLoanDate"),
  emergencyGoal: document.querySelector("#emergencyGoal"),
  emergencyGap: document.querySelector("#emergencyGap"),
  emergencyPace: document.querySelector("#emergencyPace"),
  emergencyStatus: document.querySelector("#emergencyStatus"),
  commuteMonthly: document.querySelector("#commuteMonthly"),
  commuteAnnual: document.querySelector("#commuteAnnual"),
  commutePerMile: document.querySelector("#commutePerMile"),
  commuteSavings: document.querySelector("#commuteSavings"),
  fuelMeaning: document.querySelector("#fuelMeaning"),
  roadTripTotal: document.querySelector("#roadTripTotal"),
  roadTripFuel: document.querySelector("#roadTripFuel"),
  roadTripStay: document.querySelector("#roadTripStay"),
  roadTripPerMile: document.querySelector("#roadTripPerMile"),
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const monthlyMoney = (value) => `${money.format(value)}/mo`;
const pct = (value, digits = 1) => `${value.toFixed(digits)}%`;
const setField = (id, nextValue) => {
  const field = shareableFields[id];
  if (field) field.value = nextValue;
};

const teslaPresets = {
  modelYRwd: {
    label: "Model Y RWD starter",
    note: "Loaded Model Y RWD: $459/mo, 36 months, 10k miles, and $4,155 due at delivery before taxes and local fees. Replace these with your Tesla checkout numbers.",
    fields: {
      msrp: 41630,
      price: 41630,
      taxRate: 6.5,
      fees: 696,
      leaseTerm: 36,
      residualPct: 60,
      moneyFactor: 0.0016,
      quotedLeasePayment: 459,
      leaseIncentives: 0,
      leaseDown: 3000,
      acquisitionFee: 695,
      dispositionFee: 395,
      financeTerm: 72,
      apr: 0,
      financeIncentives: 0,
      financeDown: 3000,
      resalePct: 55,
      annualMiles: 10000,
      allowedMiles: 10000,
      overageRate: 0.25,
      maintenance: 15,
    },
  },
  modelYZeroDown: {
    label: "Model Y lower cash starter",
    note: "Loaded Model Y RWD lower-cash structure: $547/mo for 36 months and 10k miles. Good for seeing whether keeping cash in your pocket is worth the higher payment.",
    fields: {
      msrp: 41630,
      price: 41630,
      taxRate: 6.5,
      fees: 696,
      leaseTerm: 36,
      residualPct: 60,
      moneyFactor: 0.0016,
      quotedLeasePayment: 547,
      leaseIncentives: 0,
      leaseDown: 0,
      acquisitionFee: 695,
      dispositionFee: 395,
      financeTerm: 72,
      apr: 0,
      financeIncentives: 0,
      financeDown: 0,
      resalePct: 55,
      annualMiles: 10000,
      allowedMiles: 10000,
      overageRate: 0.25,
      maintenance: 15,
    },
  },
  modelY12k: {
    label: "Model Y 12k-mile starter",
    note: "Loaded Model Y RWD 12k-mile structure: $481/mo, 36 months, and $4,177 due at delivery before taxes and local fees. Use this if your real driving is closer to 12k miles a year.",
    fields: {
      msrp: 41630,
      price: 41630,
      taxRate: 6.5,
      fees: 696,
      leaseTerm: 36,
      residualPct: 58,
      moneyFactor: 0.0016,
      quotedLeasePayment: 481,
      leaseIncentives: 0,
      leaseDown: 3000,
      acquisitionFee: 695,
      dispositionFee: 395,
      financeTerm: 72,
      apr: 0,
      financeIncentives: 0,
      financeDown: 3000,
      resalePct: 54,
      annualMiles: 12000,
      allowedMiles: 12000,
      overageRate: 0.25,
      maintenance: 15,
    },
  },
  cybertruckAwd: {
    label: "Cybertruck AWD starter",
    note: "Loaded Cybertruck Premium AWD: $949/mo, 36 months, 10k miles, and $6,644 due at signing before taxes and local fees. This is much more expensive per month than Model Y.",
    fields: {
      msrp: 82235,
      price: 82235,
      taxRate: 6.5,
      fees: 695,
      leaseTerm: 36,
      residualPct: 55,
      moneyFactor: 0.0022,
      quotedLeasePayment: 949,
      leaseIncentives: 0,
      leaseDown: 5000,
      acquisitionFee: 695,
      dispositionFee: 395,
      financeTerm: 72,
      apr: 5.21,
      financeIncentives: 0,
      financeDown: 5000,
      resalePct: 50,
      annualMiles: 10000,
      allowedMiles: 10000,
      overageRate: 0.25,
      maintenance: 35,
    },
  },
};

const regionalDefaults = {
  0: { taxRate: 6.6, homeRate: 0.24, homeTaxPct: 2.75, homeInsHoa: 8.5, rentMonthly: 260, commuteGas: 0.24 },
  1: { taxRate: 6.3, homeRate: 0.23, homeTaxPct: 2.75, homeInsHoa: 8.5, rentMonthly: 250, commuteGas: 0.23 },
  2: { taxRate: 5.8, homeRate: 0.16, homeTaxPct: 2.55, homeInsHoa: 9.5, rentMonthly: 210, commuteGas: 0.16 },
  3: { taxRate: 6.5, homeRate: 0.15, homeTaxPct: 2.50, homeInsHoa: 10.5, rentMonthly: 220, commuteGas: 0.15 },
  4: { taxRate: 6.0, homeRate: 0.17, homeTaxPct: 2.65, homeInsHoa: 8.5, rentMonthly: 180, commuteGas: 0.17 },
  5: { taxRate: 6.8, homeRate: 0.15, homeTaxPct: 2.60, homeInsHoa: 8.0, rentMonthly: 175, commuteGas: 0.15 },
  6: { taxRate: 7.4, homeRate: 0.18, homeTaxPct: 2.70, homeInsHoa: 8.5, rentMonthly: 190, commuteGas: 0.18 },
  7: { taxRate: 7.1, homeRate: 0.15, homeTaxPct: 2.55, homeInsHoa: 10.5, rentMonthly: 215, commuteGas: 0.15 },
  8: { taxRate: 7.2, homeRate: 0.14, homeTaxPct: 2.60, homeInsHoa: 9.5, rentMonthly: 190, commuteGas: 0.14 },
  9: { taxRate: 8.4, homeRate: 0.32, homeTaxPct: 2.85, homeInsHoa: 7.5, rentMonthly: 300, commuteGas: 0.32 },
};

function syncCompactHeader() {
  const viewportWidth = window.visualViewport?.width || window.innerWidth;
  siteHeader.classList.toggle("compact-header", viewportWidth <= 960);
  if (viewportWidth > 960) {
    setMenuOpen(false);
  }
}

function currentPage() {
  const page = window.location.hash.replace("#", "");
  return ["auto", "home", "finance", "fuel"].includes(page) ? page : "auto";
}

function showPage(page) {
  calculatorSeries.hidden = page === "auto";
  pageViews.forEach((view) => {
    view.hidden = view.dataset.page !== page;
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${page}`;
    link.classList.toggle("active-page", isActive);
    if (link.classList.contains("primary-nav") || link.closest(".primary-nav")) {
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    }
    if (link.classList.contains("header-cta")) {
      link.textContent = page === "auto" ? "Auto" : "Back to Auto";
    }
  });

  window.scrollTo({ top: 0, behavior: "auto" });
}

function showInputPanel(panelId) {
  inputTabs.forEach((tab) => {
    const isActive = tab.dataset.panel === panelId;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });
  inputSections.forEach((section) => {
    const isActive = section.dataset.panel === panelId;
    section.classList.toggle("active", isActive);
    section.hidden = !isActive;
  });
}

function hydrateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  params.forEach((nextValue, id) => {
    if (id === "zip") {
      zipCode.value = nextValue;
      return;
    }
    setField(id, nextValue);
  });
}

function buildShareUrl() {
  const params = new URLSearchParams();
  Object.entries(shareableFields).forEach(([id, field]) => {
    if (field?.value !== undefined && field.value !== "") {
      params.set(id, field.value);
    }
  });
  if (zipCode.value.trim()) params.set("zip", zipCode.value.trim());
  const url = new URL(window.location.href);
  url.search = params.toString();
  url.hash = currentPage();
  return url.toString();
}

async function shareCurrentSetup() {
  const url = buildShareUrl();
  window.history.replaceState(null, "", url);
  try {
    await navigator.clipboard.writeText(url);
    shareStatus.textContent = "Share link copied with this calculator and inputs saved.";
  } catch {
    shareStatus.textContent = url;
  }
}

function applyRegionalDefaults() {
  const zip = zipCode.value.trim();
  const region = regionalDefaults[zip[0]];
  if (!region) {
    shareStatus.textContent = "Enter a 5-digit U.S. ZIP to apply starter defaults.";
    return;
  }

  Object.entries(region).forEach(([id, nextValue]) => setField(id, nextValue));
  setField("fuelPrice", region.commuteGas);
  setField("roadTripGas", region.commuteGas);
  shareStatus.textContent = `Applied starter defaults for ZIP ${zip}. These are estimates, not live local quotes.`;
  calculate();
  calculateFuelCost();
  calculateEveryday();
}

function value(id) {
  return Number.parseFloat(fields[id].value) || 0;
}

function fuelValue(id) {
  return Number.parseFloat(fuelFields[id].value) || 0;
}

function everydayValue(id) {
  return Number.parseFloat(everydayFields[id].value) || 0;
}

function loanPayment(principal, annualRate, months) {
  if (months <= 0) return 0;
  const monthlyRate = annualRate / 100 / 12;
  if (monthlyRate === 0) return principal / months;
  return (principal * monthlyRate) / (1 - (1 + monthlyRate) ** -months);
}

function remainingBalance(principal, annualRate, payment, monthsPaid) {
  const monthlyRate = annualRate / 100 / 12;
  if (monthsPaid <= 0) return principal;
  if (monthlyRate === 0) return Math.max(0, principal - payment * monthsPaid);
  const grownPrincipal = principal * (1 + monthlyRate) ** monthsPaid;
  const paidDown = payment * (((1 + monthlyRate) ** monthsPaid - 1) / monthlyRate);
  return Math.max(0, grownPrincipal - paidDown);
}

function classifyLeaseScore(score) {
  if (score <= 1) return ["Amazing", "good"];
  if (score <= 1.25) return ["Great", "good"];
  if (score <= 1.5) return ["Good", "warning"];
  if (score <= 1.85) return ["Fair", "warning"];
  return ["Pricey", "bad"];
}

function updateBadge(text, tone) {
  output.dealBadge.textContent = text;
  output.dealBadge.className = `badge ${tone === "good" ? "" : tone}`.trim();
}

function addInsight(text) {
  const item = document.createElement("li");
  item.textContent = text;
  output.insights.appendChild(item);
}

function calculate() {
  const msrp = value("msrp");
  const price = value("price");
  const taxRate = value("taxRate") / 100;
  const fees = value("fees");
  const leaseTerm = Math.max(1, value("leaseTerm"));
  const residualValue = msrp * (value("residualPct") / 100);
  const moneyFactor = value("moneyFactor");
  const quotedLeasePayment = value("quotedLeasePayment");
  const leaseIncentives = value("leaseIncentives");
  const leaseDown = value("leaseDown");
  const acquisitionFee = value("acquisitionFee");
  const dispositionFee = value("dispositionFee");
  const financeTerm = Math.max(1, value("financeTerm"));
  const apr = value("apr");
  const financeIncentives = value("financeIncentives");
  const financeDown = value("financeDown");
  const resaleValue = msrp * (value("resalePct") / 100);
  const annualMiles = value("annualMiles");
  const allowedMiles = value("allowedMiles");
  const overageRate = value("overageRate");
  const maintenance = value("maintenance");

  const leaseCapCost = Math.max(0, price + acquisitionFee - leaseIncentives - leaseDown);
  const depreciationCharge = (leaseCapCost - residualValue) / leaseTerm;
  const rentCharge = (leaseCapCost + residualValue) * moneyFactor;
  const baseLeasePayment = Math.max(0, depreciationCharge + rentCharge);
  const leasePaymentBeforeTax = quotedLeasePayment > 0 ? quotedLeasePayment : baseLeasePayment;
  const leasePayment = leasePaymentBeforeTax * (1 + taxRate);
  const leaseAprEquivalent = moneyFactor * 2400;

  const milesOver = Math.max(0, (annualMiles - allowedMiles) * (leaseTerm / 12));
  const mileageCharge = milesOver * overageRate;
  const leaseExtras = mileageCharge + dispositionFee;
  const leaseCashOut = leaseDown + fees + leasePayment * leaseTerm;
  const leaseNet = leaseCashOut + leaseExtras;
  const zeroDownEquivalent = leasePayment + (leaseDown + fees) / leaseTerm;

  const financeTax = price * taxRate;
  const financedAmount = Math.max(0, price + financeTax + fees - financeIncentives - financeDown);
  const financePayment = loanPayment(financedAmount, apr, financeTerm);
  const compareMonths = Math.min(leaseTerm, financeTerm);
  const balance = remainingBalance(financedAmount, apr, financePayment, compareMonths);
  const equity = resaleValue - balance;
  const financeCashOut = financeDown + financePayment * compareMonths + maintenance * compareMonths;
  const financeNet = financeCashOut - equity;

  const leaseScore = msrp > 0 ? (leasePaymentBeforeTax / msrp) * 100 : 0;
  const [scoreLabel, scoreTone] = classifyLeaseScore(leaseScore);
  const delta = Math.abs(leaseNet - financeNet);
  const leaseWins = leaseNet < financeNet;
  const monthlyBreakEven = (financeNet - leaseExtras - leaseDown - fees) / leaseTerm;

  output.leasePayment.textContent = monthlyMoney(leasePayment);
  output.financePayment.textContent = monthlyMoney(financePayment);
  output.leaseApr.textContent = `Advanced lease rate: ${pct(leaseAprEquivalent, 2)}`;
  output.loanAmount.textContent = `${money.format(financedAmount)} financed`;
  output.leaseCash.textContent = money.format(leaseCashOut);
  output.financeCash.textContent = money.format(financeCashOut);
  output.leaseExtras.textContent = money.format(leaseExtras);
  output.financeEquity.textContent = money.format(equity);
  output.leaseNet.textContent = money.format(leaseNet);
  output.financeNet.textContent = money.format(financeNet);
  output.leaseScore.textContent = pct(leaseScore, 2);
  output.effectiveApr.textContent = pct(leaseAprEquivalent, 2);
  output.breakEven.textContent = monthlyMoney(Math.max(0, monthlyBreakEven));
  output.zeroDown.textContent = monthlyMoney(zeroDownEquivalent);
  output.ruleStatus.textContent = leaseScore <= 1.25 ? "Passes" : "Fails";
  output.leaseBuyout.textContent = money.format(residualValue);

  output.recommendation.textContent = leaseWins ? "Lease is ahead" : "Finance is ahead";
  output.autoMeaning.textContent = leaseWins
    ? `Leasing is ahead by ${money.format(delta)} over the same ${leaseTerm}-month window.`
    : `Buying is ahead by ${money.format(delta)} after estimated resale value.`;
  updateBadge(scoreLabel, scoreTone);

  output.insights.replaceChildren();

  if (leaseWins) {
    addInsight(`Leasing looks cheaper by ${money.format(delta)} over ${leaseTerm} months with these numbers.`);
  } else {
    addInsight(`Financing looks cheaper by ${money.format(delta)} over ${leaseTerm} months after estimated resale value.`);
  }

  if (quotedLeasePayment > 0) {
    addInsight(`Using the monthly payment you entered: ${monthlyMoney(quotedLeasePayment)} before tax.`);
  }

  if (leaseScore <= 1.25) {
    addInsight(`The lease score is ${pct(leaseScore, 2)} of MSRP, which passes the 1.25% rule from the video.`);
  } else {
    addInsight(`The lease score is ${pct(leaseScore, 2)} of MSRP, above the 1.25% rule threshold.`);
  }

  addInsight(`If you rolled the money due at signing into the lease, it would feel close to ${monthlyMoney(zeroDownEquivalent)}.`);

  if (leaseAprEquivalent > apr + 1) {
    addInsight(`The lease's hidden rate is about ${pct(leaseAprEquivalent, 2)}, which is higher than the loan rate.`);
  } else if (leaseAprEquivalent + 1 < apr) {
    addInsight("The lease rate looks better than the loan rate before equity and fees.");
  } else {
    addInsight("The lease rate and loan rate are close, so price, fees, miles, and resale value decide this.");
  }

  if (milesOver > 0) {
    addInsight(`Your miles could add about ${money.format(mileageCharge)} in lease penalties.`);
  } else {
    addInsight("Your miles fit inside the lease allowance.");
  }

  if (equity > 0) {
    addInsight(`Buying could leave about ${money.format(equity)} in car value after ${compareMonths} months.`);
  } else {
    addInsight(`Buying could leave about ${money.format(Math.abs(equity))} more owed than the car is worth after ${compareMonths} months.`);
  }
}

function calculateFuelCost() {
  const miles = fuelValue("fuelMiles");
  const mpg = fuelValue("fuelMpg");
  const price = fuelValue("fuelPrice");
  const monthlyFuelCost = mpg > 0 ? (miles / mpg) * price : 0;

  output.fuelCost.textContent = monthlyMoney(monthlyFuelCost);
}

function simulateDebtPayoff(sourceDebts, strategy, extraPayment) {
  const debts = sourceDebts
    .filter((debt) => debt.balance > 0)
    .map((debt) => ({ ...debt }));
  if (debts.length === 0) return { months: 0, interest: 0, firstTarget: "Paid" };

  let months = 0;
  let interest = 0;
  const basePayment = debts.reduce((sum, debt) => sum + debt.minimum, 0) + extraPayment;
  const firstTargetDebt = [...debts].sort((a, b) => {
    if (strategy === "snowball") return a.balance - b.balance;
    return b.apr - a.apr;
  })[0];
  const firstTarget = firstTargetDebt.name;

  while (debts.some((debt) => debt.balance > 0) && months < 600) {
    months += 1;
    let available = basePayment;

    debts.forEach((debt) => {
      if (debt.balance <= 0) return;
      const monthlyInterest = debt.balance * (debt.apr / 100 / 12);
      debt.balance += monthlyInterest;
      interest += monthlyInterest;
    });

    debts.forEach((debt) => {
      if (debt.balance <= 0) return;
      const payment = Math.min(debt.minimum, debt.balance, available);
      debt.balance -= payment;
      available -= payment;
    });

    while (available > 0.01 && debts.some((debt) => debt.balance > 0)) {
      const target = debts
        .filter((debt) => debt.balance > 0)
        .sort((a, b) => {
          if (strategy === "snowball") return a.balance - b.balance;
          return b.apr - a.apr;
        })[0];
      const payment = Math.min(target.balance, available);
      target.balance -= payment;
      available -= payment;
    }

    if (debts.every((debt) => debt.balance <= 0.01)) break;
  }

  return { months, interest, firstTarget };
}

function calculateEveryday() {
  const monthlyBill = everydayValue("homePrice");
  const solarOffset = everydayValue("homeDownPct") / 100;
  const electricRate = Math.max(0.01, everydayValue("homeRate"));
  const solarYears = Math.max(1, everydayValue("homeTerm"));
  const installedCostPerWatt = everydayValue("homeTaxPct");
  const systemKw = everydayValue("homeInsHoa");
  const systemCost = systemKw * 1000 * installedCostPerWatt;
  const creditEstimate = 0;
  const netSolarCost = Math.max(0, systemCost - creditEstimate);
  const monthlySolarValue = monthlyBill * solarOffset;
  const annualSolarValue = monthlySolarValue * 12;
  const simplePayback = annualSolarValue > 0 ? netSolarCost / annualSolarValue : 0;
  const impliedMonthlyKwh = monthlyBill / electricRate;

  output.homeMonthly.textContent = monthlyMoney(monthlySolarValue);
  output.homeLoan.textContent = money.format(systemCost);
  output.homeIncome.textContent = `${simplePayback.toFixed(1)} yr`;
  output.homeCash.textContent = money.format(creditEstimate);

  const solarLoanAmount = everydayValue("rentIncome");
  const solarLoanYears = Math.max(1, everydayValue("rentUtilities"));
  const solarLoanPayment = loanPayment(solarLoanAmount, everydayValue("rentDebt"), solarLoanYears * 12);
  const solarLoanTotal = solarLoanPayment * solarLoanYears * 12;
  const billGap = monthlySolarValue - solarLoanPayment;
  output.rentMax.textContent = monthlyMoney(solarLoanPayment);
  output.rentSafe.textContent = monthlyMoney(solarLoanPayment);
  output.rentLeft.textContent = monthlyMoney(billGap);
  output.rentMoveIn.textContent = money.format(Math.max(0, solarLoanTotal - solarLoanAmount));

  const rentYears = everydayValue("rentBuyYears");
  const rentIncrease = everydayValue("rentIncrease") / 100;
  let utilityTotal = 0;
  let currentBill = everydayValue("rentMonthly");
  for (let year = 0; year < rentYears; year += 1) {
    utilityTotal += currentBill * 12;
    currentBill *= 1 + rentIncrease;
  }
  const solarOffsetValue = utilityTotal * solarOffset;
  output.rentBuyWinner.textContent = solarOffsetValue > netSolarCost ? "Solar wins" : "Quote check";
  output.rentTotal.textContent = money.format(utilityTotal);
  output.buyTotal.textContent = money.format(solarOffsetValue);
  output.rentBuyGap.textContent = money.format(Math.max(0, solarOffsetValue - netSolarCost));
  output.homeMeaning.textContent = `Your bill implies about ${Math.round(impliedMonthlyKwh).toLocaleString()} kWh/month. A ${systemKw.toFixed(1)} kW system offsetting ${pct(solarOffset * 100, 0)} is worth about ${output.homeMonthly.textContent}. No tax credit is assumed.`;

  const essentialLoadWatts = everydayValue("debtOneBalance") + everydayValue("debtOneApr") + everydayValue("debtOneMin");
  const usableBatteryKwh = everydayValue("debtTwoBalance") * (everydayValue("debtTwoApr") / 100);
  const backupHours = essentialLoadWatts > 0 ? (usableBatteryKwh * 1000) / essentialLoadWatts : 0;
  const wantedHours = everydayValue("debtExtra");
  const neededKwh = essentialLoadWatts * wantedHours / 1000;
  const extraKwhNeeded = Math.max(0, neededKwh - usableBatteryKwh);
  output.debtMonths.textContent = `${backupHours.toFixed(1)} hr`;
  output.debtInterest.textContent = `${usableBatteryKwh.toFixed(1)} kWh`;
  output.debtTarget.textContent = `${Math.round(essentialLoadWatts)} W`;
  output.debtGap.textContent = `${extraKwhNeeded.toFixed(1)} kWh`;
  output.financeMeaning.textContent = extraKwhNeeded > 0
    ? `This setup needs about ${extraKwhNeeded.toFixed(1)} more usable kWh to cover ${wantedHours} hours.`
    : `This setup covers the ${wantedHours}-hour target for those basic loads.`;

  const simpleLoanAmount = everydayValue("simpleLoanAmount");
  const simpleLoanTerm = Math.max(1, everydayValue("simpleLoanTerm"));
  const simpleLoanPayment = loanPayment(simpleLoanAmount, everydayValue("simpleLoanRate"), simpleLoanTerm);
  const simpleLoanTotal = simpleLoanPayment * simpleLoanTerm;
  const payoffDate = new Date();
  payoffDate.setMonth(payoffDate.getMonth() + simpleLoanTerm);
  output.simpleLoanPayment.textContent = monthlyMoney(simpleLoanPayment);
  output.simpleLoanTotal.textContent = money.format(simpleLoanTotal);
  output.simpleLoanInterest.textContent = money.format(Math.max(0, simpleLoanTotal - simpleLoanAmount));
  output.simpleLoanDate.textContent = payoffDate.toLocaleDateString("en-US", { month: "short", year: "numeric" });

  const outageLoadWatts = everydayValue("emergencyBills");
  const outageHours = everydayValue("emergencyMonths");
  const plannedBatteryKwh = everydayValue("emergencySaved");
  const outageKwhNeeded = outageLoadWatts * outageHours / 1000;
  const outageHoursCovered = outageLoadWatts > 0 ? (plannedBatteryKwh * 1000) / outageLoadWatts : 0;
  output.emergencyGoal.textContent = `${outageKwhNeeded.toFixed(1)} kWh`;
  output.emergencyGap.textContent = `${Math.max(0, outageKwhNeeded - plannedBatteryKwh).toFixed(1)} kWh`;
  output.emergencyPace.textContent = `${outageHoursCovered.toFixed(1)} hr`;
  output.emergencyStatus.textContent = plannedBatteryKwh >= outageKwhNeeded ? "Covered" : "Short";

  const monthlyMiles = everydayValue("commuteMiles");
  const gasMpg = Math.max(1, everydayValue("commuteDays"));
  const gasPrice = everydayValue("commuteMpg");
  const homeElectricRate = everydayValue("commuteGas");
  const evMilesPerKwh = Math.max(1, everydayValue("commuteFees"));
  const homeChargeShare = everydayValue("commuteBetterMpg") / 100;
  const gasMonthly = (monthlyMiles / gasMpg) * gasPrice;
  const evKwh = monthlyMiles / evMilesPerKwh;
  const publicChargeRate = homeElectricRate * 2.35;
  const evMonthly = evKwh * ((homeElectricRate * homeChargeShare) + (publicChargeRate * (1 - homeChargeShare)));
  output.commuteMonthly.textContent = monthlyMoney(evMonthly);
  output.commuteAnnual.textContent = monthlyMoney(gasMonthly);
  output.commutePerMile.textContent = monthlyMiles > 0 ? `$${(evMonthly / monthlyMiles).toFixed(2)}` : "$0.00";
  output.commuteSavings.textContent = monthlyMoney(Math.max(0, gasMonthly - evMonthly));
  output.fuelMeaning.textContent = `Driving electric is modeled at ${output.commuteMonthly.textContent} versus ${output.commuteAnnual.textContent} for gas.`;

  const tripMiles = everydayValue("roadTripMiles");
  const tripEvKwh = tripMiles / Math.max(1, everydayValue("roadTripMpg"));
  const tripEvCost = tripEvKwh * everydayValue("roadTripGas");
  const stopMinutes = everydayValue("roadTripFees") * everydayValue("roadTripNights");
  const tripGasCost = (tripMiles / Math.max(1, everydayValue("roadTripHotel"))) * gasPrice;
  output.roadTripTotal.textContent = money.format(tripEvCost);
  output.roadTripFuel.textContent = money.format(tripEvCost);
  output.roadTripStay.textContent = `${Math.round(stopMinutes)} min`;
  output.roadTripPerMile.textContent = money.format(tripGasCost);
}

function loadTeslaPreset(key = "modelYRwd") {
  const preset = teslaPresets[key] || teslaPresets.modelYRwd;

  Object.entries(preset.fields).forEach(([id, nextValue]) => setField(id, nextValue));

  calculate();
  window.location.hash = "auto";
  showPage("auto");
  if (teslaFinderNote) teslaFinderNote.textContent = preset.note;
}

function setMenuOpen(isOpen) {
  siteHeader.classList.toggle("menu-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
}

form.addEventListener("input", calculate);
form.addEventListener("change", calculate);
Object.values(fuelFields).forEach((field) => {
  field.addEventListener("input", calculateFuelCost);
});
Object.values(everydayFields).forEach((field) => {
  field.addEventListener("input", calculateEveryday);
  field.addEventListener("change", calculateEveryday);
});
shareButtons.forEach((button) => {
  button.addEventListener("click", shareCurrentSetup);
});
applyZipDefaults.addEventListener("click", applyRegionalDefaults);
teslaPresetButtons.forEach((button) => {
  button.addEventListener("click", () => loadTeslaPreset(button.dataset.teslaPreset));
});
inputTabs.forEach((tab) => {
  tab.addEventListener("click", () => showInputPanel(tab.dataset.panel));
});
navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});
primaryNav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    setMenuOpen(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
  }
});
window.addEventListener("resize", syncCompactHeader);
window.addEventListener("hashchange", () => showPage(currentPage()));
syncCompactHeader();
hydrateFromUrl();
showPage(currentPage());
showInputPanel("deal");
calculate();
calculateFuelCost();
calculateEveryday();
