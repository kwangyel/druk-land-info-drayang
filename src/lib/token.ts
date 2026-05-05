export function generateSaleToken() {
  return `BH-${Math.random().toString(36).substring(2, 11).toUpperCase()}`;
}
