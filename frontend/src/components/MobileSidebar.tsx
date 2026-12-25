import { useEffect, useRef } from "react";
import { X } from "lucide-react";

import Sidebar from "./Sidebar";

interface IMobileSidebarProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

// Das native <dialog> bringt mit showModal() mit, was ein Overlay braucht:
// der Fokus bleibt im Panel, Escape schliesst, der Rest der Seite ist gesperrt.
export default function MobileSidebar({ open, onOpenChange }: IMobileSidebarProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    // React-State -> Dialog: oeffnen bzw. schliessen, wenn sich open aendert
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    // Die Seite dahinter soll nicht mitscrollen, solange das Panel offen ist
    useEffect(() => {
        if (!open) return;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    // Ein Klick auf den abgedunkelten Hintergrund trifft das <dialog> selbst,
    // ein Klick ins Panel trifft eines seiner Kinder.
    function handleBackdropClick(e: React.MouseEvent<HTMLDialogElement>) {
        if (e.target === dialogRef.current) {
            onOpenChange(false);
        }
    }

    return (
        <dialog
            ref={dialogRef}
            aria-label="Navigation"
            // Dialog -> React-State: feuert auch, wenn der Browser per Escape schliesst
            onClose={() => onOpenChange(false)}
            onClick={handleBackdropClick}
            className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-72 max-w-[85vw] bg-white p-0 shadow-lg transition-transform duration-200 backdrop:bg-black/40 starting:open:-translate-x-full">
            <div className="flex h-full flex-col overflow-y-auto">
                <div className="flex items-center justify-between border-b border-slate-200 py-2 pr-2 pl-6">
                    <span className="text-base font-bold text-slate-800">Navigation</span>
                    <button
                        type="button"
                        onClick={() => onOpenChange(false)}
                        aria-label="Seitenleiste schließen"
                        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md text-slate-600 hover:bg-slate-100">
                        <X size={20} aria-hidden="true" />
                    </button>
                </div>
                <Sidebar onNavigate={() => onOpenChange(false)} />
            </div>
        </dialog>
    );
}
