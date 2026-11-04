import { describe, it, expect } from 'vitest';
import { calculatePackageCosting, calculateRemainingBalance } from './decimal.js';

describe('Decimal-Safe Costing Engine', () => {
  it('correctly calculates total cost, markup, GST, and profit margins without floating point errors', () => {
    // 3 components: Hotel (₹12,500), Taxi (₹18,000), Guide (₹4,500)
    // Base cost = ₹35,000.00
    // Markup = 20% (₹7,000.00)
    // Subtotal before tax = ₹42,000.00
    // GST = 5% (₹2,100.00)
    // Selling price = ₹44,100.00
    // Net profit = ₹7,000.00
    // Margin % = (7,000 / 42,000) * 100 = 16.67%
    const result = calculatePackageCosting({
      components: [
        { category: 'Accommodation', description: 'Manali 3-Star (3 nights)', unitCost: '4166.666666666667', quantity: 3 }, // 12500
        { category: 'Transportation', description: 'Innova Chandigarh to Manali Roundtrip', unitCost: '18000.00', quantity: 1 },
        { category: 'Activities', description: 'Solang valley adventure pass + Guide', unitCost: '4500.00', quantity: 1 },
      ],
      markupType: 'percentage',
      markupValue: 20, // 20%
      taxPercentage: 5, // 5% GST
    });

    expect(result.totalCost).toBe('35000.00');
    expect(result.markupAmount).toBe('7000.00');
    expect(result.subtotalBeforeTax).toBe('42000.00');
    expect(result.taxAmount).toBe('2100.00');
    expect(result.sellingPrice).toBe('44100.00');
    expect(result.netProfit).toBe('7000.00');
    expect(result.marginPercentage).toBe('16.67');
  });

  it('correctly calculates fixed markup and discount', () => {
    const result = calculatePackageCosting({
      components: [
        { category: 'Accommodation', description: 'Shimla Resort (2 nights)', unitCost: 5000, quantity: 2 }, // 10000
      ],
      markupType: 'fixed',
      markupValue: 3000, // Fixed ₹3000 markup
      discountAmount: 500, // ₹500 discount
      taxPercentage: 5, // 5% GST
    });

    // Total cost = 10000
    // Markup = 3000
    // Discount = 500
    // Subtotal = 12500
    // Tax = 5% of 12500 = 625
    // Selling price = 13125
    // Net profit = 12500 - 10000 = 2500
    // Margin % = (2500 / 12500) * 100 = 20.00%
    expect(result.totalCost).toBe('10000.00');
    expect(result.markupAmount).toBe('3000.00');
    expect(result.discountAmount).toBe('500.00');
    expect(result.subtotalBeforeTax).toBe('12500.00');
    expect(result.taxAmount).toBe('625.00');
    expect(result.sellingPrice).toBe('13125.00');
    expect(result.netProfit).toBe('2500.00');
    expect(result.marginPercentage).toBe('20.00');
  });

  it('calculates remaining balance accurately', () => {
    const balance = calculateRemainingBalance('44100.00', '15000.00');
    expect(balance).toBe('29100.00');
  });
});
