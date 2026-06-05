const toCamel = (s: string) => s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());

export function mapRow<T extends Record<string, unknown>>(row: Record<string, unknown>): T {
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(row)) {
    result[toCamel(key)] = row[key];
  }
  return result as T;
}

export function mapRows<T extends Record<string, unknown>>(rows: Record<string, unknown>[]): T[] {
  return rows.map(mapRow<T>);
}
