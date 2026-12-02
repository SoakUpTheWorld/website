export function money(n: number): string {
  return `$${n.toFixed(2).replace(/\.00$/, "")}`;
}

export function newId(): string {
  return Math.random().toString(36).slice(2, 10);
}
