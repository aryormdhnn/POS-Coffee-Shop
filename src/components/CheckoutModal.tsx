import { useState, useEffect } from 'react';
import type { CartItem, OrderType, PaymentMethod } from '../types';
import { fetchSnapToken, openSnap } from '../lib/midtrans';

// ─── Types ────────────────────────────────────────────────────────────────────
type Step = 'review' | 'method' | 'processing' | 'receipt';
type EWalletProvider = 'gopay' | 'ovo' | 'dana' | 'shopeepay';

interface CheckoutModalProps {
    show: boolean;
    cart: CartItem[];
    orderNumber: string;
    customerName: string;
    orderType: OrderType;
    subtotal: number;
    tax: number;
    total: number;
    onClose: () => void;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const PAYMENT_METHODS: { key: PaymentMethod; label: string; icon: string }[] = [
    { key: 'cash', label: 'Cash', icon: '💵' },
    { key: 'card', label: 'Card', icon: '💳' },
    { key: 'qr', label: 'QRIS', icon: '📱' },
    { key: 'ewallet', label: 'E-Wallet', icon: '🟢' },
];

const EWALLETS: { key: EWalletProvider; label: string; color: string; logo: string }[] = [
    { key: 'gopay', label: 'GoPay', color: '#1DB954', logo: '🟢' },
    { key: 'ovo', label: 'OVO', color: '#4C3DBF', logo: '🟣' },
    { key: 'dana', label: 'DANA', color: '#1784FB', logo: '🔵' },
    { key: 'shopeepay', label: 'ShopeePay', color: '#EE4D2D', logo: '🔴' },
];

// ─── Mock QR (data URI) ───────────────────────────────────────────────────────
// In production this comes from Midtrans API
const MOCK_QR = `data:image/svg+xml,${encodeURIComponent(`
<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <rect width="200" height="200" fill="white"/>
  ${Array.from({ length: 8 }, (_, r) =>
    Array.from({ length: 8 }, (_, c) =>
        (r + c) % 2 === 0 ? `<rect x="${10 + c * 22}" y="${10 + r * 22}" width="20" height="20" fill="#1a1a1a"/>` : ''
    ).join('')
).join('')}
  <rect x="60" y="60" width="80" height="80" fill="white"/>
  <rect x="70" y="70" width="60" height="60" fill="#92400e"/>
  <text x="100" y="107" text-anchor="middle" fill="white" font-size="10" font-weight="bold">CoffeePOS</text>
</svg>`)}`;

// ─── Component ────────────────────────────────────────────────────────────────
export default function CheckoutModal({
    show, cart, orderNumber, customerName, orderType,
    subtotal, tax, total, onClose,
}: CheckoutModalProps) {
    const [step, setStep] = useState<Step>('review');
    const [payMethod, setPayMethod] = useState<PaymentMethod>('cash');
    const [eWallet, setEWallet] = useState<EWalletProvider>('gopay');
    const [cashReceived, setCashReceived] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [cardExpiry, setCardExpiry] = useState('');
    const [cardCvv, setCardCvv] = useState('');
    const [cardName, setCardName] = useState('');
    const [processingMsg, setProcessingMsg] = useState('Menghubungkan ke payment gateway…');
    const [snapError, setSnapError] = useState('');
    const [receiptTime] = useState(new Date().toLocaleString('id-ID'));

    // Reset when opened
    useEffect(() => {
        if (show) {
            setStep('review');
            setCashReceived('');
            setCardNumber(''); setCardExpiry(''); setCardCvv(''); setCardName('');
            setSnapError('');
        }
    }, [show]);

    if (!show) return null;

    // ── Helpers ────────────────────────────────────────────────────────────────
    const cashChange = parseFloat(cashReceived || '0') - total;
    const cashValid = parseFloat(cashReceived || '0') >= total;
    const isCashMethod = payMethod === 'cash';

    function formatCard(v: string) {
        return v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    }
    function formatExpiry(v: string) {
        return v.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2');
    }

    // ── Payment trigger ────────────────────────────────────────────────────────
    async function handlePay() {
        setStep('processing');
        setSnapError('');

        if (payMethod === 'cash') {
            // Cash: just confirm immediately
            setProcessingMsg('Memproses pembayaran tunai…');
            await new Promise(r => setTimeout(r, 1000));
            setStep('receipt');
            return;
        }

        setProcessingMsg(
            payMethod === 'card' ? 'Memproses kartu…' :
                payMethod === 'qr' ? 'Memverifikasi QRIS…' :
                    `Menghubungkan ke ${EWALLETS.find(e => e.key === eWallet)?.label}…`
        );

        try {
            const token = await fetchSnapToken({
                orderId: orderNumber,
                amount: Math.round(total),
                customerName: customerName || 'Walk-in',
                items: cart.map(item => ({
                    id: item.product.id,
                    price: Math.round(item.totalPrice),
                    quantity: item.quantity,
                    name: item.product.name,
                })),
            });
            openSnap(token, () => setStep('receipt'), () => {
                setSnapError('Pembayaran gagal. Silakan coba lagi.');
                setStep('method');
            });
        } catch {
            setSnapError('Tidak dapat terhubung ke payment gateway.');
            setStep('method');
        }
    }

    // ─────────────────────────────────────────────────────────────────────────
    return (
        <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            style={{ animation: 'fadeIn 0.2s ease' }}
            onClick={step !== 'processing' ? onClose : undefined}
        >
            <div
                className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col"
                style={{ animation: 'scaleIn 0.25s ease', maxHeight: '92vh' }}
                onClick={e => e.stopPropagation()}
            >
                {/* ── STEP INDICATOR ─────────────────────────────────────────────── */}
                {step !== 'receipt' && (
                    <div className="px-6 pt-5 pb-0 flex items-center gap-2">
                        {(['review', 'method', 'processing'] as Step[]).map((s, i) => (
                            <div key={s} className="flex items-center gap-2">
                                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all
                  ${step === s ? 'bg-amber-700 text-white scale-110 shadow-md shadow-amber-700/30' :
                                        ['review', 'method', 'processing'].indexOf(step) > i ? 'bg-emerald-500 text-white' :
                                            'bg-gray-100 text-gray-400'}`}>
                                    {['review', 'method', 'processing'].indexOf(step) > i ? '✓' : i + 1}
                                </div>
                                <span className={`text-xs font-medium capitalize ${step === s ? 'text-amber-700' : 'text-gray-400'}`}>
                                    {s === 'review' ? 'Review' : s === 'method' ? 'Pembayaran' : 'Proses'}
                                </span>
                                {i < 2 && <div className="flex-1 h-px bg-gray-200 w-6" />}
                            </div>
                        ))}
                        <button onClick={onClose} className="ml-auto w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors text-sm">✕</button>
                    </div>
                )}

                {/* ── SCROLLABLE BODY ─────────────────────────────────────────────── */}
                <div className="overflow-y-auto flex-1 px-6 py-5">

                    {/* ══ STEP 1: ORDER REVIEW ══════════════════════════════════════ */}
                    {step === 'review' && (
                        <div>
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-xl">☕</div>
                                <div>
                                    <h2 className="font-bold text-gray-900">Ringkasan Pesanan</h2>
                                    <p className="text-sm text-gray-500">{orderNumber} · {orderType === 'dine-in' ? 'Dine-In' : 'Bawa Pulang'} · {customerName || 'Walk-in'}</p>
                                </div>
                            </div>

                            {/* Items */}
                            <div className="space-y-2 mb-4">
                                {cart.map(item => (
                                    <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                                        <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                                            <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-gray-800 truncate">{item.product.name}</p>
                                            {item.customization && (
                                                <p className="text-xs text-gray-400 capitalize">
                                                    {item.customization.size} · {item.customization.sugar} sugar · {item.customization.ice} ice
                                                    {item.customization.toppings.length > 0 && ` · ${item.customization.toppings.join(', ')}`}
                                                </p>
                                            )}
                                            {item.notes && <p className="text-xs text-amber-600">📝 {item.notes}</p>}
                                        </div>
                                        <div className="text-right shrink-0">
                                            <p className="text-sm font-bold text-gray-800">${(item.totalPrice * item.quantity).toFixed(2)}</p>
                                            <p className="text-xs text-gray-400">×{item.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
                            <div className="bg-gray-50 rounded-2xl p-4 space-y-2">
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Tax (10%)</span><span>${tax.toFixed(2)}</span>
                                </div>
                                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-900 text-base">
                                    <span>Total</span><span className="text-amber-700">${total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ══ STEP 2: PAYMENT METHOD ════════════════════════════════════ */}
                    {step === 'method' && (
                        <div>
                            <h2 className="font-bold text-gray-900 mb-1">Metode Pembayaran</h2>
                            <p className="text-sm text-gray-500 mb-4">Total: <span className="font-bold text-amber-700">${total.toFixed(2)}</span></p>

                            {snapError && (
                                <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 flex items-center gap-2">
                                    ⚠️ {snapError}
                                </div>
                            )}

                            {/* Method tabs */}
                            <div className="grid grid-cols-4 gap-2 mb-5">
                                {PAYMENT_METHODS.map(m => (
                                    <button
                                        key={m.key}
                                        onClick={() => setPayMethod(m.key)}
                                        className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 transition-all text-xs font-semibold
                      ${payMethod === m.key
                                                ? 'border-amber-600 bg-amber-50 text-amber-800 shadow-md shadow-amber-600/15'
                                                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}`}
                                    >
                                        <span className="text-2xl">{m.icon}</span>
                                        {m.label}
                                    </button>
                                ))}
                            </div>

                            {/* Cash input */}
                            {payMethod === 'cash' && (
                                <div className="space-y-3">
                                    <div>
                                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">Uang Diterima</label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                                            <input
                                                type="number"
                                                value={cashReceived}
                                                onChange={e => setCashReceived(e.target.value)}
                                                placeholder="0.00"
                                                className="w-full h-12 pl-8 pr-4 rounded-xl border-2 border-gray-200 focus:border-amber-600 focus:outline-none text-lg font-bold transition-colors"
                                            />
                                        </div>
                                    </div>
                                    {/* Quick denomination buttons */}
                                    <div className="grid grid-cols-4 gap-2">
                                        {[Math.ceil(total), Math.ceil(total / 5) * 5 + 5, Math.ceil(total / 10) * 10 + 10, Math.ceil(total / 50) * 50].map(amt => (
                                            <button key={amt} onClick={() => setCashReceived(String(amt))}
                                                className="h-9 rounded-xl bg-gray-100 hover:bg-amber-50 hover:text-amber-700 text-sm font-semibold text-gray-700 transition-colors">
                                                ${amt}
                                            </button>
                                        ))}
                                    </div>
                                    {cashReceived && (
                                        <div className={`p-3 rounded-xl flex justify-between items-center ${cashChange >= 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
                                            <span className={`text-sm font-semibold ${cashChange >= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                                                {cashChange >= 0 ? 'Kembalian' : 'Kurang'}
                                            </span>
                                            <span className={`text-lg font-bold ${cashChange >= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                                                ${Math.abs(cashChange).toFixed(2)}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Card form */}
                            {payMethod === 'card' && (
                                <div className="space-y-3">
                                    <div className="bg-gradient-to-br from-amber-800 to-amber-600 rounded-2xl p-5 text-white mb-4 shadow-lg">
                                        <p className="text-xs opacity-70 mb-3">Credit / Debit Card</p>
                                        <p className="font-mono text-lg tracking-widest mb-4">
                                            {cardNumber || '•••• •••• •••• ••••'}
                                        </p>
                                        <div className="flex justify-between text-sm">
                                            <div>
                                                <p className="text-xs opacity-60">Nama</p>
                                                <p className="font-semibold">{cardName || 'NAMA PEMILIK'}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs opacity-60">Berlaku s/d</p>
                                                <p className="font-semibold">{cardExpiry || 'MM/YY'}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">Nomor Kartu</label>
                                        <input type="text" value={cardNumber} onChange={e => setCardNumber(formatCard(e.target.value))}
                                            placeholder="1234 5678 9012 3456" maxLength={19}
                                            className="w-full h-11 px-4 rounded-xl border-2 border-gray-200 focus:border-amber-600 focus:outline-none font-mono text-sm transition-colors" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">Berlaku s/d</label>
                                            <input type="text" value={cardExpiry} onChange={e => setCardExpiry(formatExpiry(e.target.value))}
                                                placeholder="MM/YY" maxLength={5}
                                                className="w-full h-11 px-4 rounded-xl border-2 border-gray-200 focus:border-amber-600 focus:outline-none text-sm transition-colors" />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">CVV</label>
                                            <input type="password" value={cardCvv} onChange={e => setCardCvv(e.target.value.slice(0, 4))}
                                                placeholder="•••" maxLength={4}
                                                className="w-full h-11 px-4 rounded-xl border-2 border-gray-200 focus:border-amber-600 focus:outline-none text-sm transition-colors" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">Nama di Kartu</label>
                                        <input type="text" value={cardName} onChange={e => setCardName(e.target.value.toUpperCase())}
                                            placeholder="JOHN DOE"
                                            className="w-full h-11 px-4 rounded-xl border-2 border-gray-200 focus:border-amber-600 focus:outline-none text-sm uppercase transition-colors" />
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                                        <span>🔒</span><span>Secured by Midtrans · PCI-DSS Compliant</span>
                                    </div>
                                </div>
                            )}

                            {/* QRIS */}
                            {payMethod === 'qr' && (
                                <div className="flex flex-col items-center gap-4">
                                    <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 shadow-inner">
                                        <img src={MOCK_QR} alt="QRIS QR Code" className="w-48 h-48" />
                                    </div>
                                    <div className="text-center">
                                        <p className="font-bold text-gray-800">Scan QRIS</p>
                                        <p className="text-sm text-gray-500">Gunakan app bank atau e-wallet apapun</p>
                                        <p className="text-lg font-bold text-amber-700 mt-1">${total.toFixed(2)}</p>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs text-gray-400">
                                        <span>GoPay</span><span>·</span><span>OVO</span><span>·</span>
                                        <span>DANA</span><span>·</span><span>ShopeePay</span><span>·</span><span>BCA</span>
                                    </div>
                                    <div className="w-full p-3 bg-blue-50 rounded-xl text-xs text-blue-700 text-center">
                                        ℹ️ QR akan expired dalam <span className="font-bold">5 menit</span>
                                    </div>
                                </div>
                            )}

                            {/* E-Wallet */}
                            {payMethod === 'ewallet' && (
                                <div className="space-y-3">
                                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block">Pilih E-Wallet</label>
                                    <div className="grid grid-cols-2 gap-3">
                                        {EWALLETS.map(w => (
                                            <button key={w.key} onClick={() => setEWallet(w.key)}
                                                className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left
                          ${eWallet === w.key ? 'border-amber-600 bg-amber-50 shadow-md' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                                                <span className="text-3xl">{w.logo}</span>
                                                <span className="font-bold text-gray-800 text-sm">{w.label}</span>
                                                {eWallet === w.key && <span className="ml-auto text-amber-600">✓</span>}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="p-3 bg-gray-50 rounded-xl text-xs text-gray-500 mt-2">
                                        📲 Kamu akan diarahkan ke app {EWALLETS.find(e => e.key === eWallet)?.label} untuk konfirmasi pembayaran
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* ══ STEP 3: PROCESSING ════════════════════════════════════════ */}
                    {step === 'processing' && (
                        <div className="flex flex-col items-center justify-center py-10 gap-5">
                            <div className="relative w-20 h-20">
                                <div className="absolute inset-0 rounded-full border-4 border-amber-100" />
                                <div className="absolute inset-0 rounded-full border-4 border-amber-600 border-t-transparent animate-spin" />
                                <div className="absolute inset-0 flex items-center justify-center text-2xl">☕</div>
                            </div>
                            <div className="text-center">
                                <p className="font-bold text-gray-800 text-lg">Memproses Pembayaran</p>
                                <p className="text-sm text-gray-500 mt-1">{processingMsg}</p>
                            </div>
                            <div className="w-full max-w-xs bg-gray-100 rounded-full h-1.5 overflow-hidden">
                                <div className="h-full bg-amber-600 rounded-full animate-pulse" style={{ width: '70%' }} />
                            </div>
                            <p className="text-xs text-gray-400">Jangan tutup halaman ini</p>
                        </div>
                    )}

                    {/* ══ STEP 4: RECEIPT ═══════════════════════════════════════════ */}
                    {step === 'receipt' && (
                        <div>
                            {/* Success header */}
                            <div className="flex flex-col items-center py-6 gap-3">
                                <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center relative">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                                    </svg>
                                    <div className="absolute inset-0 rounded-full border-2 border-emerald-300 animate-ping opacity-20" />
                                </div>
                                <div className="text-center">
                                    <h2 className="text-xl font-bold text-gray-900">Pembayaran Berhasil! ☕</h2>
                                    <p className="text-3xl font-extrabold text-amber-700 mt-1">${total.toFixed(2)}</p>
                                </div>
                            </div>

                            {/* Receipt card */}
                            <div className="bg-gray-50 rounded-2xl p-4 border border-dashed border-gray-300 space-y-3">
                                <div className="text-center border-b border-dashed border-gray-300 pb-3">
                                    <p className="font-bold text-gray-800">☕ CoffeePOS</p>
                                    <p className="text-xs text-gray-500">Struk Digital</p>
                                </div>
                                <div className="space-y-1.5 text-sm">
                                    <div className="flex justify-between text-gray-600">
                                        <span>No. Order</span><span className="font-mono font-bold">{orderNumber}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Waktu</span><span>{receiptTime}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Pelanggan</span><span>{customerName || 'Walk-in'}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Tipe</span><span>{orderType === 'dine-in' ? 'Dine-In' : 'Bawa Pulang'}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Pembayaran</span>
                                        <span className="font-semibold capitalize">
                                            {payMethod === 'cash' ? '💵 Cash' : payMethod === 'card' ? '💳 Card' :
                                                payMethod === 'qr' ? '📱 QRIS' : `🟢 ${EWALLETS.find(e => e.key === eWallet)?.label}`}
                                        </span>
                                    </div>
                                </div>
                                <div className="border-t border-dashed border-gray-300 pt-3 space-y-1">
                                    {cart.map(item => (
                                        <div key={item.id} className="flex justify-between text-xs text-gray-600">
                                            <span>{item.product.name} ×{item.quantity}</span>
                                            <span>${(item.totalPrice * item.quantity).toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="border-t border-dashed border-gray-300 pt-2 space-y-1">
                                    <div className="flex justify-between text-sm text-gray-600">
                                        <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-600">
                                        <span>Tax (10%)</span><span>${tax.toFixed(2)}</span>
                                    </div>
                                    {isCashMethod && cashChange > 0 && (
                                        <div className="flex justify-between text-sm text-gray-600">
                                            <span>Kembalian</span><span>${cashChange.toFixed(2)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between font-bold text-gray-900 text-base pt-1">
                                        <span>TOTAL</span><span className="text-amber-700">${total.toFixed(2)}</span>
                                    </div>
                                </div>
                                <p className="text-center text-xs text-gray-400 pt-1">Terima kasih! Selamat menikmati ☕</p>
                            </div>

                            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mt-3 text-xs text-amber-700 text-center">
                                ✅ Pesanan dikirim ke antrian barista
                            </div>
                        </div>
                    )}

                </div>

                {/* ── FOOTER BUTTONS ──────────────────────────────────────────────── */}
                <div className="px-6 pb-6 pt-3 border-t border-gray-100 flex gap-3 shrink-0">
                    {step === 'review' && (
                        <>
                            <button onClick={onClose} className="flex-1 h-12 rounded-xl border-2 border-gray-200 text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-colors">
                                Batal
                            </button>
                            <button onClick={() => setStep('method')} className="flex-1 h-12 rounded-xl bg-amber-700 text-white text-sm font-bold hover:bg-amber-800 active:scale-95 transition-all shadow-lg shadow-amber-700/25">
                                Lanjut ke Pembayaran →
                            </button>
                        </>
                    )}

                    {step === 'method' && (
                        <>
                            <button onClick={() => setStep('review')} className="h-12 px-5 rounded-xl border-2 border-gray-200 text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-colors">
                                ← Kembali
                            </button>
                            <button
                                onClick={handlePay}
                                disabled={
                                    (payMethod === 'cash' && !cashValid) ||
                                    (payMethod === 'card' && (!cardNumber || !cardExpiry || !cardCvv || !cardName))
                                }
                                className="flex-1 h-12 rounded-xl bg-amber-700 text-white text-sm font-bold hover:bg-amber-800 active:scale-95 transition-all shadow-lg shadow-amber-700/25 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                🔒 Bayar ${total.toFixed(2)}
                            </button>
                        </>
                    )}

                    {step === 'receipt' && (
                        <>
                            <button className="flex-1 h-12 rounded-xl border-2 border-gray-200 text-sm font-semibold text-gray-500 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                                🖨️ Cetak Struk
                            </button>
                            <button onClick={onClose} className="flex-1 h-12 rounded-xl bg-amber-700 text-white text-sm font-bold hover:bg-amber-800 active:scale-95 transition-all shadow-lg shadow-amber-700/25">
                                Pesanan Baru
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
