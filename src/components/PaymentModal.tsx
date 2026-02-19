interface PaymentModalProps {
    show: boolean;
    total: number;
    method: 'cash' | 'card' | 'qr';
    onClose: () => void;
}

export default function PaymentModal({ show, total, method, onClose }: PaymentModalProps) {
    if (!show) return null;

    const methodLabels = { cash: 'Cash', card: 'Card', qr: 'QR Code' };

    return (
        <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center"
            style={{ animation: 'fadeIn 0.2s ease' }}
            onClick={onClose}
        >
            <div
                className="bg-white rounded-3xl p-8 w-[380px] text-center shadow-2xl"
                style={{ animation: 'scaleIn 0.3s ease' }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Success icon */}
                <div className="w-20 h-20 mx-auto rounded-full bg-emerald-50 flex items-center justify-center mb-5 relative">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <div className="absolute inset-0 rounded-full border-2 border-emerald-300 animate-ping opacity-20" />
                </div>

                <h2 className="text-xl font-bold text-[var(--color-text)] mb-2">Payment Successful!</h2>
                <p className="text-3xl font-extrabold text-[var(--color-primary)] mb-1">${total.toFixed(2)}</p>
                <p className="text-sm text-[var(--color-text-secondary)] mb-6">Paid via {methodLabels[method]}</p>

                <div className="flex gap-3">
                    <button className="flex-1 h-12 rounded-xl border border-[var(--color-border)] text-sm font-semibold text-[var(--color-text-secondary)] hover:bg-gray-50 active:scale-95 transition-all">
                        Print Receipt
                    </button>
                    <button
                        onClick={onClose}
                        className="flex-1 h-12 rounded-xl bg-[var(--color-primary)] text-white text-sm font-semibold hover:brightness-110 active:scale-95 transition-all shadow-md shadow-[var(--color-primary)]/25"
                    >
                        New Order
                    </button>
                </div>
            </div>
        </div>
    );
}
