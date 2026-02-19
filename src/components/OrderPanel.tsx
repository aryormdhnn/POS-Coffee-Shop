import type { CartItem } from '../types';

interface OrderPanelProps {
    cart: CartItem[];
    onUpdateQty: (productId: string, delta: number) => void;
    onClear: () => void;
    onPay: (method: 'cash' | 'card' | 'qr') => void;
    orderNumber: string;
}

export default function OrderPanel({ cart, onUpdateQty, onClear, onPay, orderNumber }: OrderPanelProps) {
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    return (
        <aside className="w-[340px] bg-white border-l border-[var(--color-border)] flex flex-col shrink-0 h-full">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)]">
                <h2 className="text-lg font-bold text-[var(--color-text)]">Current Order</h2>
                <span className="text-xs font-mono text-[var(--color-text-secondary)] bg-[var(--color-bg)] px-2.5 py-1 rounded-lg">
                    {orderNumber}
                </span>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-5 py-3">
                {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-[var(--color-text-secondary)] opacity-50">
                        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="mb-3">
                            <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" />
                            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                        </svg>
                        <p className="font-medium text-sm">No items yet</p>
                        <p className="text-xs mt-1">Tap products to add them</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-2">
                        {cart.map((item) => (
                            <div
                                key={item.product.id}
                                className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-bg)] hover:bg-gray-100 transition-colors"
                                style={{ animation: 'slideUp 0.25s ease forwards' }}
                            >
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                                    style={{ backgroundColor: item.product.color }}
                                >
                                    {item.product.emoji}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-[var(--color-text)] truncate">{item.product.name}</p>
                                    <p className="text-xs text-[var(--color-text-secondary)]">${item.product.price.toFixed(2)} each</p>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        onClick={() => onUpdateQty(item.product.id, -1)}
                                        className="w-7 h-7 rounded-lg bg-white border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:border-[var(--color-danger)] hover:text-[var(--color-danger)] active:scale-90 transition-all"
                                    >
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14" /></svg>
                                    </button>
                                    <span className="w-7 text-center font-bold text-sm text-[var(--color-text)]">{item.quantity}</span>
                                    <button
                                        onClick={() => onUpdateQty(item.product.id, 1)}
                                        className="w-7 h-7 rounded-lg bg-white border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] active:scale-90 transition-all"
                                    >
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14" /></svg>
                                    </button>
                                </div>
                                <span className="text-sm font-bold text-[var(--color-text)] w-14 text-right">
                                    ${(item.product.price * item.quantity).toFixed(2)}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Totals */}
            <div className="px-5 py-4 border-t border-[var(--color-border)] bg-[var(--color-bg)]/50">
                <div className="flex justify-between text-sm text-[var(--color-text-secondary)] mb-1.5">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-[var(--color-text-secondary)] mb-3">
                    <span>Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                </div>
                <div className="h-px bg-[var(--color-border)] mb-3" />
                <div className="flex justify-between text-xl font-bold text-[var(--color-text)]">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                </div>
            </div>

            {/* Actions */}
            <div className="px-5 py-4 border-t border-[var(--color-border)]">
                {/* Top row */}
                <div className="flex gap-2 mb-3">
                    <button className="flex-1 h-10 rounded-xl border border-[var(--color-border)] text-sm font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-bg)] active:scale-95 transition-all flex items-center justify-center gap-1.5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="9" r="2" /><circle cx="15" cy="15" r="2" /><path d="M7.5 16.5 16.5 7.5" /></svg>
                        Discount
                    </button>
                    <button
                        onClick={onClear}
                        className="flex-1 h-10 rounded-xl border border-[var(--color-border)] text-sm font-medium text-[var(--color-danger)] hover:bg-red-50 active:scale-95 transition-all flex items-center justify-center gap-1.5"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                        Clear
                    </button>
                </div>

                {/* Payment buttons */}
                <div className="grid grid-cols-3 gap-2">
                    <button
                        onClick={() => onPay('cash')}
                        disabled={cart.length === 0}
                        className="h-12 rounded-xl bg-[var(--color-success)] text-white font-semibold text-sm hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex flex-col items-center justify-center gap-0.5 shadow-md shadow-[var(--color-success)]/25"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" /><circle cx="12" cy="12" r="3" /></svg>
                        <span className="text-xs">Cash</span>
                    </button>
                    <button
                        onClick={() => onPay('card')}
                        disabled={cart.length === 0}
                        className="h-12 rounded-xl bg-[var(--color-primary)] text-white font-semibold text-sm hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex flex-col items-center justify-center gap-0.5 shadow-md shadow-[var(--color-primary)]/25"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" /><path d="M1 10h22" /></svg>
                        <span className="text-xs">Card</span>
                    </button>
                    <button
                        onClick={() => onPay('qr')}
                        disabled={cart.length === 0}
                        className="h-12 rounded-xl bg-purple-600 text-white font-semibold text-sm hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex flex-col items-center justify-center gap-0.5 shadow-md shadow-purple-600/25"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="8" height="8" rx="1" /><rect x="14" y="2" width="8" height="8" rx="1" /><rect x="2" y="14" width="8" height="8" rx="1" /><rect x="14" y="14" width="4" height="4" rx="0.5" /></svg>
                        <span className="text-xs">QR</span>
                    </button>
                </div>
            </div>
        </aside>
    );
}
