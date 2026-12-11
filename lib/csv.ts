/** One line of a CSV file. A leading = + - or @ gets a quote mark, so a visitor's text can never run as a spreadsheet formula. */
export const csvLine = (cells: string[]) => cells.map((c) => `"${(/^[=+\-@\t\r]/.test(c) ? `'${c}` : c).replaceAll('"', '""')}"`).join(",");
