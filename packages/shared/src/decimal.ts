import Decimal from 'decimal.js';

// Configure standard financial rounding (Round half up, 20 digits precision)
Decimal.set({ precision: 20, rounding: Decimal.ROUND_HALF_UP });

export interface CostComponent {
  category: string;
  description: string;
  unitCost: number | string | Decimal;
  quantity: number;
}

export interface CostingInput {
  components: CostComponent[];
  markupType: 'percentage' | 'fixed';
  markupValue: number | string | Decimal; // e.g. 15 for 15% or 5000 for ₹5000
  discountAmount?: number | string | Decimal; // optional flat discount
  taxPercentage?: number | string | Decimal; // e.g. 5 for 5% GST
}

export interface CostingResult {
  totalCost: string; // Base cost before markup
  markupAmount: string; // Calculated markup
  subtotalBeforeTax: string; // Total Cost + Markup - Discount
  discountAmount: string;
  taxPercentage: string;
  taxAmount: string;
  sellingPrice: string; // Grand total customer pays
  netProfit: string; // Gross profit made by agency
  marginPercentage: string; // (Profit / SellingPrice) * 100
}

/**
 * Decimal-safe calculation of travel package costing, markup, taxes, and margins.
 * Eliminates IEEE-754 floating-point inaccuracies.
 */
export function calculatePackageCosting(input: CostingInput): CostingResult {
  // 1. Calculate sum of all cost components
  let totalCostDec = new Decimal(0);
  for (const comp of input.components) {
    const unitDec = new Decimal(comp.unitCost || 0);
    const qtyDec = new Decimal(comp.quantity || 1);
    totalCostDec = totalCostDec.plus(unitDec.times(qtyDec));
  }

  // 2. Calculate markup amount
  let markupDec = new Decimal(0);
  const markupValDec = new Decimal(input.markupValue || 0);
  if (input.markupType === 'percentage') {
    markupDec = totalCostDec.times(markupValDec.dividedBy(100));
  } else {
    markupDec = markupValDec;
  }

  // 3. Apply discount
  const discountDec = new Decimal(input.discountAmount || 0);
  
  // Subtotal before tax = (Total Cost + Markup) - Discount
  const subtotalBeforeTaxDec = totalCostDec.plus(markupDec).minus(discountDec);

  // 4. Calculate Tax (e.g. Indian 5% GST for Tour Operators)
  const taxPctDec = new Decimal(input.taxPercentage !== undefined ? input.taxPercentage : 5);
  const taxAmountDec = subtotalBeforeTaxDec.times(taxPctDec.dividedBy(100));

  // 5. Final Selling Price (Grand Total)
  const sellingPriceDec = subtotalBeforeTaxDec.plus(taxAmountDec);

  // 6. Net Profit = (Subtotal before tax) - Total Cost (excluding pass-through taxes)
  const netProfitDec = subtotalBeforeTaxDec.minus(totalCostDec);

  // 7. Margin Percentage = (Net Profit / Subtotal before tax) * 100
  let marginPctDec = new Decimal(0);
  if (!subtotalBeforeTaxDec.isZero()) {
    marginPctDec = netProfitDec.dividedBy(subtotalBeforeTaxDec).times(100);
  }

  return {
    totalCost: totalCostDec.toFixed(2),
    markupAmount: markupDec.toFixed(2),
    discountAmount: discountDec.toFixed(2),
    subtotalBeforeTax: subtotalBeforeTaxDec.toFixed(2),
    taxPercentage: taxPctDec.toFixed(2),
    taxAmount: taxAmountDec.toFixed(2),
    sellingPrice: sellingPriceDec.toFixed(2),
    netProfit: netProfitDec.toFixed(2),
    marginPercentage: marginPctDec.toFixed(2),
  };
}

/**
 * Calculates remaining balance safely: balance = total - paid
 */
export function calculateRemainingBalance(
  totalAmount: number | string | Decimal,
  paidAmount: number | string | Decimal
): string {
  const totalDec = new Decimal(totalAmount || 0);
  const paidDec = new Decimal(paidAmount || 0);
  const balanceDec = totalDec.minus(paidDec);
  return balanceDec.toFixed(2);
}

/**
 * Convert string or number to a safe Decimal object
 */
export function toDecimal(val: number | string | Decimal | undefined | null): Decimal {
  if (val === undefined || val === null || val === '') return new Decimal(0);
  return new Decimal(val);
}
