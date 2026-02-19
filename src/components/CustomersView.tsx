import { useState } from 'react';
import { customers, loyaltyRewards } from '../data';
import type { Customer } from '../types';

export default function CustomersView() {
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const filtered = customers.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.phone.includes(searchQuery)
    );

    const tierColors: Record<string, string> = {
        bronze: 'bg-orange-100 text-orange-700 border-orange-200',
        silver: 'bg-gray-100 text-gray-600 border-gray-200',
        gold: 'bg-amber-100 text-amber-700 border-amber-200',
        platinum: 'bg-purple-100 text-purple-700 border-purple-200',
    };

    const tierEmojis: Record<string, string> = { bronze: '🥉', silver: '🥈', gold: '🥇', platinum: '💎' };

    return (
        <section className="flex-1 flex flex-col min-h-0 overflow-y-auto pr-1">
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text)]">Customers & Loyalty</h1>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">{customers.length} registered customers</p>
                </div>
                <div className="flex gap-2">
                    <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                        <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search customer..."
                            className="h-10 pl-9 pr-4 rounded-xl border border-[var(--color-border)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600 w-56" />
                    </div>
                    <button className="h-10 px-4 rounded-xl bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 active:scale-95 transition-all shadow-md shadow-amber-700/25">+ Add Customer</button>
                </div>
            </div>

            <div className="flex gap-4 flex-1 min-h-0">
                {/* Customer List */}
                <div className="flex-1 flex flex-col gap-2 overflow-y-auto">
                    {filtered.map((customer) => (
                        <button key={customer.id} onClick={() => setSelectedCustomer(customer)}
                            className={`w-full text-left p-4 rounded-2xl border transition-all hover:shadow-md ${selectedCustomer?.id === customer.id ? 'bg-amber-50 border-amber-300 shadow-md' : 'bg-white border-[var(--color-border)]'}`}>
                            <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white text-sm font-bold shrink-0">
                                    {customer.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <p className="text-sm font-bold text-[var(--color-text)] truncate">{customer.name}</p>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase border ${tierColors[customer.tier]}`}>
                                            {tierEmojis[customer.tier]} {customer.tier}
                                        </span>
                                    </div>
                                    <p className="text-xs text-[var(--color-text-secondary)]">{customer.phone}</p>
                                </div>
                                <div className="text-right shrink-0">
                                    <p className="text-sm font-bold text-amber-700">{customer.loyaltyPoints} pts</p>
                                    <p className="text-xs text-[var(--color-text-secondary)]">{customer.totalOrders} orders</p>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Customer Detail */}
                <div className="w-[340px] shrink-0">
                    {selectedCustomer ? (
                        <div className="bg-white rounded-2xl border border-[var(--color-border)] p-5 sticky top-0" style={{ animation: 'slideUp 0.25s ease' }}>
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white text-lg font-bold">
                                    {selectedCustomer.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-[var(--color-text)]">{selectedCustomer.name}</h3>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase border ${tierColors[selectedCustomer.tier]}`}>
                                        {tierEmojis[selectedCustomer.tier]} {selectedCustomer.tier}
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mb-5">
                                <div className="bg-amber-50 rounded-xl p-3 text-center"><p className="text-xl font-bold text-amber-700">{selectedCustomer.loyaltyPoints}</p><p className="text-xs text-amber-600">Points</p></div>
                                <div className="bg-emerald-50 rounded-xl p-3 text-center"><p className="text-xl font-bold text-emerald-700">${selectedCustomer.totalSpent.toFixed(0)}</p><p className="text-xs text-emerald-600">Total Spent</p></div>
                                <div className="bg-blue-50 rounded-xl p-3 text-center"><p className="text-xl font-bold text-blue-700">{selectedCustomer.totalOrders}</p><p className="text-xs text-blue-600">Orders</p></div>
                                <div className="bg-purple-50 rounded-xl p-3 text-center"><p className="text-xl font-bold text-purple-700">{selectedCustomer.favoriteItem.split(' ')[0]}</p><p className="text-xs text-purple-600">Favorite</p></div>
                            </div>

                            <div className="mb-4">
                                <p className="text-xs text-[var(--color-text-secondary)]">📧 {selectedCustomer.email}</p>
                                <p className="text-xs text-[var(--color-text-secondary)] mt-1">📅 Last visit: {selectedCustomer.lastVisit}</p>
                                <p className="text-xs text-[var(--color-text-secondary)] mt-1">🗓️ Member since: {selectedCustomer.joinDate}</p>
                            </div>

                            <h4 className="text-sm font-bold text-[var(--color-text)] mb-3">🎁 Available Rewards</h4>
                            <div className="flex flex-col gap-2">
                                {loyaltyRewards.map((reward) => (
                                    <div key={reward.id} className={`flex items-center justify-between p-2.5 rounded-xl border ${selectedCustomer.loyaltyPoints >= reward.pointsCost ? 'bg-emerald-50 border-emerald-200' : 'bg-gray-50 border-gray-200 opacity-60'}`}>
                                        <div className="flex items-center gap-2">
                                            <span>{reward.emoji}</span>
                                            <div>
                                                <p className="text-xs font-semibold text-[var(--color-text)]">{reward.name}</p>
                                                <p className="text-[10px] text-[var(--color-text-secondary)]">{reward.pointsCost} pts</p>
                                            </div>
                                        </div>
                                        {selectedCustomer.loyaltyPoints >= reward.pointsCost && (
                                            <button className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-1 rounded-lg hover:bg-emerald-700">Redeem</button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl border border-[var(--color-border)] p-8 flex flex-col items-center justify-center text-[var(--color-text-secondary)] h-full">
                            <span className="text-5xl mb-3">👤</span>
                            <p className="font-medium">Select a customer</p>
                            <p className="text-sm mt-1">View details & loyalty info</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
