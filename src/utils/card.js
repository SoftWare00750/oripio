export function cardError(number, expiry, cvc) {
  const d = number.replace(/\s/g, "");
  const sum = [...d].reverse().reduce((s, c, i) => {
    const n = Number(c) * (i % 2 ? 2 : 1);
    return s + (n > 9 ? n - 9 : n);
  }, 0);
  if (d.length < 13 || sum % 10) return "Check the card number.";
  const [m, y] = expiry.split("/").map(Number);
  if (!(m >= 1 && m <= 12) || new Date(2000 + y, m) <= new Date()) return "Check the expiry date.";
  if (!/^\d{3,4}$/.test(cvc)) return "Check the CVC.";
  return null;
}
