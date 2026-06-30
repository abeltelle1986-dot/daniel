// Tasas de hipoteca — página /rates

export interface Rate {
  loanType: string;
  note: string;
  rate: string;
}

export const ratesLastUpdated = 'December 23, 2025';

export const rates: Rate[] = [
  {
    loanType: '30-Year Fixed',
    note: 'Most popular choice',
    rate: '6.24%',
  },
  {
    loanType: '15-Year Fixed',
    note: 'Lowest rates available',
    rate: '5.74%',
  },
  {
    loanType: '30-Year Jumbo',
    note: 'High-value properties',
    rate: '6.40%',
  },
  {
    loanType: '7/6 SOFR ARM',
    note: 'Adjustable rate mortgage',
    rate: '5.80%',
  },
  {
    loanType: 'FHA 30-Year',
    note: 'Low down payment option',
    rate: '5.87%',
  },
  {
    loanType: 'VA 30-Year',
    note: 'For military members',
    rate: '5.89%',
  },
];

export const rateFactors: { title: string; description: string; icon: string }[] = [
  {
    title: 'Credit Score',
    description:
      'Higher credit scores typically qualify for lower interest rates. Scores above 740 receive the best rates.',
    icon: 'score',
  },
  {
    title: 'Down Payment',
    description:
      'Larger down payments (20% or more) often result in lower rates and no PMI requirement.',
    icon: 'wallet',
  },
  {
    title: 'Loan Type & Term',
    description:
      'Shorter loan terms and conventional loans typically have lower rates than longer terms or government-backed loans.',
    icon: 'doc',
  },
  {
    title: 'Property Location',
    description:
      'Rates can vary by state and county. Florida properties may have different rate considerations.',
    icon: 'pin',
  },
  {
    title: 'Loan Amount',
    description:
      'Jumbo loans (over $766,550) typically have slightly higher rates due to increased lender risk.',
    icon: 'coins',
  },
  {
    title: 'Debt-to-Income Ratio',
    description:
      'Lower DTI ratios demonstrate stronger financial health and may qualify for better rates.',
    icon: 'scale',
  },
];
