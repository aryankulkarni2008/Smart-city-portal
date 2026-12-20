import { jsPDF } from "jspdf";
import dejaVuRegularUrl from "dejavu-fonts-ttf/ttf/DejaVuSans.ttf?url";
import dejaVuBoldUrl from "dejavu-fonts-ttf/ttf/DejaVuSans-Bold.ttf?url";
import { formatInrAmount } from "./donationUtils";

let cachedFontData = null;

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

async function loadUnicodeFonts() {
  if (cachedFontData) return cachedFontData;

  const [regularRes, boldRes] = await Promise.all([
    fetch(dejaVuRegularUrl),
    fetch(dejaVuBoldUrl),
  ]);

  if (!regularRes.ok || !boldRes.ok) {
    throw new Error("Unable to load receipt typography assets.");
  }

  const [regularBuf, boldBuf] = await Promise.all([
    regularRes.arrayBuffer(),
    boldRes.arrayBuffer(),
  ]);

  cachedFontData = {
    regularBase64: arrayBufferToBase64(regularBuf),
    boldBase64: arrayBufferToBase64(boldBuf),
  };

  return cachedFontData;
}

function drawKeyValueTable(doc, startY, rows, marginX, contentWidth, fontFamily) {
  let y = startY;
  const labelWidth = 54;
  const valueWidth = contentWidth - labelWidth - 10;
  const lineHeight = 5.2;

  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    doc.setFont(fontFamily, "normal");
    doc.setFontSize(9.5);
    const valueLines = doc.splitTextToSize(String(row.value || "-"), valueWidth);
    const rowHeight = Math.max(8.5, valueLines.length * lineHeight + 4.4);

    // Subtle alternating shading
    if (i % 2 === 0) {
      doc.setFillColor(255, 250, 250);
    } else {
      doc.setFillColor(255, 255, 255);
    }
    doc.setDrawColor(229, 231, 235);
    doc.rect(marginX, y, contentWidth, rowHeight, "FD");

    // Vertical divider
    doc.line(marginX + labelWidth, y, marginX + labelWidth, y + rowHeight);

    // Key label
    doc.setFont(fontFamily, "bold");
    doc.setFontSize(9);
    doc.setTextColor(107, 114, 128);
    doc.text(String(row.label), marginX + 3.5, y + 6);

    // Value
    doc.setFont(fontFamily, row.highlight ? "bold" : "normal");
    doc.setFontSize(row.highlight ? 10 : 9.5);
    if (row.valueColor === "green") {
      doc.setTextColor(21, 128, 61);
    } else if (row.valueColor === "red") {
      doc.setTextColor(185, 28, 28);
    } else {
      doc.setTextColor(31, 41, 55);
    }
    doc.text(valueLines, marginX + labelWidth + 4.5, y + 6);

    y += rowHeight;
  }

  return y;
}

export async function generateDonationReceiptPdf(transaction) {
  if (!transaction || transaction.status !== "DEMO SUCCESSFUL") {
    throw new Error("A PDF receipt can only be generated for a completed demo transaction.");
  }

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  let fontFamily = "DejaVuSans";
  try {
    const { regularBase64, boldBase64 } = await loadUnicodeFonts();
    doc.addFileToVFS("DejaVuSans.ttf", regularBase64);
    doc.addFont("DejaVuSans.ttf", "DejaVuSans", "normal");
    doc.addFileToVFS("DejaVuSans-Bold.ttf", boldBase64);
    doc.addFont("DejaVuSans-Bold.ttf", "DejaVuSans", "bold");
  } catch {
    // Graceful fallback if font asset fetch is blocked in an unusual environment
    fontFamily = "helvetica";
  }

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  const amountText =
    fontFamily === "DejaVuSans"
      ? formatInrAmount(transaction.amount)
      : `INR ${Number(transaction.amount).toLocaleString("en-IN")}`;

  // Clean white page background & outer border frame
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.4);
  doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

  // Top red brand bar
  doc.setFillColor(220, 38, 38);
  doc.rect(10, 10, pageWidth - 20, 5, "F");

  let cursorY = 25;

  // Smart City module sub-header
  doc.setFont(fontFamily, "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(185, 28, 28);
  doc.text(
    "AHILYANAGAR TOURISM MODULE  •  TEMPLE DONATION DEMO SYSTEM",
    pageWidth / 2,
    cursorY,
    { align: "center" }
  );
  cursorY += 7.5;

  // TEMPLE NAME main heading
  doc.setFont(fontFamily, "bold");
  doc.setFontSize(17);
  doc.setTextColor(31, 41, 55);
  const templeNameLines = doc.splitTextToSize(
    String(transaction.templeName || "Temple"),
    contentWidth - 10
  );
  doc.text(templeNameLines, pageWidth / 2, cursorY, { align: "center" });
  cursorY += templeNameLines.length * 7 + 1.5;

  // Temple Address
  doc.setFont(fontFamily, "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(107, 114, 128);
  const addressLines = doc.splitTextToSize(
    String(transaction.templeAddress || "Ahilyanagar, Maharashtra"),
    contentWidth - 20
  );
  doc.text(addressLines, pageWidth / 2, cursorY, { align: "center" });
  cursorY += addressLines.length * 4.8 + 5;

  // E-RECEIPT Banner Pill
  const badgeWidth = 52;
  const badgeHeight = 8.5;
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(0.45);
  doc.roundedRect(
    (pageWidth - badgeWidth) / 2,
    cursorY,
    badgeWidth,
    badgeHeight,
    2,
    2,
    "FD"
  );
  doc.setFont(fontFamily, "bold");
  doc.setFontSize(11);
  doc.setTextColor(185, 28, 28);
  doc.text("E-RECEIPT", pageWidth / 2, cursorY + 5.8, { align: "center" });
  cursorY += badgeHeight + 6;

  // Receipt Reference & Status summary strip
  doc.setFillColor(255, 247, 247);
  doc.setDrawColor(254, 226, 226);
  doc.roundedRect(marginX, cursorY, contentWidth, 15, 2, 2, "FD");

  doc.setFont(fontFamily, "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(107, 114, 128);
  doc.text("RECEIPT NUMBER", marginX + 4, cursorY + 5.5);
  doc.text("STATUS", pageWidth - marginX - 4, cursorY + 5.5, { align: "right" });

  doc.setFont(fontFamily, "bold");
  doc.setFontSize(10);
  doc.setTextColor(31, 41, 55);
  doc.text(String(transaction.receiptNumber), marginX + 4, cursorY + 11.2);

  doc.setTextColor(21, 128, 61);
  doc.text("DEMO SUCCESSFUL", pageWidth - marginX - 4, cursorY + 11.2, { align: "right" });

  cursorY += 22;

  // Section 1: Donor Information
  doc.setFont(fontFamily, "bold");
  doc.setFontSize(11);
  doc.setTextColor(185, 28, 28);
  doc.text("DONOR INFORMATION", marginX, cursorY);
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(0.5);
  doc.line(marginX, cursorY + 1.8, marginX + 46, cursorY + 1.8);
  cursorY += 4.5;

  cursorY = drawKeyValueTable(
    doc,
    cursorY,
    [
      { label: "Donor Full Name", value: transaction.donorName },
      { label: "Age", value: `${transaction.donorAge} Years` },
      { label: "Residential Address", value: transaction.donorAddress },
      { label: "Email Address", value: transaction.donorEmail },
      { label: "Phone Number", value: `+91 ${transaction.donorPhone}` },
    ],
    marginX,
    contentWidth,
    fontFamily
  );

  cursorY += 9;

  // Section 2: Donation Information
  doc.setFont(fontFamily, "bold");
  doc.setFontSize(11);
  doc.setTextColor(185, 28, 28);
  doc.text("DONATION INFORMATION", marginX, cursorY);
  doc.setDrawColor(220, 38, 38);
  doc.line(marginX, cursorY + 1.8, marginX + 52, cursorY + 1.8);
  cursorY += 4.5;

  cursorY = drawKeyValueTable(
    doc,
    cursorY,
    [
      { label: "Temple Name", value: transaction.templeName },
      {
        label: "Donation Amount",
        value: amountText,
        highlight: true,
        valueColor: "red",
      },
      { label: "Transaction Reference", value: transaction.transactionId },
      { label: "Transaction Date", value: transaction.transactionDate },
      { label: "Transaction Time", value: transaction.transactionTime },
      { label: "Payment Method", value: transaction.paymentMethod },
      {
        label: "Payment Status",
        value: "DEMO SUCCESSFUL",
        highlight: true,
        valueColor: "green",
      },
    ],
    marginX,
    contentWidth,
    fontFamily
  );

  cursorY += 10;

  // Thank-you message
  doc.setFont(fontFamily, "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(31, 41, 55);
  const thankYouText =
    "Thank you for your generous contribution towards the temple. Your support is valuable for preserving religious, cultural and community activities.";
  const thankYouLines = doc.splitTextToSize(thankYouText, contentWidth - 4);
  doc.text(thankYouLines, marginX + 2, cursorY);
  cursorY += thankYouLines.length * 4.8 + 6;

  // Mandatory DEMO disclaimer box (pinned cleanly below thank-you or near footer)
  const disclaimerText =
    "This is a computer-generated DEMO receipt. No real payment has been processed and no actual donation has been transferred.";
  doc.setFont(fontFamily, "bold");
  doc.setFontSize(9);
  const disclaimerLines = doc.splitTextToSize(disclaimerText, contentWidth - 10);
  const boxHeight = disclaimerLines.length * 4.8 + 8;
  const boxY = Math.max(cursorY, pageHeight - 40);

  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(252, 165, 165);
  doc.setLineWidth(0.4);
  doc.roundedRect(marginX, boxY, contentWidth, boxHeight, 2, 2, "FD");

  doc.setTextColor(185, 28, 28);
  doc.text(disclaimerLines, pageWidth / 2, boxY + 6.2, { align: "center" });

  // Bottom small footer line
  doc.setFont(fontFamily, "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(107, 114, 128);
  doc.text(
    `Generated by Smart City Tourism Demo  •  Receipt Ref: ${transaction.receiptNumber}`,
    pageWidth / 2,
    pageHeight - 14,
    { align: "center" }
  );

  const safeSlug = String(transaction.templeSlug || "temple").replace(/[^a-z0-9-]/gi, "-");
  const fileName = `${transaction.receiptNumber}-${safeSlug}.pdf`;
  doc.save(fileName);
  return fileName;
}
