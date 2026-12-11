export function formatPEN(amount: number): string {
  return `S/${amount.toLocaleString("es-PE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}
