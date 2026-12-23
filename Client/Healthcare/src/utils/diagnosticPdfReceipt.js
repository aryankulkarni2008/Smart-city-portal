import { jsPDF } from 'jspdf';

/**
 * Draws a crisp vector Indian Rupee symbol (₹) at (x, y) baseline.
 */
function drawRupeeSymbol(doc, x, y, height = 3.2) {
  const prevWidth = doc.getLineWidth();
  const prevDraw = doc.getDrawColor();
  doc.setLineWidth(height * 0.11);

  const w = height * 0.62;
  const topY = y - height * 0.78;
  const midY = y - height * 0.46;

  doc.line(x, topY, x + w, topY);
  doc.line(x, midY, x + w, midY);
  doc.line(x + w * 0.62, topY, x + w * 0.62, midY - height * 0.08);
  doc.line(x + w * 0.62, midY - height * 0.08, x + w * 0.15, midY + height * 0.06);
  doc.line(x + w * 0.15, midY + height * 0.06, x + w * 0.72, y + height * 0.04);

  doc.setLineWidth(prevWidth);
  doc.setDrawColor(prevDraw);
}

/**
 * Generates and downloads an A4 PDF Diagnostic Service Fee Receipt using jsPDF.
 */
export function downloadDiagnosticReceiptPdf(booking) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 14;

  const ensureSpace = (neededMm) => {
    if (y + neededMm > pageHeight - 16) {
      doc.addPage();
      y = 16;
    }
  };

  // Top Red Accent Bar
  doc.setFillColor(220, 38, 38);
  doc.rect(0, 0, pageWidth, 5, 'F');

  // A. Receipt Header
  doc.setTextColor(31, 41, 55);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14.5);
  const centerTitleLines = doc.splitTextToSize(booking.centerName || 'Diagnostic Center', contentWidth);
  doc.text(centerTitleLines, pageWidth / 2, y + 4, { align: 'center' });
  y += 4 + centerTitleLines.length * 5.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(107, 114, 128);
  const addrLines = doc.splitTextToSize(booking.centerAddress || '', contentWidth - 16);
  doc.text(addrLines, pageWidth / 2, y, { align: 'center' });
  y += addrLines.length * 4.3 + 1;

  doc.text(
    `Contact: ${booking.centerContact || 'N/A'}  |  Email: ${booking.centerEmail || 'N/A'}`,
    pageWidth / 2,
    y,
    { align: 'center' }
  );
  y += 5;

  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);
  y += 5.5;

  // B. Receipt Heading
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(0.35);
  doc.roundedRect(margin, y, contentWidth, 11.5, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(220, 38, 38);
  doc.text('E-RECEIPT – DIAGNOSTIC SERVICE BILL', pageWidth / 2, y + 7.5, { align: 'center' });
  y += 15;

  // Meta row
  doc.setFontSize(9);
  doc.setTextColor(31, 41, 55);
  doc.setFont('helvetica', 'bold');
  doc.text(`Receipt ID: ${booking.receiptId}`, margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text(`Booking Date: ${booking.bookingDateLabel}`, pageWidth - margin, y, { align: 'right' });
  y += 5.5;

  const drawSectionBox = (title, rows) => {
    const estH = 7 + rows.length * 6 + 4;
    ensureSpace(estH);

    doc.setFillColor(249, 250, 251);
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.3);
    doc.rect(margin, y, contentWidth, 6.8, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(220, 38, 38);
    doc.text(title, margin + 3, y + 4.7);
    y += 6.8;

    const bodyStartY = y;
    let curY = y + 4.8;

    rows.forEach(([label, value]) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.8);
      doc.setTextColor(107, 114, 128);
      doc.text(`${label}:`, margin + 3, curY);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(31, 41, 55);
      const valLines = doc.splitTextToSize(String(value || '—'), contentWidth - 52);
      doc.text(valLines, margin + 48, curY);
      curY += Math.max(1, valLines.length) * 4.5 + 0.8;
    });

    const totalH = curY - bodyStartY + 1;
    doc.setDrawColor(229, 231, 235);
    doc.rect(margin, bodyStartY, contentWidth, totalH, 'S');
    y = bodyStartY + totalH + 4;
  };

  // C. Patient Details
  drawSectionBox('PATIENT DETAILS', [
    ['Patient Full Name', booking.patientName],
    ['Age / Gender', `${booking.patientAge} Years  /  ${booking.patientGender}`],
    ['Mobile Number', booking.patientMobile],
    ['Email ID', booking.patientEmail],
    ['Residential Address', booking.patientAddress],
    ['City / Pincode', `${booking.patientCity} - ${booking.patientPincode}`],
  ]);

  // D. Diagnostic Center Details
  drawSectionBox('DIAGNOSTIC CENTER DETAILS', [
    ['Center Name', booking.centerName],
    ['Center Address', booking.centerAddress],
    ['Contact Number', booking.centerContact],
    ['Email Address', booking.centerEmail],
    ['Appointment Date', booking.appointmentDateLabel],
    ['Appointment Time', booking.appointmentTime],
    ['Referring Doctor', booking.referringDoctorName ? booking.referringDoctorName : 'Not Provided'],
    ['Referring Contact', booking.referringDoctorContact ? booking.referringDoctorContact : 'Not Provided'],
  ]);

  // E. Diagnostic Test Details Table
  ensureSpace(34);
  doc.setFillColor(249, 250, 251);
  doc.setDrawColor(229, 231, 235);
  doc.rect(margin, y, contentWidth, 6.8, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(220, 38, 38);
  doc.text('DIAGNOSTIC TEST DETAILS', margin + 3, y + 4.7);
  y += 6.8;

  const wSr = 14;
  const wCat = 52;
  const wAmt = 34;
  const wTest = contentWidth - wSr - wCat - wAmt;

  // Table header
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(229, 231, 235);
  doc.rect(margin, y, wSr, 7.2, 'FD');
  doc.rect(margin + wSr, y, wTest, 7.2, 'FD');
  doc.rect(margin + wSr + wTest, y, wCat, 7.2, 'FD');
  doc.rect(margin + wSr + wTest + wCat, y, wAmt, 7.2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(31, 41, 55);
  doc.text('Sr. No.', margin + 2.5, y + 4.9);
  doc.text('Diagnostic Test', margin + wSr + 2.5, y + 4.9);
  doc.text('Category', margin + wSr + wTest + 2.5, y + 4.9);
  doc.text('Amount', margin + contentWidth - 2.5, y + 4.9, { align: 'right' });
  y += 7.2;

  (booking.selectedServices || []).forEach((srv, idx) => {
    const testLines = doc.splitTextToSize(srv.name, wTest - 4);
    const catLines = doc.splitTextToSize(srv.categoryLabel, wCat - 4);
    const rowLines = Math.max(testLines.length, catLines.length);
    const rowH = Math.max(7.2, rowLines * 4.2 + 3);

    ensureSpace(rowH + 4);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(229, 231, 235);
    doc.rect(margin, y, wSr, rowH, 'FD');
    doc.rect(margin + wSr, y, wTest, rowH, 'FD');
    doc.rect(margin + wSr + wTest, y, wCat, rowH, 'FD');
    doc.rect(margin + wSr + wTest + wCat, y, wAmt, rowH, 'FD');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(31, 41, 55);
    doc.text(String(idx + 1), margin + 4, y + 4.8);
    doc.text(testLines, margin + wSr + 2.5, y + 4.8);
    doc.setTextColor(107, 114, 128);
    doc.text(catLines, margin + wSr + wTest + 2.5, y + 4.8);

    const amtStr = Number(srv.price || 0).toFixed(2);
    const amtW = doc.getTextWidth(amtStr);
    const rightX = margin + contentWidth - 2.5;
    doc.setTextColor(31, 41, 55);
    doc.setDrawColor(31, 41, 55);
    drawRupeeSymbol(doc, rightX - amtW - 3.3, y + 4.8, 2.9);
    doc.text(amtStr, rightX, y + 4.8, { align: 'right' });

    y += rowH;
  });
  y += 4;

  // F. Bill Details
  const billRows = [
    ['Subtotal', Number(booking.subtotal || 0).toFixed(2), false],
  ];
  if (booking.gstEnabled && booking.gstAmount > 0) {
    billRows.push([
      `Demo GST (${booking.gstPercent}% – DEMO ONLY)`,
      Number(booking.gstAmount).toFixed(2),
      false,
    ]);
  } else {
    billRows.push(['GST (Default 0%)', '0.00', false]);
  }
  billRows.push(['Grand Total / Amount Paid', Number(booking.grandTotal || 0).toFixed(2), true]);

  ensureSpace(billRows.length * 8 + 10);
  billRows.forEach(([label, amtStr, isTotal]) => {
    const rowH = 7.5;
    const col1 = contentWidth * 0.68;
    const col2 = contentWidth * 0.32;

    if (isTotal) {
      doc.setFillColor(254, 242, 242);
      doc.setDrawColor(220, 38, 38);
      doc.rect(margin, y, col1, rowH, 'FD');
      doc.rect(margin + col1, y, col2, rowH, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(220, 38, 38);
    } else {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(229, 231, 235);
      doc.rect(margin, y, col1, rowH, 'FD');
      doc.rect(margin + col1, y, col2, rowH, 'FD');
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(31, 41, 55);
    }

    doc.setFontSize(9);
    doc.text(label, margin + 3, y + 5.1);

    const amtW = doc.getTextWidth(amtStr);
    const rightX = margin + contentWidth - 3;
    doc.setDrawColor(isTotal ? 220 : 31, isTotal ? 38 : 41, isTotal ? 38 : 55);
    drawRupeeSymbol(doc, rightX - amtW - 3.5, y + 5.1, 3.0);
    doc.text(amtStr, rightX, y + 5.1, { align: 'right' });

    y += rowH;
  });
  y += 5;

  // G. Payment Information
  drawSectionBox('PAYMENT INFORMATION', [
    ['Booking ID', booking.bookingId],
    ['Transaction ID', booking.transactionId],
    ['Receipt ID', booking.receiptId],
    ['Payment Date & Time', booking.paymentDateTimeLabel],
    ['Payment Method', 'Demo Payment'],
    ['Payment Status', 'DEMO SUCCESSFUL'],
  ]);

  // H. Footer
  ensureSpace(36);
  doc.setDrawColor(229, 231, 235);
  doc.line(margin, y, pageWidth - margin, y);
  y += 4.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(31, 41, 55);
  doc.text('Thank you for choosing our diagnostic services.', margin, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(107, 114, 128);
  doc.text(
    `${booking.centerName} • ${booking.centerAddress} • Contact: ${booking.centerContact}`,
    margin,
    y,
    { maxWidth: contentWidth }
  );
  y += 7;

  doc.text(
    `We appreciate your trust in our diagnostic team. Please arrive 15 minutes before your scheduled appointment (${booking.appointmentTime}) and follow all test-specific preparation instructions provided by the diagnostic center.`,
    margin,
    y,
    { maxWidth: contentWidth }
  );
  y += 9;

  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(220, 38, 38);
  const disclaimer =
    'Disclaimer: This is a computer-generated DEMO receipt. No real payment has been processed and no actual money has been transferred. This receipt is generated exclusively for college project demonstration purposes.';
  const discLines = doc.splitTextToSize(disclaimer, contentWidth - 6);
  const discH = discLines.length * 3.8 + 4;
  doc.roundedRect(margin, y, contentWidth, discH, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.8);
  doc.setTextColor(185, 28, 28);
  doc.text(discLines, margin + 3, y + 4.3);

  doc.save(`Diagnostic_Receipt_${booking.receiptId}.pdf`);
}
