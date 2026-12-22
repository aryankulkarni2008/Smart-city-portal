import React, { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Download,
  ShieldCheck,
  UtensilsCrossed,
} from 'lucide-react';
import { findOrderingHotel } from '../data/orderingHotels';
import { FOOD_ORDER_CONFIG, formatInr } from '../data/foodOrderConfig';
import { useFoodOrder } from '../context/useFoodOrder';
import { generateFoodBillPdf } from '../utils/foodBillPdfGenerator';

export default function FoodPaymentSuccessPage() {
  const { hotelId } = useParams();
  const [searchParams] = useSearchParams();
  const orderIdParam = searchParams.get('orderId');
  const { findCompletedOrder } = useFoodOrder();

  const hotel = useMemo(() => findOrderingHotel(hotelId), [hotelId]);
  const order = useMemo(
    () => findCompletedOrder(orderIdParam, hotel?.id || hotelId),
    [findCompletedOrder, orderIdParam, hotel?.id, hotelId]
  );

  const [downloading, setDownloading] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState('');
  const [downloadError, setDownloadError] = useState('');

  if (!order || order.paymentStatus !== 'DEMO SUCCESSFUL') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-2xl border border-line bg-surface-white p-8 shadow-sm space-y-4">
          <AlertCircle className="mx-auto h-10 w-10 text-brand-primary" aria-hidden="true" />
          <h1 className="text-2xl font-extrabold text-text-heading">
            No Completed Food Order Found
          </h1>
          <p className="text-sm text-text-muted">
            Payment confirmation and bill download are available after completing a simulated demo food order.
          </p>
          <Link
            to="/hotels-food/hotels"
            className="hf-btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold"
          >
            <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
            Order Food from Hotels
          </Link>
        </div>
      </div>
    );
  }

  const handleDownloadBill = async () => {
    setDownloading(true);
    setDownloadMessage('');
    setDownloadError('');
    try {
      const fileName = await generateFoodBillPdf(order);
      setDownloadMessage(`Your PDF food bill has been downloaded as ${fileName}`);
    } catch (err) {
      setDownloadError(
        err?.message || 'Unable to generate the PDF bill. Please try again.'
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl border border-emerald-200 bg-surface-white shadow-md overflow-hidden">
          {/* Green Success Banner */}
          <div className="border-b border-emerald-200 bg-gradient-to-br from-emerald-50 via-emerald-100/60 to-white px-6 py-10 text-center space-y-4">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg ring-8 ring-emerald-100">
              <span className="text-5xl font-extrabold leading-none" aria-hidden="true">
                ₹
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold text-emerald-700 sm:text-4xl">
                Payment Successful
              </h1>
              <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                Paid To
              </p>
              <p className="text-xl font-extrabold text-text-heading sm:text-2xl">
                {order.hotel.name}
              </p>
              <p className="text-3xl font-extrabold text-emerald-700 tabular-nums">
                {formatInr(order.grandTotal)}
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-100 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>{order.paymentStatus}</span>
            </div>
          </div>

          {/* Payment & Customer Metadata */}
          <div className="p-6 sm:p-8 space-y-6">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-surface-veryLight p-3.5">
                <dt className="text-xs font-bold uppercase text-text-muted">Customer Name</dt>
                <dd className="mt-1 text-sm font-bold text-text-heading">
                  {order.customer.fullName}
                </dd>
              </div>

              <div className="rounded-xl border border-line bg-surface-veryLight p-3.5">
                <dt className="text-xs font-bold uppercase text-text-muted">Order ID</dt>
                <dd className="mt-1 font-mono text-sm font-extrabold text-brand-primary">
                  {order.orderId}
                </dd>
              </div>

              <div className="rounded-xl border border-line bg-surface-veryLight p-3.5">
                <dt className="text-xs font-bold uppercase text-text-muted">Transaction ID</dt>
                <dd className="mt-1 font-mono text-sm font-bold text-text-heading break-all">
                  {order.transactionId}
                </dd>
              </div>

              <div className="rounded-xl border border-line bg-surface-veryLight p-3.5">
                <dt className="text-xs font-bold uppercase text-text-muted">
                  Payment Date &amp; Time
                </dt>
                <dd className="mt-1 text-sm font-semibold text-text-heading">
                  {order.paymentDateTime}
                </dd>
              </div>

              <div className="rounded-xl border border-line bg-surface-white p-3.5">
                <dt className="text-xs font-bold uppercase text-text-muted">Payment Method</dt>
                <dd className="mt-1 text-sm font-bold text-text-heading">
                  {order.paymentMethod}
                </dd>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5">
                <dt className="text-xs font-bold uppercase text-emerald-700">Payment Status</dt>
                <dd className="mt-1 text-sm font-extrabold text-emerald-800">
                  {order.paymentStatus}
                </dd>
              </div>
            </dl>

            {/* Download Bill CTA */}
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface-veryLight p-5 text-center">
              <button
                type="button"
                onClick={handleDownloadBill}
                disabled={downloading}
                className="hf-btn-success inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl px-8 py-3 text-base font-extrabold shadow-md"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                <span>{downloading ? 'Generating PDF Bill...' : 'Download Your Bill'}</span>
              </button>

              {downloadMessage && (
                <p role="status" className="text-xs font-bold text-emerald-700 sm:text-sm">
                  {downloadMessage}
                </p>
              )}

              {downloadError && (
                <p role="alert" className="text-xs font-bold text-brand-primary sm:text-sm">
                  {downloadError}
                </p>
              )}
            </div>

            {/* On-Screen Order Bill Breakdown */}
            <div className="space-y-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-text-heading">
                E-Receipt Itemized Summary
              </h2>
              <div className="overflow-x-auto rounded-xl border border-line">
                <table className="min-w-full divide-y divide-line text-left text-xs sm:text-sm">
                  <thead className="bg-surface-soft font-bold text-text-heading">
                    <tr>
                      <th className="px-3.5 py-2.5">Sr. No.</th>
                      <th className="px-3.5 py-2.5">Food Item</th>
                      <th className="px-3.5 py-2.5 text-center">Quantity</th>
                      <th className="px-3.5 py-2.5 text-right">Unit Price</th>
                      <th className="px-3.5 py-2.5 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line bg-surface-white">
                    {order.items.map((item, idx) => (
                      <tr key={item.entryKey || `${item.itemId}-${idx}`}>
                        <td className="px-3.5 py-2.5 text-text-muted">{idx + 1}</td>
                        <td className="px-3.5 py-2.5 font-semibold text-text-heading">
                          {item.name}
                        </td>
                        <td className="px-3.5 py-2.5 text-center tabular-nums">{item.quantity}</td>
                        <td className="px-3.5 py-2.5 text-right tabular-nums">
                          {formatInr(item.unitPrice)}
                        </td>
                        <td className="px-3.5 py-2.5 text-right font-bold tabular-nums">
                          {formatInr(
                            item.lineTotal ?? Number(item.unitPrice) * Number(item.quantity)
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-surface-veryLight text-xs sm:text-sm">
                    <tr>
                      <td colSpan={4} className="px-3.5 py-2 text-right text-text-muted">
                        Subtotal
                      </td>
                      <td className="px-3.5 py-2 text-right font-bold tabular-nums">
                        {formatInr(order.subtotal)}
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={4} className="px-3.5 py-2 text-right text-text-muted">
                        GST ({order.gstPercent}% – Demo Estimate)
                      </td>
                      <td className="px-3.5 py-2 text-right font-bold tabular-nums">
                        {formatInr(order.gstAmount)}
                      </td>
                    </tr>
                    <tr className="border-t border-line bg-surface-soft font-extrabold text-brand-primary">
                      <td colSpan={4} className="px-3.5 py-2.5 text-right">
                        Grand Total / Amount Paid
                      </td>
                      <td className="px-3.5 py-2.5 text-right text-base tabular-nums">
                        {formatInr(order.grandTotal)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <p className="text-[11px] text-text-muted">{FOOD_ORDER_CONFIG.gstDemoNotice}</p>
            </div>

            {/* Demo Security Footer Banner */}
            <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-800">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>
                This is a computer-generated DEMO receipt. No real payment has been processed and no actual money has been transferred.
              </span>
            </div>

            {/* Bottom Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <Link
                to={`/hotels-food/order/${order.hotel.id}`}
                className="hf-btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold sm:text-sm"
              >
                <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                Order More from {order.hotel.name}
              </Link>

              <Link
                to="/hotels-food"
                className="hf-btn-text inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Hotels &amp; Food Portal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
