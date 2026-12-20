function assertInRange(name, value, min, max = Infinity) {
  if (!Number.isFinite(value) || value < min || value > max) {
    throw new RangeError(`${name} must be between ${min} and ${max}.`);
  }
}

export function monthlyRepayment(principal, annualRatePercent, termMonths) {
  assertInRange("Principal", principal, 0);
  assertInRange("Annual interest rate", annualRatePercent, 0);
  assertInRange("Term in months", termMonths, 1);

  if (principal === 0) return 0;
  const monthlyRate = annualRatePercent / 1200;
  if (monthlyRate === 0) return principal / termMonths;

  return (
    (principal * monthlyRate) /
    (1 - (1 + monthlyRate) ** -termMonths)
  );
}

export function calculateMortgageEstimate({
  purchasePrice,
  downPaymentPercent,
  annualRatePercent,
  termYears,
  rateIncreasePercent,
  otherMonthlyDebt = 0,
  monthlyIncome = null,
}) {
  assertInRange("Purchase price", purchasePrice, 1);
  assertInRange("Down payment percentage", downPaymentPercent, 0, 100);
  assertInRange("Annual interest rate", annualRatePercent, 0);
  assertInRange("Term in years", termYears, 1);
  assertInRange("Rate increase", rateIncreasePercent, 0);
  assertInRange("Other monthly debt", otherMonthlyDebt, 0);
  if (monthlyIncome !== null) {
    assertInRange("Monthly income", monthlyIncome, 1);
  }

  const loanAmount = purchasePrice * (1 - downPaymentPercent / 100);
  const termMonths = termYears * 12;
  const monthlyPayment = monthlyRepayment(
    loanAmount,
    annualRatePercent,
    termMonths,
  );
  const stressedMonthlyPayment = monthlyRepayment(
    loanAmount,
    annualRatePercent + rateIncreasePercent,
    termMonths,
  );
  const stressedDsr =
    monthlyIncome > 0
      ? (stressedMonthlyPayment + otherMonthlyDebt) / monthlyIncome
      : null;

  return {
    loanAmount,
    monthlyPayment,
    stressedMonthlyPayment,
    requiredMonthlyIncome: (stressedMonthlyPayment + otherMonthlyDebt) / 0.5,
    stressedDsr,
  };
}
