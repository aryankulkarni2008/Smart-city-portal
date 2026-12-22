import React, { useState } from 'react';
import { Download, ReceiptText, CheckCircle2 } from 'lucide-react';
import { useFoodOrder } from '../context/useFoodOrder';
import { formatInr } from '../data/foodOrderConfig';
import { generateFoodBillPdf } from '../utils/foodBillPdfGenerator';

export default function RecentFoodOrders() {
  const { completedOrders } = useFoodOrder();
  const [downloadingId, setDownloadingId] = useState(null);
  const [feedback, setFeedback] = useState('');

  if (!completedOrders || completedOrders.length === 0) return null;

  const handleDownload = async (order) => {
    setDownloadingId(order.orderId);
    setFeedback('');
    try {
      const fileName = await generateFoodBillPdf(order);
      setFeedback(`Downloaded ${fileName}`);
    } catch (err) {
      setFeedback(err?.message || 'Could not generate PDF bill.');
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <section id="my-food-orders" className="bg-surface-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-text-heading sm:text-3xl">
              My Online Food Orders
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Completed demo food orders with downloadable PDF e-receipts.
            </p>
          </div>
          {feedback && (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              {feedback}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {completedOrders.map((order) => (
            <article
              key={order.orderId}
              className="flex flex-col justify-between rounded-2xl border border-line bg-surface-veryLight p-5 shadow-xs"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ReceiptText className="h-4 w-4 text-brand-primary shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs font-extrabold text-brand-primary">
                      {order.orderId}
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
                    {order.paymentStatus}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-text-heading">
                  {order.hotel?.name}
                </h3>
                <p className="text-xs text-text-muted">
                  Customer: <strong className="text-text-heading">{order.customer?.fullName}</strong>
                </p>
                <p className="text-xs text-text-muted">
                  {order.items?.length || 0} items ({order.totalQuantity} qty) · {order.paymentDateTime}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                <span className="text-base font-extrabold text-brand-primary tabular-nums">
                  {formatInr(order.grandTotal)}
                </span>
                <button
                  type="button"
                  onClick={() => handleDownload(order)}
                  disabled={downloadingId === order.orderId}
                  className="hf-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{downloadingId === order.orderId ? 'Generating...' : 'Download Bill'}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
