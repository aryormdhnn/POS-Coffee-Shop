import { useState } from 'react';
import type { Order, OrderStatus } from '../types';

interface OrderQueueViewProps {
    orders: Order[];
    onUpdateStatus: (orderId: string, newStatus: OrderStatus) => void;
}

export default function OrderQueueView({ orders, onUpdateStatus }: OrderQueueViewProps) {
    const [filter, setFilter] = useState<'all' | OrderStatus>('all');

    const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

    const statusConfig: Record<OrderStatus, { bg: string; text: string; dot: string; label: string }> = {
        pending: { bg: 'bg-amber-50 border-amber-200', text: 'text-amber-700', dot: 'bg-amber-500', label: 'Pending' },
        preparing: { bg: 'bg-blue-50 border-blue-200', text: 'text-blue-700', dot: 'bg-blue-500', label: 'Preparing' },
        ready: { bg: 'bg-emerald-50 border-emerald-200', text: 'text-emerald-700', dot: 'bg-emerald-500', label: 'Ready' },
        completed: { bg: 'bg-gray-50 border-gray-200', text: 'text-gray-500', dot: 'bg-gray-400', label: 'Completed' },
        cancelled: { bg: 'bg-red-50 border-red-200', text: 'text-red-600', dot: 'bg-red-500', label: 'Cancelled' },
    };

    const nextStatus: Partial<Record<OrderStatus, OrderStatus>> = {
        pending: 'preparing',
        preparing: 'ready',
        ready: 'completed',
    };

    const nextLabel: Partial<Record<OrderStatus, string>> = {
        pending: 'Start Making',
        preparing: 'Mark Ready',
        ready: 'Complete',
    };

    const pendingCount = orders.filter(o => o.status === 'pending').length;
    const preparingCount = orders.filter(o => o.status === 'preparing').length;
    const readyCount = orders.filter(o => o.status === 'ready').length;

    return (
        <section className="flex-1 flex flex-col min-h-0 overflow-y-auto pr-1">
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text)]">Order Queue</h1>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">Barista Screen</p>
                </div>
                <div className="flex gap-2">
                    {(['all', 'pending', 'preparing', 'ready'] as const).map((f) => (
                        <button key={f} onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all
                ${filter === f ? 'bg-amber-700 text-white shadow-md shadow-amber-700/25' : 'bg-white text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:bg-gray-50'}`}>
                            {f === 'all' ? 'All' : f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-5">
                {[
                    { label: 'Pending', count: pendingCount, color: 'amber', emoji: '⏳' },
                    { label: 'Preparing', count: preparingCount, color: 'blue', emoji: '☕' },
                    { label: 'Ready', count: readyCount, color: 'emerald', emoji: '✅' },
                ].map(({ label, count, color, emoji }) => (
                    <div key={label} className={`bg-${color}-50 border border-${color}-200 rounded-2xl p-4 flex items-center gap-3`}>
                        <span className="text-3xl">{emoji}</span>
                        <div>
                            <p className={`text-3xl font-bold text-${color}-700`}>{count}</p>
                            <p className={`text-sm text-${color}-600 font-medium`}>{label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Order Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pb-2">
                {filtered.map((order) => {
                    const config = statusConfig[order.status];
                    const next = nextStatus[order.status];
                    return (
                        <div key={order.id} className={`${config.bg} border rounded-2xl p-4 transition-all hover:shadow-md`} style={{ animation: 'slideUp 0.3s ease forwards' }}>
                            {/* Card Header */}
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-lg font-bold text-[var(--color-text)]">{order.id}</span>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase ${config.text} ${config.bg}`}>
                                        <span className={`inline-block w-1.5 h-1.5 rounded-full ${config.dot} mr-1`} />
                                        {config.label}
                                    </span>
                                </div>
                                <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${order.orderType === 'dine-in' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                                    {order.orderType === 'dine-in' ? '🍽️ Dine-in' : '🥡 Takeaway'}
                                </span>
                            </div>

                            {/* Customer & Time */}
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-xs font-bold text-amber-800">
                                        {order.customerName.charAt(0)}
                                    </div>
                                    <span className="text-sm font-semibold text-[var(--color-text)]">{order.customerName}</span>
                                </div>
                                <span className="text-xs text-[var(--color-text-secondary)]">⏰ {order.createdAt}</span>
                            </div>

                            {/* Notes */}
                            {order.notes && (
                                <p className="text-xs text-amber-700 bg-amber-100/50 px-2 py-1 rounded-lg mb-3 italic">📝 {order.notes}</p>
                            )}

                            {/* Total */}
                            <div className="flex items-center justify-between mb-3 pt-2 border-t border-black/5">
                                <span className="text-sm text-[var(--color-text-secondary)]">Total</span>
                                <span className="text-lg font-bold text-[var(--color-text)]">${order.total.toFixed(2)}</span>
                            </div>

                            {/* Action */}
                            {next && (
                                <button onClick={() => onUpdateStatus(order.id, next)}
                                    className={`w-full h-10 rounded-xl font-semibold text-sm text-white transition-all active:scale-95 shadow-md
                    ${next === 'preparing' ? 'bg-blue-600 shadow-blue-600/25 hover:bg-blue-700' : next === 'ready' ? 'bg-emerald-600 shadow-emerald-600/25 hover:bg-emerald-700' : 'bg-gray-600 shadow-gray-600/25 hover:bg-gray-700'}`}>
                                    {nextLabel[order.status]}
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>

            {filtered.length === 0 && (
                <div className="flex flex-col items-center justify-center py-16 text-[var(--color-text-secondary)]">
                    <span className="text-5xl mb-3">☕</span>
                    <p className="text-lg font-medium">No orders in queue</p>
                    <p className="text-sm">New orders will appear here</p>
                </div>
            )}
        </section>
    );
}
