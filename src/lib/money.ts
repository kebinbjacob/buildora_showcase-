// Same formulas as the Buildora app, so the demos give the figures the app gives.
// IPC: src/lib/services/phase2Service.ts · Tax split: taxAndApprovalService.computeIndianTax
// BOQ line: boqService.computeLineAmounts · Variance: budget − actual (cost control view).

const round2 = (n: number) => Math.round(n * 100) / 100;

export function ipc(gross: number, retentionPct: number, gstRate: number) {
  const retentionAmount = round2(gross * (retentionPct / 100));
  const taxable = round2(gross - retentionAmount);
  const gstAmount = round2(taxable * (gstRate / 100));
  const netPayable = round2(taxable + gstAmount);
  return { retentionAmount, taxable, gstAmount, netPayable };
}

export function indianTax(taxableAmount: number, gstRate: number, isInterstate: boolean, tdsRate: number) {
  const taxable = round2(Math.max(0, taxableAmount));
  const rate = Math.max(0, gstRate);
  const half = round2(rate / 2);
  const cgst = isInterstate ? 0 : round2(taxable * (half / 100));
  const sgst = isInterstate ? 0 : round2(taxable * (half / 100));
  const igst = isInterstate ? round2(taxable * (rate / 100)) : 0;
  const totalGst = round2(cgst + sgst + igst);
  const tds = round2(taxable * (Math.max(0, tdsRate) / 100));
  const grossWithGst = round2(taxable + totalGst);
  return { taxable, half, cgst, sgst, igst, totalGst, tds, grossWithGst, netPayable: round2(grossWithGst - tds) };
}

export function boqLine(quantity: number, unitRate: number, gstRate: number) {
  const base = round2(quantity * unitRate);
  const gstAmount = round2(base * (gstRate / 100));
  return { base, gstAmount, totalAmount: round2(base + gstAmount) };
}

export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
export const lakh = (n: number) => '₹' + (n / 100000).toLocaleString('en-IN', { maximumFractionDigits: 1 }) + ' L';
