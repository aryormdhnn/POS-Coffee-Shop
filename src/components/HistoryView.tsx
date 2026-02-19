import { useState } from 'react';
import { transactions } from '../data';

export default function HistoryView() {
    const [statusFilter, setStatusFilter] = useState('all');
    const [paymentFilter, setPaymentFilter] = useState('all');

    const filtered = transactions.filter((t) => {
        const matchStatus = statusFilter === 'all' || t.status === statusFilter;
        const matchPayment = paymentFilter === 'all' || t.payment === paymentFilter;
        return matchStatus && matchPayment;
    });

    const statusStyles: Record<string, string> = {
        completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        refunded: 'bg-red-50 text-red-600 border-red-200',
        pending: 'bg-amber-50 text-amber-700 border-amber-200',
    };

    const paymentIcons: Record<string, JSX.Element> = {
        cash: (
            <span className="flex items-center gap-1.5 text-emerald-600">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" /><circle cx="12" cy="12" r="3" /></svg>
                Cash
            </span>
        ),
        card: (
            <span className="flex items-center gap-1.5 text-blue-600">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" /><path d="M1 10h22" /></svg>
                Card
            </span>
        ),
        qr: (
            <span className="flex items-center gap-1.5 text-purple-600">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="8" height="8" rx="1" /><rect x="14" y="2" width="8" height="8" rx="1" /><rect x="2" y="14" width="8" height="8" rx="1" /></svg>
                QR
            </span>
        ),
    };

    return (
        <section className="flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <h1 className="text-2xl font-bold text-[var(--color-text)]">Transaction History</h1>
                <div className="flex gap-2">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="h-10 px-3 rounded-xl border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] cursor-pointer"
                    >
                        <option value="all">All Status</option>
                        <option value="completed">Completed</option>
                        <option value="refunded">Refunded</option>
                        <option value="pending">Pending</option>
                    </select>
                    <select
                        value={paymentFilter}
                        onChange={(e) => setPaymentFilter(e.target.value)}
                        className="h-10 px-3 rounded-xl border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 focus:border-[var(--color-primary)] cursor-pointer"
                    >
                        <option value="all">All Payments</option>
                        <option value="cash">Cash</option>
                        <option value="card">Card</option>
                        <option value="qr">QR Code</option>
                    </select>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-white rounded-2xl border border-[var(--color-border)]">
                <table className="w-full">
                    <thead className="sticky top-0 bg-[var(--color-bg)] z-10">
                        <tr>
                            <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Order ID</th>
                            <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Time</th>
                            <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Items</th>
                            <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Payment</th>
                            <th className="text-right text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Total</th>
                            <th className="text-center text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((txn) => (
                            <tr key={txn.id} className="border-t border-[var(--color-border)] hover:bg-[var(--color-bg)]/50 transition-colors">
                                <td className="px-5 py-3.5 text-sm font-semibold text-[var(--color-primary)]">{txn.id}</td>
                                <td className="px-5 py-3.5 text-sm text-[var(--color-text-secondary)]">{txn.time}</td>
                                <td className="px-5 py-3.5">
                                    <p className="text-sm text-[var(--color-text)] truncate max-w-[200px]">{txn.items}</p>
                                    <p className="text-xs text-[var(--color-text-secondary)]">{txn.itemCount} item{txn.itemCount > 1 ? 's' : ''}</p>
                                </td>
                                <td className="px-5 py-3.5 text-sm font-medium">{paymentIcons[txn.payment]}</td>
                                <td className="px-5 py-3.5 text-sm font-bold text-[var(--color-text)] text-right">${txn.total.toFixed(2)}</td>
                                <td className="px-5 py-3.5 text-center">
                                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border capitalize ${statusStyles[txn.status]}`}>
                                        {txn.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {filtered.length === 0 && (
                            <tr>
                                <td colSpan={6} className="text-center py-12 text-[var(--color-text-secondary)]">
                                    No transactions match your filters
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
