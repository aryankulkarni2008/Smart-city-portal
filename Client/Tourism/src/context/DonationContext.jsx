import React, { useCallback, useEffect, useMemo, useState } from "react";
import { DonationContext } from "./donationContextObject";
import {
  DEMO_CONFIRMATION_CODE,
  PAYMENT_SESSION_SECONDS,
} from "../data/templeDonationData";
import {
  formatReceiptNumber,
  generateDemoTransactionId,
  loadPersistedDonationState,
  savePersistedDonationState,
} from "../utils/donationUtils";

const EMPTY_DRAFT = {
  fullName: "",
  age: "",
  address: "",
  amount: "",
  email: "",
  phone: "",
};

export function DonationProvider({ children }) {
  const [store, setStore] = useState(() => loadPersistedDonationState());

  useEffect(() => {
    savePersistedDonationState(store);
  }, [store]);

  const getDraftForTemple = useCallback(
    (templeSlug) => {
      if (!templeSlug) return { ...EMPTY_DRAFT };
      const existing = store.draftByTemple?.[templeSlug];
      return existing ? { ...EMPTY_DRAFT, ...existing } : { ...EMPTY_DRAFT };
    },
    [store.draftByTemple]
  );

  const updateDraftForTemple = useCallback((templeSlug, fields) => {
    if (!templeSlug) return;
    setStore((prev) => ({
      ...prev,
      draftByTemple: {
        ...prev.draftByTemple,
        [templeSlug]: {
          ...EMPTY_DRAFT,
          ...(prev.draftByTemple?.[templeSlug] || {}),
          ...fields,
        },
      },
    }));
  }, []);

  const startPaymentSession = useCallback((temple, donorData) => {
    const now = Date.now();
    const cleanDonor = {
      fullName: String(donorData.fullName || "").trim(),
      age: Number(donorData.age),
      address: String(donorData.address || "").trim(),
      amount: Number(donorData.amount),
      email: String(donorData.email || "").trim(),
      phone: String(donorData.phone || "").trim(),
    };

    const nextSession = {
      templeSlug: temple.slug,
      templeName: temple.name,
      templeAddress: temple.templeAddress || temple.location,
      donor: cleanDonor,
      paymentMethodId: "",
      paymentMethodLabel: "",
      demoRef: generateDemoTransactionId(),
      sessionStartedAt: now,
      sessionExpiresAt: now + PAYMENT_SESSION_SECONDS * 1000,
      status: "payment",
    };

    setStore((prev) => ({
      ...prev,
      draftByTemple: {
        ...prev.draftByTemple,
        [temple.slug]: {
          fullName: cleanDonor.fullName,
          age: String(cleanDonor.age),
          address: cleanDonor.address,
          amount: String(cleanDonor.amount),
          email: cleanDonor.email,
          phone: cleanDonor.phone,
        },
      },
      activeSession: nextSession,
    }));

    return nextSession;
  }, []);

  const selectPaymentMethod = useCallback((methodId, methodLabel) => {
    setStore((prev) => {
      if (!prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: {
          ...prev.activeSession,
          paymentMethodId: methodId,
          paymentMethodLabel: methodLabel,
        },
      };
    });
  }, []);

  const proceedToConfirmation = useCallback(() => {
    setStore((prev) => {
      if (!prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: {
          ...prev.activeSession,
          status: "confirm",
        },
      };
    });
  }, []);

  const backToPaymentMethods = useCallback(() => {
    setStore((prev) => {
      if (!prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: {
          ...prev.activeSession,
          status: "payment",
        },
      };
    });
  }, []);

  const markSessionExpired = useCallback(() => {
    setStore((prev) => {
      if (!prev.activeSession || prev.activeSession.status === "expired") {
        return prev;
      }
      return {
        ...prev,
        activeSession: {
          ...prev.activeSession,
          status: "expired",
        },
      };
    });
  }, []);

  const retryPaymentSession = useCallback(() => {
    const now = Date.now();
    setStore((prev) => {
      if (!prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: {
          ...prev.activeSession,
          demoRef: generateDemoTransactionId(),
          sessionStartedAt: now,
          sessionExpiresAt: now + PAYMENT_SESSION_SECONDS * 1000,
          status: "payment",
        },
      };
    });
  }, []);

  const cancelActivePayment = useCallback(() => {
    setStore((prev) => {
      if (!prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: {
          ...prev.activeSession,
          status: "cancelled",
        },
      };
    });
  }, []);

  const completeDemoPayment = useCallback(
    (enteredCode) => {
      const active = store.activeSession;
      if (!active) {
        return { ok: false, reason: "no_session" };
      }

      if (active.status === "expired" || Date.now() > active.sessionExpiresAt) {
        markSessionExpired();
        return { ok: false, reason: "expired" };
      }

      if (active.status === "cancelled") {
        return { ok: false, reason: "cancelled" };
      }

      if (!active.paymentMethodId) {
        return { ok: false, reason: "no_method" };
      }

      if (String(enteredCode || "").trim() !== DEMO_CONFIRMATION_CODE) {
        return { ok: false, reason: "invalid_code" };
      }

      const now = new Date();
      const transactionDate = now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      const transactionTime = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });

      const nextSequence = (store.receiptSequence || 0) + 1;
      const receiptNumber = formatReceiptNumber(nextSequence);

      const transaction = {
        transactionId: active.demoRef || generateDemoTransactionId(),
        receiptNumber,
        templeId: active.templeSlug,
        templeSlug: active.templeSlug,
        templeName: active.templeName,
        templeAddress: active.templeAddress,
        donorName: active.donor.fullName,
        donorAge: active.donor.age,
        donorAddress: active.donor.address,
        donorEmail: active.donor.email,
        donorPhone: active.donor.phone,
        amount: active.donor.amount,
        paymentMethod: active.paymentMethodLabel,
        transactionDate,
        transactionTime,
        status: "DEMO SUCCESSFUL",
        createdAtIso: now.toISOString(),
      };

      setStore((prev) => {
        const nextDrafts = { ...prev.draftByTemple };
        delete nextDrafts[active.templeSlug];
        return {
          ...prev,
          receiptSequence: nextSequence,
          draftByTemple: nextDrafts,
          activeSession: null,
          completedTransactions: [transaction, ...(prev.completedTransactions || [])],
        };
      });

      return { ok: true, transaction };
    },
    [store.activeSession, store.receiptSequence, markSessionExpired]
  );

  const findCompletedTransaction = useCallback(
    (templeSlug, txId) => {
      const list = store.completedTransactions || [];
      if (txId) {
        const exact = list.find(
          (item) =>
            item.transactionId === txId &&
            (!templeSlug || item.templeSlug === templeSlug)
        );
        if (exact) return exact;
      }
      if (templeSlug) {
        return list.find((item) => item.templeSlug === templeSlug) || null;
      }
      return list[0] || null;
    },
    [store.completedTransactions]
  );

  const value = useMemo(
    () => ({
      activeSession: store.activeSession,
      completedTransactions: store.completedTransactions,
      getDraftForTemple,
      updateDraftForTemple,
      startPaymentSession,
      selectPaymentMethod,
      proceedToConfirmation,
      backToPaymentMethods,
      markSessionExpired,
      retryPaymentSession,
      cancelActivePayment,
      completeDemoPayment,
      findCompletedTransaction,
    }),
    [
      store.activeSession,
      store.completedTransactions,
      getDraftForTemple,
      updateDraftForTemple,
      startPaymentSession,
      selectPaymentMethod,
      proceedToConfirmation,
      backToPaymentMethods,
      markSessionExpired,
      retryPaymentSession,
      cancelActivePayment,
      completeDemoPayment,
      findCompletedTransaction,
    ]
  );

  return <DonationContext.Provider value={value}>{children}</DonationContext.Provider>;
}
