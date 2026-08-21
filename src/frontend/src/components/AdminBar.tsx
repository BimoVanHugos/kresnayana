import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { ArrowLeft, Inbox, LogOut } from "lucide-react";

export default function AdminBar({
  showInbox,
  onToggleInbox,
}: {
  showInbox: boolean;
  onToggleInbox: () => void;
}) {
  const { clear } = useInternetIdentity();

  return (
    <div className="sticky top-0 z-50 bg-primary text-primary-foreground">
      <div className="container flex h-12 items-center justify-between text-sm">
        <span className="font-semibold">Masuk sebagai admin</span>
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onToggleInbox}
            data-ocid="adminbar.toggle_inbox"
            className="flex items-center gap-1.5 font-semibold hover:opacity-80"
          >
            {showInbox ? (
              <>
                <ArrowLeft className="h-4 w-4" /> Kembali ke situs
              </>
            ) : (
              <>
                <Inbox className="h-4 w-4" /> Kotak masuk konsultasi
              </>
            )}
          </button>
          <button
            type="button"
            onClick={clear}
            data-ocid="adminbar.sign_out"
            className="flex items-center gap-1.5 hover:opacity-80"
          >
            <LogOut className="h-4 w-4" /> Keluar
          </button>
        </div>
      </div>
    </div>
  );
}
