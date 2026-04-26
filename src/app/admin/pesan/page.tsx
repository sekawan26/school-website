import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card, EmptyState } from "@/components/admin/UI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { formatDateTime } from "@/lib/utils";
import { toggleMessageRead, deleteMessage } from "./actions";

export const metadata = { title: "Pesan Masuk" };

export default async function AdminMessagesPage() {
  const items = await prisma.message.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminPageHeader title="Pesan Masuk" subtitle={`${items.filter((m) => !m.read).length} pesan belum dibaca`} />
      {items.length === 0 ? (
        <Card><EmptyState message="Belum ada pesan." /></Card>
      ) : (
        <div className="space-y-3">
          {items.map((m) => (
            <Card key={m.id} className={m.read ? "opacity-80" : "border-green-300"}>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-slate-900">{m.subject}</h3>
                    {!m.read && <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">Baru</span>}
                  </div>
                  <div className="text-sm text-slate-600 mt-1">
                    Dari: <span className="font-medium">{m.name}</span> &lt;{m.email}&gt;
                  </div>
                  <p className="text-slate-700 mt-3 whitespace-pre-wrap">{m.content}</p>
                  <div className="text-xs text-slate-400 mt-3">{formatDateTime(m.createdAt)}</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <form action={toggleMessageRead}>
                    <input type="hidden" name="id" value={m.id} />
                    <button type="submit" className="text-xs text-green-700 hover:underline">
                      {m.read ? "Tandai belum dibaca" : "Tandai sudah dibaca"}
                    </button>
                  </form>
                  <DeleteButton id={m.id} action={deleteMessage} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
