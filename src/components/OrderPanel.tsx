import type { CartItem, OrderType } from '../types';

interface OrderPanelProps {
    cart: CartItem[];
    orderType: OrderType;
    onOrderTypeChange: (type: OrderType) => void;
    onUpdateQty: (cartItemId: string, delta: number) => void;
    onClear: () => void;
    onPay: (method: 'cash' | 'card' | 'qr' | 'ewallet') => void;
    orderNumber: string;
    customerName: string;
    onCustomerNameChange: (name: string) => void;
}

export default function OrderPanel({ cart, orderType, onOrderTypeChange, onUpdateQty, onClear, onPay, orderNumber, customerName, onCustomerNameChange }: OrderPanelProps) {
    const subtotal = cart.reduce((sum, item) => sum + item.totalPrice * item.quantity, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    const formatCustomization = (item: CartItem) => {
        if (!item.customization) return null;
        const c = item.customization;
        const parts: string[] = [];
        parts.push(c.size.charAt(0).toUpperCase() + c.size.slice(1));
        if (c.sugar !== 'normal') parts.push(`Sugar: ${c.sugar}`);
        if (c.ice !== 'normal') parts.push(c.ice === 'none' ? 'Hot' : `Ice: ${c.ice}`);
        if (c.toppings.length > 0) parts.push(c.toppings.join(', '));
        return parts.join(' · ');
    };

    return (
        <aside className="w-[340px] bg-white border-l border-[var(--color-border)] flex flex-col shrink-0 h-full">
            {/* Header */}
            <div className="px-5 py-3 border-b border-[var(--color-border)]">
                <div className="flex items-center justify-between mb-3">
                    <h2 className="text-lg font-bold text-[var(--color-text)]">Order</h2>
                    <span className="text-xs font-mono text-[var(--color-text-secondary)] bg-[var(--color-bg)] px-2.5 py-1 rounded-lg">{orderNumber}</span>
                </div>
                {/* Customer name */}
                <input
                    type="text" value={customerName} onChange={(e) => onCustomerNameChange(e.target.value)}
                    placeholder="Customer name..."
                    className="w-full h-9 px-3 rounded-lg border border-[var(--color-border)] text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600"
                />
                {/* Dine-in / Takeaway */}
                <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => onOrderTypeChange('dine-in')}
                        className={`h-9 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5
              ${orderType === 'dine-in' ? 'bg-amber-700 text-white shadow-md' : 'bg-[var(--color-bg)] text-[var(--color-text-secondary)] border border-[var(--color-border)]'}`}>
                        🍽️ Dine-in
                    </button>
                    <button onClick={() => onOrderTypeChange('takeaway')}
                        className={`h-9 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5
              ${orderType === 'takeaway' ? 'bg-amber-700 text-white shadow-md' : 'bg-[var(--color-bg)] text-[var(--color-text-secondary)] border border-[var(--color-border)]'}`}>
                        🥡 Takeaway
                    </button>
                </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-4 py-3">
                {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-[var(--color-text-secondary)] opacity-50">
                        <span className="text-5xl mb-3">☕</span>
                        <p className="font-medium text-sm">No items yet</p>
                        <p className="text-xs mt-1">Tap menu items to add them</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-2">
                        {cart.map((item) => (
                            <div key={item.id} className="p-3 rounded-xl bg-[var(--color-bg)] hover:bg-gray-100 transition-colors" style={{ animation: 'slideUp 0.25s ease forwards' }}>
                                <div className="flex items-start gap-2.5">
                                    <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-[var(--color-text)] truncate">{item.product.name}</p>
                                        {item.customization && (
                                            <p className="text-[11px] text-amber-700 mt-0.5 leading-tight">{formatCustomization(item)}</p>
                                        )}
                                        {item.notes && (
                                            <p className="text-[11px] text-[var(--color-text-secondary)] italic mt-0.5">"{item.notes}"</p>
                                        )}
                                    </div>
                                    <span className="text-sm font-bold text-[var(--color-text)] shrink-0">${(item.totalPrice * item.quantity).toFixed(2)}</span>
                                </div>
                                <div className="flex items-center justify-end gap-1.5 mt-2">
                                    <button onClick={() => onUpdateQty(item.id, -1)}
                                        className="w-7 h-7 rounded-lg bg-white border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:border-[var(--color-danger)] hover:text-[var(--color-danger)] active:scale-90 transition-all">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14" /></svg>
                                    </button>
                                    <span className="w-7 text-center font-bold text-sm">{item.quantity}</span>
                                    <button onClick={() => onUpdateQty(item.id, 1)}
                                        className="w-7 h-7 rounded-lg bg-white border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:border-amber-600 hover:text-amber-600 active:scale-90 transition-all">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14" /></svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Totals */}
            <div className="px-5 py-3 border-t border-[var(--color-border)] bg-[var(--color-bg)]/50">
                <div className="flex justify-between text-sm text-[var(--color-text-secondary)] mb-1"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm text-[var(--color-text-secondary)] mb-2"><span>Tax (10%)</span><span>${tax.toFixed(2)}</span></div>
                <div className="h-px bg-[var(--color-border)] mb-2" />
                <div className="flex justify-between text-xl font-bold text-[var(--color-text)]"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>

            {/* Actions */}
            <div className="px-5 py-3 border-t border-[var(--color-border)]">
                <div className="flex gap-2 mb-3">
                    <button onClick={onClear} className="flex-1 h-9 rounded-xl border border-[var(--color-border)] text-xs font-medium text-[var(--color-danger)] hover:bg-red-50 active:scale-95 transition-all flex items-center justify-center gap-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                        Clear
                    </button>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                    {[
                        { method: 'cash' as const, label: 'Cash', color: 'bg-emerald-600 shadow-emerald-600/25', icon: '💵' },
                        { method: 'card' as const, label: 'Card', color: 'bg-blue-600 shadow-blue-600/25', icon: '💳' },
                        { method: 'qr' as const, label: 'QR', color: 'bg-purple-600 shadow-purple-600/25', icon: '📱' },
                        { method: 'ewallet' as const, label: 'E-Wallet', color: 'bg-orange-500 shadow-orange-500/25', icon: '📲' },
                    ].map(({ method, label, color, icon }) => (
                        <button key={method} onClick={() => onPay(method)} disabled={cart.length === 0}
                            className={`h-12 rounded-xl ${color} text-white font-semibold text-xs hover:brightness-110 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex flex-col items-center justify-center gap-0.5 shadow-md`}>
                            <span className="text-sm">{icon}</span>
                            <span>{label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </aside>
    );
}
