import { jsPDF } from 'jspdf';
import dejaVuRegularUrl from 'dejavu-fonts-ttf/ttf/DejaVuSans.ttf?url';
import dejaVuBoldUrl from 'dejavu-fonts-ttf/ttf/DejaVuSans-Bold.ttf?url';

let cachedFontData = null;

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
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
    throw new Error('Unable to load receipt typography assets.');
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

function formatPdfCurrency(amount, useRupeeSymbol) {
  const numeric = Number(amount || 0);
  const isWhole = Math.abs(numeric - Math.round(numeric)) < 0.005;
  const formatted = numeric.toLocaleString('en-IN', {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return useRupeeSymbol ? `₹${formatted}` : `INR ${formatted}`;
}

export async function generateFoodBillPdf(order) {
  if (!order || order.paymentStatus !== 'DEMO SUCCESSFUL') {
    throw new Error('A PDF bill can only be generated after a completed demo payment.');
  }

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  let fontFamily = 'DejaVuSans';
  let useRupeeSymbol = true;
  try {
    const { regularBase64, boldBase64 } = await loadUnicodeFonts();
    doc.addFileToVFS('DejaVuSans.ttf', regularBase64);
    doc.addFont('DejaVuSans.ttf', 'DejaVuSans', 'normal');
    doc.addFileToVFS('DejaVuSans-Bold.ttf', boldBase64);
    doc.addFont('DejaVuSans-Bold.ttf', 'DejaVuSans', 'bold');
  } catch {
    fontFamily = 'helvetica';
    useRupeeSymbol = false;
  }

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2; // 178mm
  const bottomLimitY = pageHeight - 20;

  let pageNumber = 1;

  const drawPageFrame = (isContinuation = false) => {
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.4);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

    // Top Red Header Accent Bar
    doc.setFillColor(220, 38, 38);
    doc.rect(10, 10, pageWidth - 20, 4.5, 'F');

    // Page Footer Indicator
    doc.setFont(fontFamily, 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(107, 114, 128);
    doc.text(
      `Ahilyanagar Smart City Portal · Hotels & Food Module · Order ${order.orderId} · Page ${pageNumber}`,
      pageWidth / 2,
      pageHeight - 13,
      { align: 'center' }
    );

    if (isContinuation) {
      doc.setFont(fontFamily, 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(185, 28, 28);
      doc.text(
        `${order.hotel?.name || 'Hotel'} — E-RECEIPT / FOOD ORDER BILL (Continued)`,
        marginX,
        22
      );
      doc.setDrawColor(254, 226, 226);
      doc.line(marginX, 24.5, pageWidth - marginX, 24.5);
      return 30;
    }

    return 23;
  };

  let cursorY = drawPageFrame(false);

  const ensureSpace = (neededHeight, onNewPage) => {
    if (cursorY + neededHeight > bottomLimitY) {
      doc.addPage();
      pageNumber += 1;
      cursorY = drawPageFrame(true);
      if (onNewPage) onNewPage();
    }
  };

  // =========================================================================
  // 1. HEADER: Hotel Name, Address, Contact Information
  // =========================================================================
  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(8);
  doc.setTextColor(185, 28, 28);
  doc.text('AHILYANAGAR SMART CITY · HOTELS & FOOD MODULE', pageWidth / 2, cursorY, {
    align: 'center',
  });
  cursorY += 6.5;

  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(16.5);
  doc.setTextColor(31, 41, 55);
  const hotelNameLines = doc.splitTextToSize(
    String(order.hotel?.name || 'Selected Hotel'),
    contentWidth - 8
  );
  doc.text(hotelNameLines, pageWidth / 2, cursorY, { align: 'center' });
  cursorY += hotelNameLines.length * 6.8 + 1;

  doc.setFont(fontFamily, 'normal');
  doc.setFontSize(9);
  doc.setTextColor(107, 114, 128);
  const hotelAddressLines = doc.splitTextToSize(
    String(order.hotel?.address || 'Ahilyanagar, Maharashtra'),
    contentWidth - 16
  );
  doc.text(hotelAddressLines, pageWidth / 2, cursorY, { align: 'center' });
  cursorY += hotelAddressLines.length * 4.5 + 1.5;

  if (order.hotel?.contact) {
    doc.setFont(fontFamily, 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(75, 85, 99);
    doc.text(`Contact: ${order.hotel.contact}`, pageWidth / 2, cursorY, {
      align: 'center',
    });
    cursorY += 5;
  }

  // Divider below header
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.4);
  doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
  cursorY += 6;

  // =========================================================================
  // 2. RECEIPT HEADING: E-RECEIPT / FOOD ORDER BILL
  // =========================================================================
  const headingWidth = 86;
  const headingHeight = 9;
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(0.5);
  doc.roundedRect(
    (pageWidth - headingWidth) / 2,
    cursorY,
    headingWidth,
    headingHeight,
    2,
    2,
    'FD'
  );
  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(185, 28, 28);
  doc.text('E-RECEIPT / FOOD ORDER BILL', pageWidth / 2, cursorY + 6, {
    align: 'center',
  });
  cursorY += headingHeight + 7;

  // =========================================================================
  // 3. CUSTOMER DETAILS
  // =========================================================================
  const drawSectionHeading = (title) => {
    ensureSpace(14);
    doc.setFont(fontFamily, 'bold');
    doc.setFontSize(10);
    doc.setTextColor(185, 28, 28);
    doc.text(title, marginX, cursorY);
    doc.setDrawColor(220, 38, 38);
    doc.setLineWidth(0.5);
    doc.line(marginX, cursorY + 1.6, marginX + 48, cursorY + 1.6);
    cursorY += 4.5;
  };

  const drawKeyValueRows = (rows) => {
    const labelW = 50;
    const valueW = contentWidth - labelW - 8;
    const lineH = 4.6;

    rows.forEach((row, idx) => {
      doc.setFont(fontFamily, row.boldValue ? 'bold' : 'normal');
      doc.setFontSize(9);
      const valLines = doc.splitTextToSize(String(row.value || '-'), valueW);
      const rowH = Math.max(7.6, valLines.length * lineH + 3.6);

      ensureSpace(rowH + 2);

      if (idx % 2 === 0) {
        doc.setFillColor(255, 250, 250);
      } else {
        doc.setFillColor(255, 255, 255);
      }
      doc.setDrawColor(229, 231, 235);
      doc.setLineWidth(0.3);
      doc.rect(marginX, cursorY, contentWidth, rowH, 'FD');
      doc.line(marginX + labelW, cursorY, marginX + labelW, cursorY + rowH);

      doc.setFont(fontFamily, 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(107, 114, 128);
      doc.text(String(row.label), marginX + 3, cursorY + 5.2);

      doc.setFont(fontFamily, row.boldValue ? 'bold' : 'normal');
      doc.setFontSize(9);
      if (row.color === 'green') {
        doc.setTextColor(21, 128, 61);
      } else if (row.color === 'red') {
        doc.setTextColor(185, 28, 28);
      } else {
        doc.setTextColor(31, 41, 55);
      }
      doc.text(valLines, marginX + labelW + 4, cursorY + 5.2);

      cursorY += rowH;
    });
  };

  drawSectionHeading('CUSTOMER DETAILS');
  drawKeyValueRows([
    { label: 'Recipient / Full Name', value: order.customer?.fullName, boldValue: true },
    { label: 'Full Address', value: order.customer?.address },
    { label: 'Pincode', value: order.customer?.pincode },
    { label: 'Phone Number', value: `+91 ${order.customer?.phone}` },
    { label: 'Email ID', value: order.customer?.email },
  ]);
  cursorY += 7;

  // =========================================================================
  // 4. ORDER DETAILS TABLE + SUBTOTAL / GST / GRAND TOTAL
  // =========================================================================
  drawSectionHeading('ORDER DETAILS');

  // Column widths totaling 178mm
  const cols = {
    sr: 15,
    item: 79,
    qty: 20,
    unit: 30,
    total: 34,
  };

  const drawItemsTableHeader = () => {
    const headerH = 8.5;
    doc.setFillColor(220, 38, 38);
    doc.setDrawColor(185, 28, 28);
    doc.setLineWidth(0.35);
    doc.rect(marginX, cursorY, contentWidth, headerH, 'FD');

    doc.setFont(fontFamily, 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(255, 255, 255);

    const xSr = marginX;
    const xItem = xSr + cols.sr;
    const xQty = xItem + cols.item;
    const xUnit = xQty + cols.qty;
    const xTotal = xUnit + cols.unit;

    doc.text('Sr. No.', xSr + cols.sr / 2, cursorY + 5.6, { align: 'center' });
    doc.text('Food Item', xItem + 3, cursorY + 5.6);
    doc.text('Quantity', xQty + cols.qty / 2, cursorY + 5.6, { align: 'center' });
    doc.text('Unit Price', xUnit + cols.unit - 3, cursorY + 5.6, { align: 'right' });
    doc.text('Total', xTotal + cols.total - 3, cursorY + 5.6, { align: 'right' });

    cursorY += headerH;
  };

  ensureSpace(18);
  drawItemsTableHeader();

  const items = Array.isArray(order.items) ? order.items : [];
  items.forEach((item, index) => {
    doc.setFont(fontFamily, 'normal');
    doc.setFontSize(8.8);
    const itemLabel = String(item.name || 'Food Item');
    const itemLines = doc.splitTextToSize(itemLabel, cols.item - 6);
    const rowH = Math.max(8, itemLines.length * 4.5 + 3.6);

    ensureSpace(rowH + 2, drawItemsTableHeader);

    if (index % 2 === 0) {
      doc.setFillColor(255, 255, 255);
    } else {
      doc.setFillColor(255, 250, 250);
    }
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.28);
    doc.rect(marginX, cursorY, contentWidth, rowH, 'FD');

    const xSr = marginX;
    const xItem = xSr + cols.sr;
    const xQty = xItem + cols.item;
    const xUnit = xQty + cols.qty;
    const xTotal = xUnit + cols.unit;

    // Vertical grid dividers
    doc.line(xItem, cursorY, xItem, cursorY + rowH);
    doc.line(xQty, cursorY, xQty, cursorY + rowH);
    doc.line(xUnit, cursorY, xUnit, cursorY + rowH);
    doc.line(xTotal, cursorY, xTotal, cursorY + rowH);

    doc.setFont(fontFamily, 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(55, 65, 81);
    doc.text(String(index + 1), xSr + cols.sr / 2, cursorY + 5.2, { align: 'center' });

    doc.setFont(fontFamily, 'bold');
    doc.setTextColor(31, 41, 55);
    doc.text(itemLines, xItem + 3, cursorY + 5.2);

    doc.setFont(fontFamily, 'normal');
    doc.text(String(item.quantity), xQty + cols.qty / 2, cursorY + 5.2, { align: 'center' });
    doc.text(
      formatPdfCurrency(item.unitPrice, useRupeeSymbol),
      xUnit + cols.unit - 3,
      cursorY + 5.2,
      { align: 'right' }
    );

    doc.setFont(fontFamily, 'bold');
    const lineTotal = item.lineTotal ?? Number(item.unitPrice) * Number(item.quantity);
    doc.text(
      formatPdfCurrency(lineTotal, useRupeeSymbol),
      xTotal + cols.total - 3,
      cursorY + 5.2,
      { align: 'right' }
    );

    cursorY += rowH;
  });

  // Subtotal, GST, Grand Total box directly below table
  ensureSpace(30);
  const summaryBoxHeight = 25;
  doc.setFillColor(255, 247, 247);
  doc.setDrawColor(254, 226, 226);
  doc.setLineWidth(0.35);
  doc.rect(marginX, cursorY, contentWidth, summaryBoxHeight, 'FD');

  const labelColX = marginX + contentWidth - 78;
  const valueColX = marginX + contentWidth - 4;

  doc.setFont(fontFamily, 'normal');
  doc.setFontSize(9);
  doc.setTextColor(75, 85, 99);
  doc.text('Subtotal', labelColX, cursorY + 6.2);
  doc.setFont(fontFamily, 'bold');
  doc.setTextColor(31, 41, 55);
  doc.text(formatPdfCurrency(order.subtotal, useRupeeSymbol), valueColX, cursorY + 6.2, {
    align: 'right',
  });

  doc.setFont(fontFamily, 'normal');
  doc.setTextColor(75, 85, 99);
  doc.text(`GST (${order.gstPercent}% – Demo Estimate)`, labelColX, cursorY + 12.6);
  doc.setFont(fontFamily, 'bold');
  doc.setTextColor(31, 41, 55);
  doc.text(formatPdfCurrency(order.gstAmount, useRupeeSymbol), valueColX, cursorY + 12.6, {
    align: 'right',
  });

  doc.setDrawColor(252, 165, 165);
  doc.line(labelColX - 2, cursorY + 15.6, marginX + contentWidth - 2, cursorY + 15.6);

  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(185, 28, 28);
  doc.text('Grand Total / Amount Paid', labelColX, cursorY + 21.6);
  doc.text(formatPdfCurrency(order.grandTotal, useRupeeSymbol), valueColX, cursorY + 21.6, {
    align: 'right',
  });

  cursorY += summaryBoxHeight + 8;

  // =========================================================================
  // 5. PAYMENT DETAILS
  // =========================================================================
  drawSectionHeading('PAYMENT DETAILS');
  drawKeyValueRows([
    { label: 'Order ID', value: order.orderId, boldValue: true },
    { label: 'Transaction ID', value: order.transactionId, boldValue: true },
    { label: 'Payment Date & Time', value: order.paymentDateTime },
    { label: 'Payment Method', value: order.paymentMethod || 'Demo Payment' },
    {
      label: 'Payment Status',
      value: order.paymentStatus || 'DEMO SUCCESSFUL',
      boldValue: true,
      color: 'green',
    },
  ]);
  cursorY += 8;

  // =========================================================================
  // 6. FOOTER: Thank-you, Hotel Address & Contact, Appreciation, Disclaimer
  // =========================================================================
  const disclaimerText =
    'This is a computer-generated DEMO receipt. No real payment has been processed and no actual money has been transferred.';
  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(8.5);
  const disclaimerLines = doc.splitTextToSize(disclaimerText, contentWidth - 10);

  const hotelFooterAddress = `${order.hotel?.address || 'Ahilyanagar, Maharashtra'}${
    order.hotel?.contact ? ` | Contact: ${order.hotel.contact}` : ''
  }`;
  doc.setFont(fontFamily, 'normal');
  doc.setFontSize(8.2);
  const footerAddrLines = doc.splitTextToSize(hotelFooterAddress, contentWidth - 8);

  const neededFooterH = 26 + footerAddrLines.length * 4.2 + disclaimerLines.length * 4.5;
  ensureSpace(neededFooterH);

  doc.setDrawColor(229, 231, 235);
  doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
  cursorY += 6;

  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(10);
  doc.setTextColor(31, 41, 55);
  doc.text(`Thank you for ordering from ${order.hotel?.name || 'us'}.`, pageWidth / 2, cursorY, {
    align: 'center',
  });
  cursorY += 5;

  doc.setFont(fontFamily, 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(107, 114, 128);
  doc.text(footerAddrLines, pageWidth / 2, cursorY, { align: 'center' });
  cursorY += footerAddrLines.length * 4.2 + 2;

  doc.setFont(fontFamily, 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(55, 65, 81);
  doc.text(
    'We appreciate your patronage and hope you enjoy your freshly prepared meal from Ahilyanagar!',
    pageWidth / 2,
    cursorY,
    { align: 'center' }
  );
  cursorY += 6;

  const boxH = disclaimerLines.length * 4.5 + 7;
  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(252, 165, 165);
  doc.setLineWidth(0.4);
  doc.roundedRect(marginX, cursorY, contentWidth, boxH, 2, 2, 'FD');

  doc.setFont(fontFamily, 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(185, 28, 28);
  doc.text(disclaimerLines, pageWidth / 2, cursorY + 5.5, { align: 'center' });

  const safeHotel = String(order.hotel?.name || 'hotel')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 28);
  const fileName = `${order.orderId}-${safeHotel || 'bill'}.pdf`;
  doc.save(fileName);
  return fileName;
}
