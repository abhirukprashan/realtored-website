import Link from "next/link";
import { notFound } from "next/navigation";
import { remove } from "@/app/admin/actions";
import Confirm from "@/components/admin/Confirm";
import ItemForm from "@/components/admin/ItemForm";
import { requireAdmin } from "@/lib/auth";
import { KINDS } from "@/lib/fields";
import { getItem, type KindName } from "@/lib/store";

export default async function Edit({ params }: { params: Promise<{ kind: string; id: string }> }) {
  await requireAdmin();
  const { kind, id } = await params;
  if (!Object.hasOwn(KINDS, kind)) notFound();
  const k = KINDS[kind], fresh = id === "new";
  const row = fresh ? null : await getItem(kind as KindName, id);
  if (!fresh && !row) notFound();
  return <div className="panel">
    <Link href={`/admin/${kind}`} className="inline-block py-2 underline">Back to {k.many.toLowerCase()}</Link>
    <h1 className="t-h2 mt-2 mb-9">{fresh ? `New ${k.one}` : String(row!.data[k.title])}</h1>
    <ItemForm kind={kind} id={fresh ? null : id} data={row?.data ?? {}} published={row?.published ?? true} />
    {!fresh && <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5"><p className="t-sm text-slate">To take it off the site but keep it, untick “Show on the site”.</p><Confirm action={remove.bind(null, kind, id)} ask={`Delete this ${k.one}? You cannot undo this.`}>Delete this {k.one}</Confirm></div>}
  </div>;
}
