/**
 * Shape guards shared by the screen and navigation layout validators. A wrong shape throws
 * `UNREADABLE`; the validator catches it and returns the single "unreadable" issue.
 */

/** Thrown the moment the document is found unreadable. */
export const UNREADABLE = Symbol('unreadable');

export type JsonObject = Record<string, unknown>;

export function isObject(value: unknown): value is JsonObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function requireObject(value: unknown): JsonObject {
  if (!isObject(value)) throw UNREADABLE;
  return value;
}

export function requireArray(obj: JsonObject, name: string): unknown[] {
  const value = obj[name];
  if (!Array.isArray(value)) throw UNREADABLE;
  return value;
}

export function optString(obj: JsonObject, name: string): string | null {
  const value = obj[name];
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') throw UNREADABLE;
  return value;
}

export function optBool(obj: JsonObject, name: string): boolean {
  const value = obj[name];
  if (value === undefined || value === null) return false;
  if (typeof value !== 'boolean') throw UNREADABLE;
  return value;
}
