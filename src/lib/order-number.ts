export function formatOrderNumber(id: number): string {
  return `TS${(10000 + id).toString()}`;
}
