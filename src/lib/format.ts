export const USD_TO_IDR = 16000;

// Format thousands manually (not Intl) so server/client output is byte-identical, avoiding hydration mismatch.
export function formatIDR(usd: number): string {
  const idr = Math.round(usd * USD_TO_IDR);
  const grouped = idr.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp${grouped}`;
}
