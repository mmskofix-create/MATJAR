import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import type { CurrencyCode } from './types';

export function formatCurrency(amount: number, currency: CurrencyCode = 'INR'): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  try {
    return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(safe);
  } catch {
    return `${currency} ${safe.toFixed(2)}`;
  }
}

export function exportSheetToExcel(
  fileName: string,
  sheetName: string,
  headers: string[],
  rows: (string | number)[][]
) {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet([headers, ...rows]);
  XLSX.utils.book_append_sheet(wb, ws, sheetName.slice(0, 31));
  XLSX.writeFile(wb, `${fileName}.xlsx`);
}

export function exportTableToPdf(
  title: string,
  subtitle: string,
  headers: string[],
  rows: (string | number)[][],
  fileName: string
) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  doc.setFillColor(11, 57, 45);
  doc.rect(0, 0, doc.internal.pageSize.getWidth(), 68, 'F');
  doc.setTextColor(247, 243, 233);
  doc.setFontSize(16);
  doc.text('MATJAR — PAFMS', 40, 30);
  doc.setFontSize(11);
  doc.setTextColor(197, 164, 93);
  doc.text(title, 40, 48);

  doc.setTextColor(36, 40, 32);
  doc.setFontSize(9);
  doc.text(subtitle, 40, 90);

  autoTable(doc, {
    startY: 106,
    head: [headers],
    body: rows.map((r) => r.map((c) => String(c))),
    styles: { fontSize: 8.5, cellPadding: 6 },
    headStyles: { fillColor: [11, 57, 45], textColor: [247, 243, 233] },
    alternateRowStyles: { fillColor: [247, 243, 233] },
    margin: { left: 40, right: 40 },
  });

  doc.save(`${fileName}.pdf`);
}
