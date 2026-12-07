const PATHS = {
  arrow: <path d="M4 10h12M11 5l5 5-5 5" />,
  down: <path d="M5 8l5 5 5-5" />,
  search: <><circle cx="9" cy="9" r="5.5" /><path d="M13 13l4 4" /></>,
  pin: <><path d="M10 18s6-5.3 6-10a6 6 0 10-12 0c0 4.700 6 10 6 10z" /><circle cx="10" cy="8" r="2" /></>,
  check: <path d="M4 10.500l4 4 8-9" />,
  menu: <path d="M3 7h14M3 13h14" />,
  close: <path d="M5 5l10 10M15 5L5 15" />,
};
export default function Icon({ name, className = "" }: { name: keyof typeof PATHS; className?: string }) {
  return <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-5 shrink-0 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] ${className}`}>{PATHS[name]}</svg>;
}
