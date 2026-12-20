import { useContext } from "react";
import { DonationContext } from "./donationContextObject";

export function useDonation() {
  const ctx = useContext(DonationContext);
  if (!ctx) {
    throw new Error("useDonation must be used within a DonationProvider");
  }
  return ctx;
}
