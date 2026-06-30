// Utilidades de cálculo hipotecario — compartidas por todas las calculadoras

export interface PaymentInput {
  homePrice: number;
  downPayment: number;
  annualRate: number; // porcentaje, ej 6.5
  termYears: number;
  annualTax: number;
  annualInsurance: number;
  monthlyHoa: number;
}

export interface PaymentResult {
  loanAmount: number;
  monthlyPI: number; // principal & interest
  monthlyTax: number;
  monthlyInsurance: number;
  totalMonthly: number;
  totalInterest: number;
}

export function calcPayment(input: PaymentInput): PaymentResult {
  const loanAmount = Math.max(0, input.homePrice - input.downPayment);
  const r = input.annualRate / 100 / 12;
  const n = input.termYears * 12;
  let monthlyPI = 0;
  if (loanAmount > 0 && r > 0) {
    const factor = Math.pow(1 + r, n);
    monthlyPI = (loanAmount * r * factor) / (factor - 1);
  } else if (loanAmount > 0 && r === 0) {
    monthlyPI = loanAmount / n;
  }
  const monthlyTax = input.annualTax / 12;
  const monthlyInsurance = input.annualInsurance / 12;
  const totalMonthly = monthlyPI + monthlyTax + monthlyInsurance + input.monthlyHoa;
  const totalInterest = monthlyPI * n - loanAmount;
  return {
    loanAmount,
    monthlyPI,
    monthlyTax,
    monthlyInsurance,
    totalMonthly,
    totalInterest,
  };
}

export interface AffordabilityInput {
  annualIncome: number;
  monthlyDebts: number;
  downPayment: number;
  annualRate: number;
  termYears: number;
}

export interface AffordabilityResult {
  homePrice: number;
  loanAmount: number;
  maxMonthlyPayment: number;
  monthlyPayment: number;
  frontEndDti: number;
  backEndDti: number;
}

export function calcAffordability(input: AffordabilityInput): AffordabilityResult {
  const monthlyIncome = input.annualIncome / 12;
  const maxHousing = monthlyIncome * 0.28; // front-end
  const maxTotalDebt = monthlyIncome * 0.36; // back-end
  const maxMortgagePayment = Math.max(0, Math.min(maxHousing, maxTotalDebt - input.monthlyDebts));

  const r = input.annualRate / 100 / 12;
  const n = input.termYears * 12;
  let loanAmount = 0;
  if (r > 0 && maxMortgagePayment > 0) {
    const factor = Math.pow(1 + r, n);
    loanAmount = (maxMortgagePayment * (factor - 1)) / (r * factor);
  } else if (maxMortgagePayment > 0) {
    loanAmount = maxMortgagePayment * n;
  }
  const homePrice = loanAmount + input.downPayment;
  const frontEndDti = monthlyIncome > 0 ? (maxMortgagePayment / monthlyIncome) * 100 : 0;
  const backEndDti =
    monthlyIncome > 0 ? ((maxMortgagePayment + input.monthlyDebts) / monthlyIncome) * 100 : 0;

  return {
    homePrice,
    loanAmount,
    maxMonthlyPayment: maxHousing,
    monthlyPayment: maxMortgagePayment,
    frontEndDti,
    backEndDti,
  };
}

export interface RefinanceInput {
  currentBalance: number;
  currentRate: number;
  currentTermYears: number; // término restante
  newRate: number;
  newTermYears: number;
  closingCosts: number;
}

export interface RefinanceResult {
  currentPayment: number;
  newPayment: number;
  monthlySavings: number;
  totalSavings: number;
  breakEvenMonths: number;
}

export function calcRefinance(input: RefinanceInput): RefinanceResult {
  const cr = input.currentRate / 100 / 12;
  const cn = input.currentTermYears * 12;
  const nr = input.newRate / 100 / 12;
  const nn = input.newTermYears * 12;

  const calcPmt = (balance: number, rate: number, months: number) => {
    if (balance <= 0) return 0;
    if (rate === 0) return balance / months;
    const factor = Math.pow(1 + rate, months);
    return (balance * rate * factor) / (factor - 1);
  };

  const currentPayment = calcPmt(input.currentBalance, cr, cn);
  // Nuevo préstamo = balance actual + closing costs
  const newBalance = input.currentBalance + input.closingCosts;
  const newPayment = calcPmt(newBalance, nr, nn);

  const monthlySavings = currentPayment - newPayment;
  // Ahorro total a lo largo del término nuevo, menos el costo de cierre extra ya financiado
  const totalSavings = monthlySavings * nn - input.closingCosts;
  const breakEvenMonths = monthlySavings > 0 ? input.closingCosts / monthlySavings : 0;

  return {
    currentPayment,
    newPayment,
    monthlySavings,
    totalSavings,
    breakEvenMonths,
  };
}

export interface AmortizationInput {
  loanAmount: number;
  annualRate: number;
  termYears: number;
  startDate: string; // ISO yyyy-mm
}

export interface AmortizationRow {
  month: number;
  date: string;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export interface AmortizationResult {
  monthlyPayment: number;
  totalPrincipal: number;
  totalInterest: number;
  totalCost: number;
  firstPrincipal: number;
  firstInterest: number;
  schedule: AmortizationRow[];
}

export function calcAmortization(input: AmortizationInput): AmortizationResult {
  const r = input.annualRate / 100 / 12;
  const n = input.termYears * 12;
  let monthlyPayment = 0;
  if (input.loanAmount > 0 && r > 0) {
    const factor = Math.pow(1 + r, n);
    monthlyPayment = (input.loanAmount * r * factor) / (factor - 1);
  } else if (input.loanAmount > 0) {
    monthlyPayment = input.loanAmount / n;
  }

  const schedule: AmortizationRow[] = [];
  let balance = input.loanAmount;
  let totalInterest = 0;
  const [startYear, startMonth] = input.startDate
    ? input.startDate.split('-').map(Number)
    : [new Date().getFullYear(), new Date().getMonth() + 1];

  for (let i = 1; i <= n; i++) {
    const interest = balance * r;
    let principal = monthlyPayment - interest;
    if (principal > balance) principal = balance;
    balance = Math.max(0, balance - principal);
    totalInterest += interest;

    const totalMonths = (startMonth - 1) + (i - 1);
    const dYear = startYear + Math.floor(totalMonths / 12);
    const dMonth = (totalMonths % 12) + 1;
    const dateStr = new Date(dYear, dMonth - 1, 1).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });

    schedule.push({
      month: i,
      date: dateStr,
      payment: monthlyPayment,
      principal,
      interest,
      balance,
    });
  }

  return {
    monthlyPayment,
    totalPrincipal: input.loanAmount,
    totalInterest,
    totalCost: input.loanAmount + totalInterest,
    firstPrincipal: schedule[0]?.principal ?? 0,
    firstInterest: schedule[0]?.interest ?? 0,
    schedule,
  };
}

// Formateadores
export const fmtMoney = (n: number, decimals = 0) =>
  isNaN(n) || !isFinite(n)
    ? '$0'
    : n.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });

export const fmtMoney2 = (n: number) => fmtMoney(n, 2);

export const fmtPct = (n: number) =>
  `${(isNaN(n) ? 0 : n).toFixed(n % 1 === 0 ? 0 : 1)}%`;

// Parsea texto de moneda a número
export const parseNum = (v: string): number => {
  if (!v) return 0;
  const cleaned = v.replace(/[^0-9.]/g, '');
  return cleaned ? parseFloat(cleaned) : 0;
};
