import { inventoryItems } from '../data';

export default function InventoryView() {
    const critical = inventoryItems.filter(i => i.status === 'critical').length;
    const low = inventoryItems.filter(i => i.status === 'low').length;
    const ok = inventoryItems.filter(i => i.status === 'ok').length;

    return (
        <section className="flex-1 flex flex-col min-h-0 overflow-y-auto pr-1">
            <div className="flex items-center justify-between mb-5">
                <h1 className="text-2xl font-bold text-[var(--color-text)]">Inventory Alerts</h1>
                <button className="h-10 px-4 rounded-xl border border-[var(--color-border)] text-sm font-medium text-[var(--color-text-secondary)] hover:bg-gray-50 active:scale-95 transition-all flex items-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
                    </svg>
                    Refresh
                </button>
            </div>

            {/* Summary Badges */}
            <div className="flex gap-4 mb-5">
                <div className="flex-1 bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round">
                            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><path d="M12 9v4" /><path d="M12 17h.01" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-red-600">{critical}</p>
                        <p className="text-sm text-red-500 font-medium">Critical</p>
                    </div>
                </div>
                <div className="flex-1 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round">
                            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><path d="M12 9v4" /><path d="M12 17h.01" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-amber-600">{low}</p>
                        <p className="text-sm text-amber-500 font-medium">Low Stock</p>
                    </div>
                </div>
                <div className="flex-1 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-emerald-600">{ok}</p>
                        <p className="text-sm text-emerald-500 font-medium">In Stock</p>
                    </div>
                </div>
            </div>

            {/* Inventory Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 pb-2">
                {inventoryItems.map((item) => {
                    const percent = (item.stock / item.maxStock) * 100;
                    const statusColors = {
                        critical: { bg: 'bg-red-50', border: 'border-red-200', bar: 'bg-red-500', text: 'text-red-600', badge: 'bg-red-100 text-red-700' },
                        low: { bg: 'bg-amber-50', border: 'border-amber-200', bar: 'bg-amber-500', text: 'text-amber-600', badge: 'bg-amber-100 text-amber-700' },
                        ok: { bg: 'bg-white', border: 'border-[var(--color-border)]', bar: 'bg-emerald-500', text: 'text-emerald-600', badge: 'bg-emerald-100 text-emerald-700' },
                    };
                    const c = statusColors[item.status];

                    return (
                        <div
                            key={item.id}
                            className={`${c.bg} ${c.border} border rounded-2xl p-4 hover:shadow-md transition-shadow`}
                            style={{ animation: 'slideUp 0.3s ease forwards' }}
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <p className="text-sm font-bold text-[var(--color-text)]">{item.name}</p>
                                    <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{item.category}</p>
                                </div>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase ${c.badge}`}>
                                    {item.status}
                                </span>
                            </div>
                            <div className="flex items-end justify-between mb-2">
                                <span className={`text-2xl font-bold ${c.text}`}>{item.stock}</span>
                                <span className="text-xs text-[var(--color-text-secondary)]">/ {item.maxStock} {item.unit}</span>
                            </div>
                            <div className="w-full h-2 bg-black/5 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${c.bar} rounded-full transition-all duration-700`}
                                    style={{ width: `${percent}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
