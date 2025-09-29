import { formatCurrency } from "@/lib/formatCurrency";

describe("formatCurrency", () => {
  it("formats USD by default", () => {
    expect(formatCurrency(1234.5)).toMatch(/^\$1,234\.50$/);
  });

  it("throws on non-finite values", () => {
    expect(() => formatCurrency(Number.NaN)).toThrow(
      "Value must be a finite number"
    );
  });

  it("supports different locales/currencies", () => {
    const eur = formatCurrency(10, "de-DE", "EUR");
    expect(eur).toMatch(/10,00\s?€/);
  });
});
