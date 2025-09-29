export function formatCurrency(
  value: number,
  locale = "en-US",
  currency = "USD"
) {
  if (!Number.isFinite(value)) throw new Error("Value must be a finite number");
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(
    value
  );
}
