import { Check, Inbox, Trash2, Undo2 } from "lucide-react";
import type { BookingRequest } from "../backend";
import {
  useDeleteBookingRequest,
  useListBookingRequests,
  useSetBookingRequestHandled,
} from "../hooks/useQueries";

function formatDate(createdAt: bigint): string {
  return new Date(Number(createdAt / 1_000_000n)).toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function RequestCard({ request }: { request: BookingRequest }) {
  const setHandled = useSetBookingRequestHandled();
  const deleteRequest = useDeleteBookingRequest();

  return (
    <li
      data-ocid={`admininbox.item.${request.id.toString()}`}
      className={`rounded-sm border p-6 ${
        request.handled
          ? "border-border bg-muted/40 opacity-70"
          : "border-accent/50 bg-card"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold">{request.name}</h3>
          <p className="text-sm text-muted-foreground">{request.contact}</p>
        </div>
        <span className="text-xs text-muted-foreground">
          {formatDate(request.createdAt)}
        </span>
      </div>
      {request.message && (
        <p className="mt-4 text-sm leading-relaxed">{request.message}</p>
      )}
      <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-sm font-semibold">
        <button
          type="button"
          onClick={() =>
            setHandled.mutate({ id: request.id, handled: !request.handled })
          }
          disabled={setHandled.isPending}
          data-ocid={`admininbox.toggle_handled.${request.id.toString()}`}
          className="flex items-center gap-1.5 text-accent hover:opacity-80 disabled:opacity-50"
        >
          {request.handled ? (
            <>
              <Undo2 className="h-4 w-4" /> Tandai baru
            </>
          ) : (
            <>
              <Check className="h-4 w-4" /> Tandai selesai
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => deleteRequest.mutate(request.id)}
          disabled={deleteRequest.isPending}
          data-ocid={`admininbox.delete.${request.id.toString()}`}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-destructive disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4" /> Hapus
        </button>
      </div>
    </li>
  );
}

export default function AdminInbox() {
  const { data: requests = [], isPending } = useListBookingRequests(true);

  const sorted = [...requests].sort((a, b) => {
    if (a.handled !== b.handled) return a.handled ? 1 : -1;
    return Number(b.id - a.id);
  });

  return (
    <main className="container max-w-3xl py-12">
      <h1 className="font-display text-3xl font-semibold tracking-tight">
        Kotak Masuk Konsultasi
      </h1>
      <p className="mt-2 text-muted-foreground">
        Permintaan konsultasi yang dikirim melalui situs. Hubungi klien melalui
        telepon atau email, lalu tandai sebagai selesai.
      </p>
      {isPending ? (
        <div
          className="mt-10 flex justify-center"
          data-ocid="admininbox.loading_state"
        >
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-accent" />
        </div>
      ) : sorted.length === 0 ? (
        <div
          data-ocid="admininbox.empty_state"
          className="mt-10 flex flex-col items-center rounded-sm border border-dashed border-border p-12 text-center text-muted-foreground"
        >
          <Inbox className="h-10 w-10 text-accent" />
          <p className="mt-4 font-medium">Belum ada permintaan konsultasi</p>
          <p className="mt-1 text-sm">
            Permintaan baru dari situs akan muncul di sini.
          </p>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {sorted.map((request) => (
            <RequestCard key={request.id.toString()} request={request} />
          ))}
        </ul>
      )}
    </main>
  );
}
