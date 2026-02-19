import { useState } from 'react';
import type { PaymentMethod } from '../types';

export default function SettingsView() {
    const [taxRate, setTaxRate] = useState(10);
    const [serviceCharge, setServiceCharge] = useState(0);
    const [paymentMethods, setPaymentMethods] = useState<Record<PaymentMethod, boolean>>({
        cash: true, card: true, qr: true, ewallet: true,
    });
    const [printerEnabled, setPrinterEnabled] = useState(true);
    const [receiptHeader, setReceiptHeader] = useState('CoffeePOS');
    const [receiptFooter, setReceiptFooter] = useState('Thank you for visiting! ☕');

    const togglePayment = (method: PaymentMethod) => {
        setPaymentMethods(prev => ({ ...prev, [method]: !prev[method] }));
    };

    return (
        <section className="flex-1 flex flex-col min-h-0 overflow-y-auto pr-1">
            <div className="mb-5">
                <h1 className="text-2xl font-bold text-[var(--color-text)]">Settings</h1>
                <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">Configure your coffee shop POS</p>
            </div>

            <div className="grid grid-cols-2 gap-5 pb-4">
                {/* Tax & Service */}
                <div className="bg-white rounded-2xl border border-[var(--color-border)] p-5">
                    <h3 className="text-base font-bold text-[var(--color-text)] mb-4 flex items-center gap-2">💰 Tax & Service Charge</h3>
                    <div className="mb-4">
                        <label className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 block">Tax Rate (%)</label>
                        <input type="number" value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))}
                            className="w-full h-10 px-3 rounded-xl border border-[var(--color-border)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 block">Service Charge (%)</label>
                        <input type="number" value={serviceCharge} onChange={(e) => setServiceCharge(Number(e.target.value))}
                            className="w-full h-10 px-3 rounded-xl border border-[var(--color-border)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600" />
                    </div>
                </div>

                {/* Payment Methods */}
                <div className="bg-white rounded-2xl border border-[var(--color-border)] p-5">
                    <h3 className="text-base font-bold text-[var(--color-text)] mb-4 flex items-center gap-2">💳 Payment Methods</h3>
                    <div className="flex flex-col gap-3">
                        {[
                            { key: 'cash' as PaymentMethod, label: 'Cash', icon: '💵' },
                            { key: 'card' as PaymentMethod, label: 'Credit/Debit Card', icon: '💳' },
                            { key: 'qr' as PaymentMethod, label: 'QR Code Payment', icon: '📱' },
                            { key: 'ewallet' as PaymentMethod, label: 'E-Wallet', icon: '📲' },
                        ].map(({ key, label, icon }) => (
                            <div key={key} className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-bg)]">
                                <span className="text-sm font-medium text-[var(--color-text)] flex items-center gap-2">{icon} {label}</span>
                                <button onClick={() => togglePayment(key)}
                                    className={`w-11 h-6 rounded-full transition-all relative ${paymentMethods[key] ? 'bg-amber-600' : 'bg-gray-300'}`}>
                                    <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all ${paymentMethods[key] ? 'left-[22px]' : 'left-0.5'}`} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Printer & Receipt */}
                <div className="bg-white rounded-2xl border border-[var(--color-border)] p-5">
                    <h3 className="text-base font-bold text-[var(--color-text)] mb-4 flex items-center gap-2">🖨️ Printer & Receipt</h3>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-bg)] mb-4">
                        <span className="text-sm font-medium text-[var(--color-text)]">Printer Enabled</span>
                        <button onClick={() => setPrinterEnabled(!printerEnabled)}
                            className={`w-11 h-6 rounded-full transition-all relative ${printerEnabled ? 'bg-amber-600' : 'bg-gray-300'}`}>
                            <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all ${printerEnabled ? 'left-[22px]' : 'left-0.5'}`} />
                        </button>
                    </div>
                    <div className="mb-4">
                        <label className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 block">Receipt Header</label>
                        <input type="text" value={receiptHeader} onChange={(e) => setReceiptHeader(e.target.value)}
                            className="w-full h-10 px-3 rounded-xl border border-[var(--color-border)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 block">Receipt Footer</label>
                        <input type="text" value={receiptFooter} onChange={(e) => setReceiptFooter(e.target.value)}
                            className="w-full h-10 px-3 rounded-xl border border-[var(--color-border)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600" />
                    </div>
                </div>

                {/* Menu Management */}
                <div className="bg-white rounded-2xl border border-[var(--color-border)] p-5">
                    <h3 className="text-base font-bold text-[var(--color-text)] mb-4 flex items-center gap-2">📋 Menu Management</h3>
                    <div className="flex flex-col gap-3">
                        <button className="w-full h-11 rounded-xl border border-[var(--color-border)] text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-bg)] transition-colors flex items-center justify-center gap-2">
                            ➕ Add Menu Item
                        </button>
                        <button className="w-full h-11 rounded-xl border border-[var(--color-border)] text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-bg)] transition-colors flex items-center justify-center gap-2">
                            📝 Edit Categories
                        </button>
                        <button className="w-full h-11 rounded-xl border border-[var(--color-border)] text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-bg)] transition-colors flex items-center justify-center gap-2">
                            🧁 Manage Toppings
                        </button>
                        <button className="w-full h-11 rounded-xl border border-[var(--color-border)] text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-bg)] transition-colors flex items-center justify-center gap-2">
                            📊 Export Menu Data
                        </button>
                    </div>
                </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end pb-2">
                <button className="h-11 px-8 rounded-xl bg-amber-700 text-white font-semibold text-sm hover:bg-amber-800 active:scale-95 transition-all shadow-lg shadow-amber-700/25">
                    Save Settings
                </button>
            </div>
        </section>
    );
}
