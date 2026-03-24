import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PROPERTY_TYPES } from '../constants';

interface PropertyDetails {
  locationName: string;
  propertyKind: string;
  propertyType: string;
  marketValue: string;
}

interface TaxResults {
  level: number;
  assessedValue: number;
  basicTax: number;
  sefTax: number;
  subTotal: number;
  discount: number;
  penalty: number;
  totalTax: number;
}

export const generatePDF = (details: PropertyDetails, results: TaxResults) => {
  const doc = new jsPDF();

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
    }).format(num);
  };

  const propertyTypeName = PROPERTY_TYPES.find(t => t.id === details.propertyType)?.name || details.propertyType;

  // Header
  doc.setFontSize(22);
  doc.setTextColor(30, 41, 59); // slate-800
  doc.text('Real Property Tax Report', 14, 22);
  
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139); // slate-500
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

  // Property Summary
  doc.setFontSize(14);
  doc.setTextColor(30, 41, 59);
  doc.text('Property Details', 14, 45);

  autoTable(doc, {
    startY: 50,
    head: [['Field', 'Value']],
    body: [
      ['Location', details.locationName],
      ['Property Kind', details.propertyKind.toUpperCase()],
      ['Classification', propertyTypeName.toUpperCase()],
      ['Fair Market Value', formatCurrency(parseFloat(details.marketValue.replace(/,/g, '')))],
    ],
    theme: 'striped',
    headStyles: { fillColor: [37, 99, 235] }, // blue-600
  });

  // Tax Breakdown
  doc.text('Tax Breakdown', 14, (doc as any).lastAutoTable.finalY + 15);

  autoTable(doc, {
    startY: (doc as any).lastAutoTable.finalY + 20,
    head: [['Description', 'Amount']],
    body: [
      ['Assessment Level', `${results.level}%`],
      ['Assessed Value', formatCurrency(results.assessedValue)],
      ['Basic Tax', formatCurrency(results.basicTax)],
      ['SEF Tax', formatCurrency(results.sefTax)],
      ['Sub-total', formatCurrency(results.subTotal)],
      ['Discount', results.discount > 0 ? formatCurrency(results.discount) : '₱0.00'],
      ['Penalty', results.penalty > 0 ? formatCurrency(results.penalty) : '₱0.00'],
    ],
    theme: 'grid',
    headStyles: { fillColor: [30, 41, 59] }, // slate-800
    didParseCell: (data) => {
      if (data.section === 'body') {
        const rowData = data.row.raw as string[];
        if (rowData[0] === 'Discount') {
          data.cell.styles.textColor = [37, 99, 235]; // blue-600
        } else if (rowData[0] === 'Penalty') {
          data.cell.styles.textColor = [220, 38, 38]; // red-600
        }
      }
    },
  });

  // Total
  const finalY = (doc as any).lastAutoTable.finalY;
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(`Total Tax Payable: ${formatCurrency(results.totalTax)}`, 14, finalY + 20);

  doc.save(`RPT_Report_${details.locationName}.pdf`);
};
