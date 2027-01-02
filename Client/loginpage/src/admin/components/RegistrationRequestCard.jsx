import { Eye, Mail, MapPin, Phone } from 'lucide-react';
import RegistrationStatusBadge from './RegistrationStatusBadge.jsx';
import { formatAdminDateTime } from '../utils/adminValidators.js';

export default function RegistrationRequestCard({ request, onViewDetails }) {
  return (
    <article className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xs transition-all hover:border-[#DC2626]/40 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E5E7EB] pb-3">
        <div>
          <p className="font-mono text-xs font-bold text-[#DC2626]">{request.requestId}</p>
          <h3 className="mt-0.5 text-base font-bold text-[#1F2937]">
            {request.organizationName}
          </h3>
          <p className="text-xs font-medium text-[#6B7280]">
            {request.category}
            {request.subCategory ? ` · ${request.subCategory}` : ''}
          </p>
        </div>
        <RegistrationStatusBadge status={request.status} />
      </div>

      <div className="mt-3 space-y-1.5 text-xs text-[#6B7280]">
        <p className="flex items-center gap-2 text-[#1F2937]">
          <Mail className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" aria-hidden="true" />
          <span className="truncate">{request.contactEmail}</span>
        </p>
        {request.contactPhone && (
          <p className="flex items-center gap-2 text-[#1F2937]">
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" aria-hidden="true" />
            <span>{request.contactPhone}</span>
          </p>
        )}
        {request.location && (
          <p className="flex items-center gap-2 text-[#6B7280]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" aria-hidden="true" />
            <span className="truncate">{request.location}</span>
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-3">
        <span className="text-xs text-[#6B7280]">
          {formatAdminDateTime(request.submittedAt)}
        </span>
        <button
          type="button"
          onClick={() => onViewDetails(request.requestId)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#DC2626] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C]"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          View Details
        </button>
      </div>
    </article>
  );
}
