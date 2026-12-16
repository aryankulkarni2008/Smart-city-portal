import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import BusinessRegistrationModal from './BusinessRegistrationModal';

export default function FlexBusinessBanner({ onRegisterBusiness }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState(false);

  const handleRegister = (entry) => {
    onRegisterBusiness(entry);
    setToast(true);
    setTimeout(() => setToast(false), 4000);
  };

  return (
    <section id="flex-business" className="bg-surface-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-primary to-brand-dark p-8 text-surface-white shadow-lg sm:p-12">
          {/* Decorative circles */}
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-surface-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 left-1/4 h-40 w-40 rounded-full bg-surface-white/10"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Partner With Ahilyanagar Smart City
              </span>
              <h2 className="mt-3 text-2xl font-extrabold leading-snug sm:text-3xl">
                Own a restaurant, hotel or mess in Ahilyanagar? Flex your food business to thousands of hungry citizens!
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-surface-white px-6 py-3.5 text-sm font-extrabold text-brand-primary shadow-md transition-all hover:-translate-y-0.5 hover:bg-surface-soft focus:outline-none focus:ring-2 focus:ring-surface-white focus:ring-offset-2 focus:ring-offset-brand-primary"
            >
              Register Your Food Business
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {toast && (
            <div className="relative z-10 mt-5 inline-flex items-center gap-2 rounded-xl bg-surface-white px-4 py-2 text-xs font-bold text-emerald-700 shadow-sm">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Your business has been registered (demo).
            </div>
          )}
        </div>

        <BusinessRegistrationModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onRegister={handleRegister}
        />
      </div>
    </section>
  );
}
