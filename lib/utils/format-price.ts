const formatter = new Intl.NumberFormat("en-US");

export function formatPrice(price: number): string {
  return `${formatter.format(price)} IQD`;
}
