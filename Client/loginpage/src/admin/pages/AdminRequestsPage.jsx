import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, ClipboardList, Filter, Loader2, RefreshCw, Search } from 'lucide-react';
import AdminPageHeader from '../components/AdminPageHeader.jsx';
import AdminRequestDetails from '../components/AdminRequestDetails.jsx';
import RegistrationRequestCard from '../components/RegistrationRequestCard.jsx';
import RegistrationRequestTable from '../components/RegistrationRequestTable.jsx';
import { useAdmin } from '../context/useAdmin.js';
import { REQUEST_FILTER_CATEGORIES, REQUEST_STATUS_OPTIONS } from '../data/adminCatalog.js';
import {
  fetchRegistrationDetails,
  fetchRegistrationRequests,
  revealBankAccount,
  updateRegistrationStatus,
} from '../services/adminApi.js';

export default function AdminRequestsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { setUnreadCount, refreshNotifications } = useAdmin();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('newest');

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedRequestId, setSelectedRequestId] = useState('');
  const [detailsState, setDetailsState] = useState({ requestId: '', data: null, error: '' });
  const [actionBanner, setActionBanner] = useState('');

  const queryRequestId = searchParams.get('requestId') || '';
  const activeRequestId = selectedRequestId || queryRequestId;
  const detailsOpen = Boolean(activeRequestId);
  const detailsLoading = Boolean(
    activeRequestId && detailsState.requestId !== activeRequestId
  );

  const loadRequests = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchRegistrationRequests({ search, category, status, sort });
      setRequests(data.requests || []);
      setUnreadCount(Number(data.unreadCount || 0));
    } catch (err) {
      setError(err.message || 'Unable to load registration requests.');
    } finally {
      setLoading(false);
    }
  }, [search, category, status, sort, setUnreadCount]);

  useEffect(() => {
    const timer = window.setTimeout(loadRequests, 200);
    return () => window.clearTimeout(timer);
  }, [loadRequests]);

  const fetchDetailsForId = useCallback(async (requestId) => {
    try {
      const data = await fetchRegistrationDetails(requestId);
      setDetailsState({ requestId, data, error: '' });
    } catch (err) {
      setDetailsState({
        requestId,
        data: null,
        error: err.message || 'Unable to fetch request details.',
      });
    }
  }, []);

  useEffect(() => {
    if (!activeRequestId) return undefined;
    let active = true;
    fetchRegistrationDetails(activeRequestId)
      .then((data) => {
        if (active) setDetailsState({ requestId: activeRequestId, data, error: '' });
      })
      .catch((err) => {
        if (active) {
          setDetailsState({
            requestId: activeRequestId,
            data: null,
            error: err.message || 'Unable to fetch request details.',
          });
        }
      });
    return () => {
      active = false;
    };
  }, [activeRequestId]);

  const openDetails = (requestId) => {
    setSelectedRequestId(requestId);
    setDetailsState((prev) =>
      prev.requestId === requestId ? prev : { requestId: '', data: null, error: '' }
    );
  };

  const closeDetails = () => {
    setSelectedRequestId('');
    setDetailsState({ requestId: '', data: null, error: '' });
    if (searchParams.has('requestId')) {
      const next = new URLSearchParams(searchParams);
      next.delete('requestId');
      setSearchParams(next, { replace: true });
    }
  };

  const handleUpdateStatus = async (requestId, payload) => {
    const res = await updateRegistrationStatus(requestId, payload);
    setActionBanner(res.message || 'Request status updated.');
    setUnreadCount(Number(res.unreadCount || 0));
    await Promise.all([loadRequests(), fetchDetailsForId(requestId), refreshNotifications()]);
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        badge="Centralized Queue"
        title="Registration Request Management"
        description="Inspect incoming service registrations, verify confidential details, and record approval or rejection decisions."
        action={
          <button
            type="button"
            onClick={loadRequests}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DC2626] bg-white px-4 py-2.5 text-sm font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            Refresh
          </button>
        }
      />

      {actionBanner && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"
        >
          <span>{actionBanner}</span>
          <button
            type="button"
            onClick={() => setActionBanner('')}
            className="text-xs font-bold underline hover:text-emerald-700"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Search and Filter Controls */}
      <section className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-xs sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search business or institution name…"
              aria-label="Search by business or institution name"
              className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-3.5 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
            />
          </div>

          <div className="relative">
            <Filter
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
              aria-hidden="true"
            />
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-label="Filter by registration category"
              className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-3.5 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
            >
              <option value="">All Categories</option>
              {REQUEST_FILTER_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              aria-label="Filter by request status"
              className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
            >
              <option value="">All Statuses</option>
              {REQUEST_STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort by submission date"
              className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#1F2937] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
            >
              <option value="newest">Latest Submissions First</option>
              <option value="oldest">Oldest Submissions First</option>
            </select>
          </div>
        </div>
      </section>

      {/* Results View */}
      {error ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl border border-[#DC2626]/30 bg-[#FEF2F2] p-4 text-sm font-medium text-[#B91C1C]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#E5E7EB] bg-white py-16 text-sm text-[#6B7280]">
          <Loader2 className="h-5 w-5 animate-spin text-[#DC2626]" />
          Loading registration requests…
        </div>
      ) : requests.length === 0 ? (
        <div className="rounded-2xl border border-[#E5E7EB] bg-white px-6 py-16 text-center shadow-xs">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FEF2F2] text-[#DC2626]">
            <ClipboardList className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="text-base font-bold text-[#1F2937]">No registration requests found</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            {search || category || status
              ? 'Try clearing your search or filter selections.'
              : 'Submitted registration forms from Blood Banks, Police Stations, Healthcare, Hotels & Food, and Tourism will appear here.'}
          </p>
        </div>
      ) : (
        <>
          <div className="hidden lg:block">
            <RegistrationRequestTable requests={requests} onViewDetails={openDetails} />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden">
            {requests.map((req) => (
              <RegistrationRequestCard
                key={req.requestId}
                request={req}
                onViewDetails={openDetails}
              />
            ))}
          </div>
        </>
      )}

      <AdminRequestDetails
        key={detailsState.data?.request ? `${detailsState.data.request.requestId}-${detailsState.data.request.updatedAt}` : 'loading'}
        isOpen={detailsOpen}
        loading={detailsLoading}
        data={detailsState.data}
        error={detailsState.error}
        onClose={closeDetails}
        onRevealBank={revealBankAccount}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
