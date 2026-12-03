/** @returns A date "2026-12-08" written the Swiss way: "08.12.2026". */
export function formatDate(iso: string | undefined): string {
  if (!iso) return "";

  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
}

/** @returns A price in CHF: "1'234.50". */
export function formatPrice(price: number): string {
  const [whole, cents] = price.toFixed(2).split(".");
  return `CHF ${whole.replace(/\B(?=(\d{3})+(?!\d))/g, "'")}.${cents}`;
}

/** @returns The URL, or `null` if it's not valid. A missing protocol is added. */
export function parseUrl(url: string): URL | null {
  try {
    return new URL(/^https?:\/\//.test(url) ? url : `https://${url}`);
  } catch {
    return null;
  }
}
