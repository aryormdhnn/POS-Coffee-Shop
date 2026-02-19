import { useState } from 'react';
import type { MenuItem, CartItem, DrinkCustomization } from '../types';
import { SIZE_PRICES, TOPPING_PRICE, TOPPINGS_LIST } from '../types';

interface RegisterViewProps {
    products: MenuItem[];
    searchQuery: string;
    onAddToCart: (item: CartItem) => void;
}

const categories = [
    { key: 'all', label: 'All' },
    { key: 'coffee', label: '☕ Coffee' },
    { key: 'non-coffee', label: '🥤 Non-Coffee' },
    { key: 'tea', label: '🍵 Tea' },
    { key: 'food', label: '🥪 Food' },
    { key: 'pastry', label: '🥐 Pastry' },
];

export default function RegisterView({ products, searchQuery, onAddToCart }: RegisterViewProps) {
    const [activeCategory, setActiveCategory] = useState('all');
    const [tappedId, setTappedId] = useState<string | null>(null);
    const [customizing, setCustomizing] = useState<MenuItem | null>(null);
    const [customization, setCustomization] = useState<DrinkCustomization>({ size: 'medium', sugar: 'normal', ice: 'normal', toppings: [] });
    const [notes, setNotes] = useState('');

    const filtered = products.filter((p) => {
        const matchCategory = activeCategory === 'all' || p.category === activeCategory;
        const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch && p.available;
    });

    const handleProductTap = (product: MenuItem) => {
        if (product.isCustomizable) {
            setCustomizing(product);
            setCustomization({ size: 'medium', sugar: 'normal', ice: 'normal', toppings: [] });
            setNotes('');
        } else {
            setTappedId(product.id);
            const cartItem: CartItem = {
                id: `${product.id}-${Date.now()}`,
                product,
                quantity: 1,
                notes: '',
                totalPrice: product.basePrice,
            };
            onAddToCart(cartItem);
            setTimeout(() => setTappedId(null), 300);
        }
    };

    const toggleTopping = (topping: string) => {
        setCustomization(prev => ({
            ...prev,
            toppings: prev.toppings.includes(topping)
                ? prev.toppings.filter(t => t !== topping)
                : [...prev.toppings, topping],
        }));
    };

    const getCustomPrice = () => {
        if (!customizing) return 0;
        return customizing.basePrice + SIZE_PRICES[customization.size] + customization.toppings.length * TOPPING_PRICE;
    };

    const handleAddCustomized = () => {
        if (!customizing) return;
        const cartItem: CartItem = {
            id: `${customizing.id}-${Date.now()}`,
            product: customizing,
            quantity: 1,
            customization: { ...customization },
            notes,
            totalPrice: getCustomPrice(),
        };
        onAddToCart(cartItem);
        setCustomizing(null);
        setNotes('');
    };

    return (
        <section className="flex-1 flex flex-col min-h-0 relative">
            {/* Header + Tabs */}
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <h1 className="text-2xl font-bold text-[var(--color-text)]">Menu</h1>
                <div className="flex gap-2 overflow-x-auto pb-1">
                    {categories.map((cat) => (
                        <button
                            key={cat.key}
                            onClick={() => setActiveCategory(cat.key)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200
                ${activeCategory === cat.key
                                    ? 'bg-amber-700 text-white shadow-md shadow-amber-700/25'
                                    : 'bg-white text-[var(--color-text-secondary)] hover:bg-gray-50 border border-[var(--color-border)]'
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 overflow-y-auto flex-1 pr-1 pb-2 content-start">
                {filtered.map((product, index) => (
                    <button
                        key={product.id}
                        onClick={() => handleProductTap(product)}
                        className={`group relative flex flex-col rounded-2xl bg-white border border-[var(--color-border)] overflow-hidden
              hover:border-amber-600/40 hover:shadow-lg hover:shadow-amber-600/10 hover:-translate-y-0.5
              active:scale-95 transition-all duration-200 cursor-pointer text-left
              ${tappedId === product.id ? 'ring-2 ring-amber-600 scale-95' : ''}`}
                        style={{ animationDelay: `${index * 30}ms`, animation: 'slideUp 0.3s ease forwards' }}
                    >
                        <div className="relative w-full aspect-square overflow-hidden bg-gray-100 rounded-t-2xl">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110" loading="lazy" />
                            {product.isCustomizable && (
                                <span className="absolute top-2 left-2 text-[10px] font-bold text-amber-800 bg-amber-100/90 backdrop-blur-sm px-2 py-0.5 rounded-md">Customizable</span>
                            )}
                            <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm group-hover:bg-amber-700 flex items-center justify-center transition-all duration-200">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-600 group-hover:text-white transition-colors" strokeWidth="3" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                            </div>
                        </div>
                        <div className="p-3 flex flex-col items-center">
                            <span className="text-sm font-semibold text-[var(--color-text)] text-center leading-tight mb-1">{product.name}</span>
                            <span className="text-base font-bold text-amber-700">${product.basePrice.toFixed(2)}</span>
                        </div>
                    </button>
                ))}
                {filtered.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center py-16 text-[var(--color-text-secondary)]">
                        <p className="text-lg font-medium">No products found</p>
                        <p className="text-sm">Try a different search or category</p>
                    </div>
                )}
            </div>

            {/* ===== DRINK CUSTOMIZATION MODAL ===== */}
            {customizing && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center" onClick={() => setCustomizing(null)}>
                    <div className="bg-white rounded-3xl p-6 w-[440px] max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()} style={{ animation: 'scaleIn 0.25s ease' }}>
                        {/* Hero Image */}
                        <div className="-mx-6 -mt-6 mb-4 h-40 relative overflow-hidden rounded-t-3xl">
                            <img src={customizing.image} alt={customizing.name} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <button onClick={() => setCustomizing(null)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white flex items-center justify-center text-gray-600 transition-colors">✕</button>
                            <div className="absolute bottom-3 left-4">
                                <h2 className="text-lg font-bold text-white">{customizing.name}</h2>
                                <p className="text-sm text-white/80">Customize your drink</p>
                            </div>
                        </div>

                        {/* Size */}
                        <div className="mb-4">
                            <label className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 block">Size</label>
                            <div className="grid grid-cols-3 gap-2">
                                {(['small', 'medium', 'large'] as const).map((s) => (
                                    <button key={s} onClick={() => setCustomization(prev => ({ ...prev, size: s }))}
                                        className={`h-11 rounded-xl text-sm font-semibold capitalize transition-all
                      ${customization.size === s ? 'bg-amber-700 text-white shadow-md' : 'bg-[var(--color-bg)] text-[var(--color-text)] hover:bg-gray-100 border border-[var(--color-border)]'}`}>
                                        {s} {SIZE_PRICES[s] > 0 && `+$${SIZE_PRICES[s].toFixed(2)}`}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Sugar */}
                        <div className="mb-4">
                            <label className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 block">Sugar Level</label>
                            <div className="grid grid-cols-4 gap-2">
                                {(['none', 'less', 'normal', 'extra'] as const).map((s) => (
                                    <button key={s} onClick={() => setCustomization(prev => ({ ...prev, sugar: s }))}
                                        className={`h-10 rounded-xl text-xs font-semibold capitalize transition-all
                      ${customization.sugar === s ? 'bg-amber-700 text-white shadow-md' : 'bg-[var(--color-bg)] text-[var(--color-text)] hover:bg-gray-100 border border-[var(--color-border)]'}`}>
                                        {s === 'none' ? '0%' : s === 'less' ? '50%' : s === 'normal' ? '100%' : '150%'}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Ice */}
                        <div className="mb-4">
                            <label className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 block">Ice Level</label>
                            <div className="grid grid-cols-4 gap-2">
                                {(['none', 'less', 'normal', 'extra'] as const).map((s) => (
                                    <button key={s} onClick={() => setCustomization(prev => ({ ...prev, ice: s }))}
                                        className={`h-10 rounded-xl text-xs font-semibold capitalize transition-all
                      ${customization.ice === s ? 'bg-amber-700 text-white shadow-md' : 'bg-[var(--color-bg)] text-[var(--color-text)] hover:bg-gray-100 border border-[var(--color-border)]'}`}>
                                        {s === 'none' ? 'Hot 🔥' : s === 'less' ? 'Less 🧊' : s === 'normal' ? 'Normal' : 'Extra 🧊🧊'}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Toppings */}
                        <div className="mb-4">
                            <label className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 block">Toppings (+${TOPPING_PRICE.toFixed(2)} each)</label>
                            <div className="grid grid-cols-2 gap-2">
                                {TOPPINGS_LIST.map((t) => (
                                    <button key={t} onClick={() => toggleTopping(t)}
                                        className={`h-10 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1
                      ${customization.toppings.includes(t) ? 'bg-amber-100 text-amber-800 border-2 border-amber-400' : 'bg-[var(--color-bg)] text-[var(--color-text)] hover:bg-gray-100 border border-[var(--color-border)]'}`}>
                                        {customization.toppings.includes(t) && '✓'} {t}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Notes */}
                        <div className="mb-5">
                            <label className="text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider mb-2 block">Notes</label>
                            <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Extra hot, no foam..."
                                className="w-full h-10 px-3 rounded-xl border border-[var(--color-border)] text-sm focus:outline-none focus:ring-2 focus:ring-amber-600/20 focus:border-amber-600" />
                        </div>

                        {/* Add Button */}
                        <button onClick={handleAddCustomized}
                            className="w-full h-12 rounded-xl bg-amber-700 text-white font-bold text-base hover:bg-amber-800 active:scale-[0.98] transition-all shadow-lg shadow-amber-700/25 flex items-center justify-center gap-2">
                            Add to Order — ${getCustomPrice().toFixed(2)}
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
