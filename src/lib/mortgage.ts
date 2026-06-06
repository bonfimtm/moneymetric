export interface MortgageInput {
  loanAmount: number;
  annualInterestRate: number;
  years: number;
}

export interface AmortizationRow {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export interface MortgageResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  schedule: AmortizationRow[];
}

/**
 * French amortization (constant annuity): fixed monthly payment with
 * decreasing interest and increasing principal portions over time.
 *
 * M = P × [r(1+r)^n] / [(1+r)^n − 1]
 */
export function calculateFrenchAmortization({
  loanAmount,
  annualInterestRate,
  years,
}: MortgageInput): MortgageResult {
  const months = years * 12;
  const monthlyRate = annualInterestRate / 100 / 12;

  if (loanAmount <= 0 || years <= 0) {
    return {
      monthlyPayment: 0,
      totalPayment: 0,
      totalInterest: 0,
      schedule: [],
    };
  }

  let monthlyPayment: number;

  if (monthlyRate === 0) {
    monthlyPayment = loanAmount / months;
  } else {
    const factor = Math.pow(1 + monthlyRate, months);
    monthlyPayment = (loanAmount * monthlyRate * factor) / (factor - 1);
  }

  const schedule: AmortizationRow[] = [];
  let balance = loanAmount;
  let totalInterest = 0;

  for (let month = 1; month <= months; month++) {
    const interest = balance * monthlyRate;
    const principal = monthlyPayment - interest;
    balance = Math.max(0, balance - principal);
    totalInterest += interest;

    schedule.push({
      month,
      payment: monthlyPayment,
      principal,
      interest,
      balance,
    });
  }

  return {
    monthlyPayment,
    totalPayment: monthlyPayment * months,
    totalInterest,
    schedule,
  };
}
