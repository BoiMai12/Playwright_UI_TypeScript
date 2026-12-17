import { randomInt } from "node:crypto";
import path from "node:path";

const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyz';
/** short unique string, afe for parallel runs */
export const uid = (length = 3): string =>
  Array.from({ length }, () => ALPHABET[randomInt(0, ALPHABET.length)]).join('');

const TEST_DATA_DIR = path.resolve(__dirname, '../../test-data/Images')

export function testFile(fileName: string): string{
  return path.join(TEST_DATA_DIR, fileName);
}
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

