import { Eye } from 'lucide-react';
import RegistrationStatusBadge from './RegistrationStatusBadge.jsx';
import { formatAdminDateTime } from '../utils/adminValidators.js';

export default function RegistrationRequestTable({ requests, onViewDetails }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-[#E5E7EB] text-left">
          <thead className="bg-[#FEF2F2]/70">
            <tr>
              <th scope="col" className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                Request ID
              </th>
              <th scope="col" className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                Category
              </th>
              <th scope="col" className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                Business / Institution
              </th>
              <th scope="col" className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                Contact Information
              </th>
              <th scope="col" className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                Submission Date
              </th>
              <th scope="col" className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                Status
              </th>
              <th scope="col" className="px-4 py-3.5 text-right text-xs font-bold uppercase tracking-wider text-[#1F2937]">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] bg-white">
            {requests.map((req) => (
              <tr key={req.requestId} className="transition-colors hover:bg-[#FEF2F2]/40">
                <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold text-[#B91C1C]">
                  {req.requestId}
                </td>
                <td className="px-4 py-3.5 text-xs">
                  <div className="font-semibold text-[#1F2937]">{req.category}</div>
                  {req.subCategory && (
                    <div className="text-[#6B7280]">{req.subCategory}</div>
                  )}
                </td>
                <td className="px-4 py-3.5 text-sm font-semibold text-[#1F2937]">
                  {req.organizationName}
                </td>
                <td className="px-4 py-3.5 text-xs text-[#6B7280]">
                  <div className="text-[#1F2937]">{req.contactEmail}</div>
                  {req.contactPhone && <div>{req.contactPhone}</div>}
                  {!req.contactPhone && req.location && <div>{req.location}</div>}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-xs text-[#6B7280]">
                  {formatAdminDateTime(req.submittedAt)}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5">
                  <RegistrationStatusBadge status={req.status} />
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => onViewDetails(req.requestId)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#DC2626] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
