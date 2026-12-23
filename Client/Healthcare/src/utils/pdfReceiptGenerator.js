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

  // Top horizontal bar
  doc.line(x, topY, x + w, topY);
  // Middle horizontal bar
  doc.line(x, midY, x + w, midY);
  // Curved upper bowl approximation + diagonal leg
  doc.line(x + w * 0.62, topY, x + w * 0.62, midY - height * 0.08);
  doc.line(x + w * 0.62, midY - height * 0.08, x + w * 0.15, midY + height * 0.06);
  doc.line(x + w * 0.15, midY + height * 0.06, x + w * 0.72, y + height * 0.04);

  doc.setLineWidth(prevWidth);
  doc.setDrawColor(prevDraw);
}

/**
 * Generates and downloads an A4 PDF appointment receipt using jsPDF.
 */
export function downloadAppointmentReceiptPdf(appointment) {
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

  // Top red accent bar
  doc.setFillColor(220, 38, 38);
  doc.rect(0, 0, pageWidth, 5, 'F');

  // Header: Hospital / Clinic Name + Address + Contact + Email
  doc.setTextColor(31, 41, 55);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  const hospitalLines = doc.splitTextToSize(appointment.hospitalName || 'Healthcare Center', contentWidth);
  doc.text(hospitalLines, pageWidth / 2, y + 4, { align: 'center' });
  y += 4 + hospitalLines.length * 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(107, 114, 128);
  const addressLines = doc.splitTextToSize(appointment.hospitalAddress || '', contentWidth - 16);
  doc.text(addressLines, pageWidth / 2, y, { align: 'center' });
  y += addressLines.length * 4.5 + 1;

  doc.text(
    `Contact: ${appointment.hospitalContact || 'N/A'}  |  Email: ${appointment.hospitalEmail || 'N/A'}`,
    pageWidth / 2,
    y,
    { align: 'center' }
  );
  y += 5;

  // Divider
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  // Receipt Heading Banner
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(0.35);
  doc.roundedRect(margin, y, contentWidth, 12, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(220, 38, 38);
  doc.text('E-RECEIPT – APPOINTMENT FEE', pageWidth / 2, y + 7.8, { align: 'center' });
  y += 16;

  // Receipt Meta Row
  doc.setFontSize(9.5);
  doc.setTextColor(31, 41, 55);
  doc.setFont('helvetica', 'bold');
  doc.text(`Receipt ID: ${appointment.receiptId}`, margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text(`Booking Date: ${appointment.bookingDateLabel}`, pageWidth - margin, y, {
    align: 'right',
  });
  y += 6;

  // Helper for two-column section boxes
  const drawSectionBox = (title, rows) => {
    const rowHeight = 5.5;
    const headerHeight = 7;
    const boxHeight = headerHeight + rows.length * rowHeight + 4;
    ensureSpace(boxHeight + 4);

    doc.setFillColor(249, 250, 251);
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.3);
    doc.rect(margin, y, contentWidth, headerHeight, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(220, 38, 38);
    doc.text(title, margin + 3, y + 4.8);
    y += headerHeight;

    doc.setDrawColor(229, 231, 235);
    const bodyStartY = y;
    let curY = y + 5;

    rows.forEach(([label, value]) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(107, 114, 128);
      doc.text(`${label}:`, margin + 3, curY);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(31, 41, 55);
      const valLines = doc.splitTextToSize(String(value || '—'), contentWidth - 52);
      doc.text(valLines, margin + 48, curY);
      curY += Math.max(1, valLines.length) * 4.8 + 0.8;
    });

    const totalBodyH = curY - bodyStartY + 1;
    doc.rect(margin, bodyStartY, contentWidth, totalBodyH, 'S');
    y = bodyStartY + totalBodyH + 4;
  };

  // Patient Details
  drawSectionBox('PATIENT DETAILS', [
    ['Patient Full Name', appointment.patientName],
    ['Age / Gender', `${appointment.patientAge} Years  /  ${appointment.patientGender}`],
    ['Mobile Number', appointment.patientMobile],
    ['Email ID', appointment.patientEmail],
    ['Residential Address', appointment.patientAddress],
    ['City / Pincode', `${appointment.patientCity} - ${appointment.patientPincode}`],
  ]);

  // Doctor Details
  drawSectionBox('DOCTOR DETAILS', [
    ['Doctor Full Name', appointment.doctorName],
    ['Specialization', appointment.doctorSpecialization],
    ['Qualification', appointment.doctorQualification],
    ['Doctor Contact', appointment.doctorPhone],
    ['Doctor Email', appointment.doctorEmail],
    ['Hospital / Clinic', appointment.hospitalName],
  ]);

  // Appointment Details
  drawSectionBox('APPOINTMENT DETAILS', [
    ['Appointment ID', appointment.appointmentId],
    ['Category', appointment.categoryLabel],
    ['Appointment Date', appointment.appointmentDateLabel],
    ['Appointment Time', appointment.appointmentTime],
    ['Reason for Visit', appointment.reason],
    ['Booking Date', appointment.bookingDateLabel],
  ]);

  // Fee Details Table
  const feeRows = [
    ['Consultation Fee', Number(appointment.consultationFee || 0).toFixed(2), false],
  ];
  if (appointment.gstEnabled && appointment.gstAmount > 0) {
    feeRows.push([
      `Demo GST (${appointment.gstPercent}% – DEMO ONLY)`,
      Number(appointment.gstAmount).toFixed(2),
      false,
    ]);
  }
  feeRows.push([
    'Total Amount Paid',
    Number(appointment.totalPayable || appointment.consultationFee || 0).toFixed(2),
    true,
  ]);

  ensureSpace(40);
  doc.setFillColor(249, 250, 251);
  doc.setDrawColor(229, 231, 235);
  doc.rect(margin, y, contentWidth, 7, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(220, 38, 38);
  doc.text('FEE DETAILS', margin + 3, y + 4.8);
  y += 7;

  // Table header
  const col1W = contentWidth * 0.68;
  const col2W = contentWidth * 0.32;
  doc.setFillColor(254, 242, 242);
  doc.rect(margin, y, col1W, 7.5, 'FD');
  doc.rect(margin + col1W, y, col2W, 7.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(31, 41, 55);
  doc.text('Description', margin + 3, y + 5.2);
  doc.text('Amount (INR)', margin + col1W + col2W - 3, y + 5.2, { align: 'right' });
  y += 7.5;

  feeRows.forEach(([desc, amtStr, isTotal]) => {
    const rowH = 8;
    if (isTotal) {
      doc.setFillColor(254, 242, 242);
      doc.rect(margin, y, col1W, rowH, 'FD');
      doc.rect(margin + col1W, y, col2W, rowH, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(220, 38, 38);
      doc.setDrawColor(220, 38, 38);
    } else {
      doc.setFillColor(255, 255, 255);
      doc.rect(margin, y, col1W, rowH, 'FD');
      doc.rect(margin + col1W, y, col2W, rowH, 'FD');
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(31, 41, 55);
      doc.setDrawColor(31, 41, 55);
    }

    doc.setFontSize(9.5);
    doc.text(desc, margin + 3, y + 5.4);

    // Draw Rupee symbol + amount right-aligned
    const textWidth = doc.getTextWidth(amtStr);
    const rightEdge = margin + col1W + col2W - 3;
    const rupeeX = rightEdge - textWidth - 3.6;
    drawRupeeSymbol(doc, rupeeX, y + 5.4, 3.1);
    doc.text(amtStr, rightEdge, y + 5.4, { align: 'right' });

    doc.setDrawColor(229, 231, 235);
    y += rowH;
  });
  y += 5;

  // Payment Details
  drawSectionBox('PAYMENT DETAILS', [
    ['Transaction ID', appointment.transactionId],
    ['Payment Date & Time', appointment.paymentDateTimeLabel],
    ['Payment Method', 'Demo Payment'],
    ['Payment Status', 'DEMO SUCCESSFUL'],
  ]);

  // Footer
  ensureSpace(34);
  doc.setDrawColor(229, 231, 235);
  doc.line(margin, y, pageWidth - margin, y);
  y += 5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(31, 41, 55);
  doc.text('Thank you for using our healthcare appointment service.', margin, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(107, 114, 128);
  doc.text(
    `We appreciate your trust in ${appointment.hospitalName}. Please arrive 15 minutes before your scheduled appointment time (${appointment.appointmentTime}).`,
    margin,
    y,
    { maxWidth: contentWidth }
  );
  y += 8;

  doc.text(
    `Hospital Desk: ${appointment.hospitalContact}  |  ${appointment.hospitalEmail}`,
    margin,
    y
  );
  y += 5.5;

  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(220, 38, 38);
  const disclaimerText =
    'Disclaimer: This is a computer-generated DEMO receipt. No real payment has been processed and no actual money has been transferred. This receipt is generated exclusively for college project demonstration purposes.';
  const discLines = doc.splitTextToSize(disclaimerText, contentWidth - 6);
  const discH = discLines.length * 4 + 4;
  doc.roundedRect(margin, y, contentWidth, discH, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(185, 28, 28);
  doc.text(discLines, margin + 3, y + 4.5);

  doc.save(`Appointment_Receipt_${appointment.receiptId}.pdf`);
}
