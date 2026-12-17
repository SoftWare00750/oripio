// The catalog uses small base units; one unit is shown as ₦1,000.
const NAIRA_RATE = 1000;

export function naira(amount) {
  const value = Math.round(Number(amount) * NAIRA_RATE);
  return "₦" + String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
