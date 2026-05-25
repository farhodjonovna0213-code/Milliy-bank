export function formatCurrency(amount, compact = false) {
  const abs = Math.abs(amount);
  if (compact && abs >= 1_000_000) {
    return `${(amount / 1_000_000).toFixed(1)} mln`;
  }
  return new Intl.NumberFormat("uz-UZ").format(amount);
}

export function formatCurrencyFull(amount) {
  const sign = amount < 0 ? "-" : amount > 0 ? "+" : "";
  return `${sign}${formatCurrency(Math.abs(amount))} so'm`;
}

export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat("uz-UZ", {
    day: "numeric",
    month: "short",
  }).format(date);
}
