import { jsPDF } from "jspdf";

/**
 * Draws a crisp vector Indian Rupee symbol (₹) at (x, y) baseline
 * so built-in PDF Helvetica fonts render ₹ cleanly without missing glyphs.
 */
function drawRupeeSymbol(doc, x, y, height = 3.1) {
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
 * Generates and downloads an A4 PDF Blood Request & Service Charges E-Receipt.
 * Note: Private prescription images are intentionally NOT embedded in the receipt.
 */
export function downloadBloodRequestReceiptPdf(requestRecord) {
  if (!requestRecord) {
    throw new Error("Blood request record is required to generate a receipt.");
  }

  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth(); // 210 mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297 mm
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 11;

  const ensureSpace = (neededMm) => {
    if (y + neededMm > pageHeight - 14) {
      doc.addPage();
      doc.setFillColor(220, 38, 38);
      doc.rect(0, 0, pageWidth, 4, "F");
      y = 12;
    }
  };

  // Top Red Accent Bar
  doc.setFillColor(220, 38, 38);
  doc.rect(0, 0, pageWidth, 4.5, "F");

  // A. Receipt Header — Blood Bank Name, Address, Contact, Email
  doc.setTextColor(31, 41, 55);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13.5);
  const bankNameLines = doc.splitTextToSize(
    requestRecord.bloodBankName || "Licensed Blood Bank",
    contentWidth
  );
  doc.text(bankNameLines, pageWidth / 2, y + 3.5, { align: "center" });
  y += 3.5 + bankNameLines.length * 5.2;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(107, 114, 128);
  const addressLines = doc.splitTextToSize(requestRecord.bloodBankAddress || "Ahilyanagar, Maharashtra", contentWidth - 14);
  doc.text(addressLines, pageWidth / 2, y, { align: "center" });
  y += addressLines.length * 4 + 0.8;

  doc.text(
    `Contact: ${requestRecord.bloodBankPhone || "N/A"}  |  Email: ${requestRecord.bloodBankEmail || "N/A"}`,
    pageWidth / 2,
    y,
    { align: "center" }
  );
  y += 3.8;

  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);
  y += 4;

  // B. Receipt Title Banner
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(0.35);
  doc.roundedRect(margin, y, contentWidth, 10, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.8);
  doc.setTextColor(220, 38, 38);
  doc.text("E-RECEIPT – BLOOD REQUEST & SERVICE CHARGES", pageWidth / 2, y + 6.6, {
    align: "center",
  });
  y += 13;

  // Receipt Meta Row
  doc.setFontSize(8.6);
  doc.setTextColor(31, 41, 55);
  doc.setFont("helvetica", "bold");
  doc.text(`Receipt ID: ${requestRecord.receiptId || "N/A"}`, margin, y);
  doc.setFont("helvetica", "normal");
  doc.text(
    `Submission Date: ${requestRecord.submissionDateLabel || "N/A"}`,
    pageWidth - margin,
    y,
    { align: "right" }
  );
  y += 4.2;

  const drawSectionBox = (title, rows) => {
    const estH = 6 + rows.length * 4.8 + 3;
    ensureSpace(estH);

    doc.setFillColor(249, 250, 251);
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.3);
    doc.rect(margin, y, contentWidth, 6, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.6);
    doc.setTextColor(220, 38, 38);
    doc.text(title, margin + 3, y + 4.2);
    y += 6;

    const bodyStartY = y;
    let curY = y + 4.2;

    rows.forEach(([label, value, highlightColor]) => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.4);
      doc.setTextColor(107, 114, 128);
      doc.text(`${label}:`, margin + 3, curY);

      doc.setFont("helvetica", highlightColor ? "bold" : "normal");
      if (highlightColor === "green") {
        doc.setTextColor(21, 128, 61);
      } else if (highlightColor === "red") {
        doc.setTextColor(220, 38, 38);
      } else {
        doc.setTextColor(31, 41, 55);
      }
      const valLines = doc.splitTextToSize(String(value || "—"), contentWidth - 58);
      doc.text(valLines, margin + 54, curY);
      curY += Math.max(1, valLines.length) * 3.7 + 0.4;
    });

    const totalH = curY - bodyStartY + 0.6;
    doc.setDrawColor(229, 231, 235);
    doc.rect(margin, bodyStartY, contentWidth, totalH, "S");
    y = bodyStartY + totalH + 2.0;
  };

  // C. Patient Information
  drawSectionBox("PATIENT INFORMATION", [
    ["Patient Full Name", requestRecord.patientName],
    ["Patient Age", `${requestRecord.patientAge} Years`],
    ["Required Blood Group", requestRecord.bloodGroup, "red"],
    ["Phone Number", requestRecord.patientPhone],
    ["Email ID", requestRecord.patientEmail],
  ]);

  // D. Receiver Information
  const relationshipDisplay =
    requestRecord.relationship === "Other" && requestRecord.customRelationship
      ? `Other (${requestRecord.customRelationship})`
      : requestRecord.relationship;
  drawSectionBox("RECEIVER INFORMATION", [
    ["Receiver Full Name", requestRecord.receiverName],
    ["Relationship to Patient", relationshipDisplay],
  ]);

  // E. Medical Information (never embed private prescription images)
  drawSectionBox("MEDICAL INFORMATION", [
    ["Reason for Blood Requirement", requestRecord.reasonForBlood],
    ["Reference Doctor Name", requestRecord.referenceDoctorName],
    [
      "Doctor's Contact Number",
      requestRecord.doctorContact?.trim() ? requestRecord.doctorContact.trim() : "Not Provided",
    ],
    ["Hospital / Clinic Name", requestRecord.hospitalName],
    [
      "Prescription Uploaded",
      requestRecord.prescriptionUploaded ? "Yes (Stored privately — not shown in receipt)" : "No",
    ],
  ]);

  // F. Blood Request Details
  const units = Number(requestRecord.units || 1);
  const qtyMl = Number(requestRecord.quantityMl || units * 400);
  drawSectionBox("BLOOD REQUEST DETAILS", [
    ["Blood Request ID", requestRecord.requestId, "red"],
    ["Selected Blood Bank", requestRecord.bloodBankName],
    ["Required Blood Group", requestRecord.bloodGroup, "red"],
    ["Blood Quantity", `${qtyMl} ml`],
    ["Number of Units", `${units} Unit${units > 1 ? "s" : ""} (400 ml / unit)`],
    ["Request Submission Date", requestRecord.submissionDateLabel],
    ["Request Status", requestRecord.requestStatus || "Awaiting Blood Bank Confirmation", "red"],
  ]);

  // G. Billing Details Table
  const charges = requestRecord.charges || {};
  const billingRows = [
    ["1", "Blood Request / Processing Charges (Illustrative)", Number(charges.processingCharges || 0).toFixed(2), false],
    ["2", "Applicable Testing Charges (Illustrative)", Number(charges.testingCharges || 0).toFixed(2), false],
    ["3", "Applicable Service Charges (Illustrative)", Number(charges.serviceCharges || 0).toFixed(2), false],
    [
      "4",
      charges.taxEnabled && charges.taxAmount > 0
        ? `Applicable Tax (${charges.taxPercent}% – Configured Demo)`
        : "Applicable Tax (None / Not Applicable)",
      Number(charges.taxAmount || 0).toFixed(2),
      false,
    ],
    ["", "Total Amount Paid", Number(charges.totalAmount || 0).toFixed(2), true],
  ];

  ensureSpace(46);
  doc.setFillColor(249, 250, 251);
  doc.setDrawColor(229, 231, 235);
  doc.rect(margin, y, contentWidth, 6, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.6);
  doc.setTextColor(220, 38, 38);
  doc.text("BILLING DETAILS (ILLUSTRATIVE DEMO CHARGES)", margin + 3, y + 4.2);
  y += 6;

  const wSr = 16;
  const wAmt = 38;
  const wDesc = contentWidth - wSr - wAmt;

  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(229, 231, 235);
  doc.rect(margin, y, wSr, 6.4, "FD");
  doc.rect(margin + wSr, y, wDesc, 6.4, "FD");
  doc.rect(margin + wSr + wDesc, y, wAmt, 6.4, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.4);
  doc.setTextColor(31, 41, 55);
  doc.text("Sr. No.", margin + 2.5, y + 4.4);
  doc.text("Description", margin + wSr + 3, y + 4.4);
  doc.text("Amount", margin + contentWidth - 3, y + 4.4, { align: "right" });
  y += 6.4;

  billingRows.forEach(([sr, desc, amtStr, isTotal]) => {
    const descLines = doc.splitTextToSize(desc, wDesc - 6);
    const rowH = Math.max(6.4, descLines.length * 4 + 2.6);
    ensureSpace(rowH + 3);

    if (isTotal) {
      doc.setFillColor(254, 242, 242);
      doc.setDrawColor(220, 38, 38);
      doc.rect(margin, y, wSr + wDesc, rowH, "FD");
      doc.rect(margin + wSr + wDesc, y, wAmt, rowH, "FD");
      doc.setFont("helvetica", "bold");
      doc.setTextColor(220, 38, 38);
    } else {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(229, 231, 235);
      doc.rect(margin, y, wSr, rowH, "FD");
      doc.rect(margin + wSr, y, wDesc, rowH, "FD");
      doc.rect(margin + wSr + wDesc, y, wAmt, rowH, "FD");
      doc.setFont("helvetica", "normal");
      doc.setTextColor(31, 41, 55);
    }

    doc.setFontSize(8.5);
    if (sr) {
      doc.text(sr, margin + 6, y + 4.4);
    }
    doc.text(descLines, margin + wSr + 3, y + 4.4);

    const amtW = doc.getTextWidth(amtStr);
    const rightX = margin + contentWidth - 3;
    doc.setDrawColor(isTotal ? 220 : 31, isTotal ? 38 : 41, isTotal ? 38 : 55);
    drawRupeeSymbol(doc, rightX - amtW - 3.1, y + 4.4, 2.9);
    doc.text(amtStr, rightX, y + 4.4, { align: "right" });

    y += rowH;
  });
  y += 2.8;

  // H. Payment Information
  drawSectionBox("PAYMENT INFORMATION", [
    ["Transaction ID", requestRecord.transactionId || "N/A"],
    ["Payment Date and Time", requestRecord.paymentDateTimeLabel || "N/A"],
    ["Payment Method", requestRecord.paymentMethod || "Demo Payment"],
    ["Payment Status", requestRecord.paymentStatus || "DEMO SUCCESSFUL", "green"],
  ]);

  // I. Footer Disclaimer
  ensureSpace(19);
  doc.setDrawColor(229, 231, 235);
  doc.line(margin, y, pageWidth - margin, y);
  y += 2.4;

  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(220, 38, 38);
  const disclaimerText =
    "This is a computer-generated DEMO receipt. No real payment has been processed and no actual money has been transferred. Blood availability, compatibility, eligibility and fulfillment are subject to confirmation by the selected licensed blood bank and applicable medical requirements.";
  const discLines = doc.splitTextToSize(disclaimerText, contentWidth - 6);
  const discH = discLines.length * 3.6 + 3.6;
  doc.roundedRect(margin, y, contentWidth, discH, 1.5, 1.5, "FD");
  doc.setFont("helvetica", "italic");
  doc.setFontSize(7.6);
  doc.setTextColor(185, 28, 28);
  doc.text(discLines, margin + 3, y + 3.6);

  doc.save(`Blood_Request_Receipt_${requestRecord.receiptId || requestRecord.requestId}.pdf`);
}
