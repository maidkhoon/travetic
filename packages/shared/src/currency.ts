import Decimal from 'decimal.js';

/**
 * Formats a monetary value to Indian Rupee (INR) representation.
 * Standard format: ₹1,25,000.00
 */
export function formatINR(
  amount: number | string | Decimal | undefined | null,
  includeDecimals: boolean = true
): string {
  if (amount === undefined || amount === null || amount === '') {
    return includeDecimals ? '₹0.00' : '₹0';
  }

  const dec = new Decimal(amount);
  const isNegative = dec.isNegative();
  const absDec = dec.abs();

  const fixed = absDec.toFixed(2);
  const [integerPart, decimalPart] = fixed.split('.');

  // Indian grouping: last 3 digits, then groups of 2 digits
  let lastThree = integerPart.slice(-3);
  const otherNumbers = integerPart.slice(0, -3);
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  const formattedInteger =
    otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;

  const result = includeDecimals
    ? `₹${formattedInteger}.${decimalPart}`
    : `₹${formattedInteger}`;

  return isNegative ? `-${result}` : result;
}

/**
 * Parses user input currency string (removing symbols, commas, spaces) into clean numeric string
 */
export function sanitizeCurrencyInput(input: string): string {
  return input.replace(/[^\d.-]/g, '');
}
