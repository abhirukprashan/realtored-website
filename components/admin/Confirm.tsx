"use client";

/** A delete button that asks first. */
export default function Confirm({ action, ask, children }: { action: () => Promise<void>; ask: string; children: React.ReactNode }) {
  return <form action={action} onSubmit={(e) => { if (!confirm(ask)) e.preventDefault(); }}><button className="t-sm min-h-11 px-1 text-[#b3261e] underline">{children}</button></form>;
}
