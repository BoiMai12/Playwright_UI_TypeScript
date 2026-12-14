import { randomInt } from "node:crypto";

/** short unique string, afe for parallel runs */
export const uid = (length = 8): string =>
  Array.from({ length }, () => randomInt(0, 10)).join('');


/** OrangeHRM shows dates as yyyy-dd-mm (see the placeholder in your screenshot) */
export function formatDate(d: Date): string {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2,'0');
    const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${dd}-${mm}`;
}

export const randomEmployeeId = (): string => uid(10);
export function yearsFromNow(years: number): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() + years);
  return formatDate(d);
}