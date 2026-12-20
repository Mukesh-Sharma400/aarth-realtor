const trim = (n) => String(Number(n.toFixed(2)));

export const rupees = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

// ₹40 lakh, ₹1.25 crore: how property prices are said in India.
export function shortRupees(n) {
  const lakh = Number((n / 1e5).toFixed(2));
  if (lakh >= 100) return `₹${trim(n / 1e7)} crore`;
  if (lakh >= 1) return `₹${trim(lakh)} lakh`;
  return rupees(n);
}

// Standard reducing-balance loan instalment.
export function monthlyPayment({ loan, yearlyRate, years }) {
  const months = years * 12;
  if (!(loan > 0) || !(months > 0)) return 0;
  const r = yearlyRate / 1200;
  if (!(r > 0)) return loan / months;
  return (loan * r) / (1 - (1 + r) ** -months);
}
