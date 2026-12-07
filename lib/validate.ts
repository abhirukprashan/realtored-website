/** Accepts an email or a 10-digit US phone number. Returns a message when it is neither. */
export function contactError(v: string) {
  if (v.includes("@")) return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter a full email, like you@example.com.";
  const d = v.replace(/\D/g, "");
  return d.length === 10 || (d.length === 11 && d[0] === "1") ? "" : "Enter an email, or a 10-digit phone number like 925-555-0100.";
}
