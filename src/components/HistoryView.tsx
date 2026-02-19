import { useState } from 'react';
import { transactionHistory } from '../data';

export default function HistoryView() {
    const [statusFilter, setStatusFilter] = useState('all');
    const [paymentFilter, setPaymentFilter] = useState('all');

    const filtered = transactionHistory.filter((t) => {
        const matchStatus = statusFilter === 'all' || t.status === statusFilter;
        const matchPayment = paymentFilter === 'all' || t.payment === paymentFilter;
        return matchStatus && matchPayment;
    });

    const statusStyles: Record<string, string> = {
        completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        refunded: 'bg-amber-50 text-amber-700 border-amber-200',
        voided: 'bg-red-50 text-red-600 border-red-200',
    };

    const paymentLabels: Record<string, { icon: string; color: string }> = {
        cash: { icon: '💵', color: 'text-emerald-600' },
        card: { icon: '💳', color: 'text-blue-600' },
        qr: { icon: '📱', color: 'text-purple-600' },
        ewallet: { icon: '📲', color: 'text-orange-600' },
    };

    return (
        <section className="flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <h1 className="text-2xl font-bold text-[var(--color-text)]">Order History</h1>
                <div className="flex gap-2">
                    <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
                        className="h-10 px-3 rounded-xl border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600 cursor-pointer">
                        <option value="all">All Status</option>
                        <option value="completed">Completed</option>
                        <option value="refunded">Refunded</option>
                        <option value="voided">Voided</option>
                    </select>
                    <select value={paymentFilter} onChange={(e) => setPaymentFilter(e.target.value)}
                        className="h-10 px-3 rounded-xl border border-[var(--color-border)] bg-white text-sm text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600 cursor-pointer">
                        <option value="all">All Payments</option>
                        <option value="cash">Cash</option>
                        <option value="card">Card</option>
                        <option value="qr">QR</option>
                        <option value="ewallet">E-Wallet</option>
                    </select>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-white rounded-2xl border border-[var(--color-border)]">
                <table className="w-full">
                    <thead className="sticky top-0 bg-[var(--color-bg)] z-10">
                        <tr>
                            <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Order ID</th>
                            <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Time</th>
                            <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Customer</th>
                            <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Items</th>
                            <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Type</th>
                            <th className="text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Payment</th>
                            <th className="text-right text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Total</th>
                            <th className="text-center text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Status</th>
                            <th className="text-center text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider px-5 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((txn) => (
                            <tr key={txn.id} className="border-t border-[var(--color-border)] hover:bg-[var(--color-bg)]/50 transition-colors">
                                <td className="px-5 py-3 text-sm font-semibold text-amber-700">{txn.id}</td>
                                <td className="px-5 py-3 text-sm text-[var(--color-text-secondary)]">{txn.time}</td>
                                <td className="px-5 py-3 text-sm font-medium text-[var(--color-text)]">{txn.customerName}</td>
                                <td className="px-5 py-3">
                                    <p className="text-sm text-[var(--color-text)] truncate max-w-[180px]">{txn.items}</p>
                                    <p className="text-xs text-[var(--color-text-secondary)]">{txn.itemCount} item{txn.itemCount > 1 ? 's' : ''}</p>
                                </td>
                                <td className="px-5 py-3">
                                    <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${txn.orderType === 'dine-in' ? 'bg-blue-50 text-blue-700' : 'bg-orange-50 text-orange-700'}`}>
                                        {txn.orderType === 'dine-in' ? '🍽️' : '🥡'} {txn.orderType}
                                    </span>
                                </td>
                                <td className="px-5 py-3">
                                    <span className={`text-sm font-medium ${paymentLabels[txn.payment].color} flex items-center gap-1`}>
                                        {paymentLabels[txn.payment].icon} {txn.payment.charAt(0).toUpperCase() + txn.payment.slice(1)}
                                    </span>
                                </td>
                                <td className="px-5 py-3 text-sm font-bold text-[var(--color-text)] text-right">${txn.total.toFixed(2)}</td>
                                <td className="px-5 py-3 text-center">
                                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border capitalize ${statusStyles[txn.status]}`}>{txn.status}</span>
                                </td>
                                <td className="px-5 py-3 text-center">
                                    <div className="flex items-center justify-center gap-1">
                                        {txn.status === 'completed' && (
                                            <>
                                                <button className="text-[10px] font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 px-2 py-1 rounded-lg transition-colors" title="Refund">Refund</button>
                                                <button className="text-[10px] font-semibold text-[var(--color-text-secondary)] bg-gray-50 hover:bg-gray-100 px-2 py-1 rounded-lg transition-colors" title="Reprint">🖨️</button>
                                            </>
                                        )}
                                        {txn.status !== 'completed' && (
                                            <button className="text-[10px] font-semibold text-[var(--color-text-secondary)] bg-gray-50 hover:bg-gray-100 px-2 py-1 rounded-lg transition-colors">🖨️</button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
