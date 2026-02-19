import type { Product } from '../types';

interface ProductGridProps {
    products: Product[];
    searchQuery: string;
    onAddToCart: (product: Product) => void;
}

const categories = [
    { key: 'all', label: 'All Items' },
    { key: 'food', label: '🍔 Food' },
    { key: 'drinks', label: '🥤 Drinks' },
    { key: 'snacks', label: '🍪 Snacks' },
    { key: 'desserts', label: '🍰 Desserts' },
];

import { useState } from 'react';

export default function ProductGrid({ products, searchQuery, onAddToCart }: ProductGridProps) {
    const [activeCategory, setActiveCategory] = useState('all');
    const [tappedId, setTappedId] = useState<string | null>(null);

    const filtered = products.filter((p) => {
        const matchCategory = activeCategory === 'all' || p.category === activeCategory;
        const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    const handleTap = (product: Product) => {
        setTappedId(product.id);
        onAddToCart(product);
        setTimeout(() => setTappedId(null), 300);
    };

    return (
        <section className="flex-1 flex flex-col min-h-0">
            {/* Header + Tabs */}
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <h1 className="text-2xl font-bold text-[var(--color-text)]">Register</h1>
                <div className="flex gap-2 overflow-x-auto pb-1">
                    {categories.map((cat) => (
                        <button
                            key={cat.key}
                            onClick={() => setActiveCategory(cat.key)}
                            className={`
                px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200
                ${activeCategory === cat.key
                                    ? 'bg-[var(--color-primary)] text-white shadow-md shadow-[var(--color-primary)]/25'
                                    : 'bg-white text-[var(--color-text-secondary)] hover:bg-gray-50 border border-[var(--color-border)]'
                                }
              `}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 overflow-y-auto flex-1 pr-1 pb-2 content-start">
                {filtered.map((product, index) => (
                    <button
                        key={product.id}
                        onClick={() => handleTap(product)}
                        className={`
              group relative flex flex-col items-center p-4 rounded-2xl bg-white border border-[var(--color-border)]
              hover:border-[var(--color-primary)]/40 hover:shadow-lg hover:shadow-[var(--color-primary)]/10 hover:-translate-y-0.5
              active:scale-95 transition-all duration-200 cursor-pointer text-left
              ${tappedId === product.id ? 'ring-2 ring-[var(--color-primary)] scale-95' : ''}
            `}
                        style={{ animationDelay: `${index * 30}ms`, animation: 'slideUp 0.3s ease forwards' }}
                    >
                        {/* Emoji container */}
                        <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-3 transition-transform group-hover:scale-110"
                            style={{ backgroundColor: product.color }}
                        >
                            {product.emoji}
                        </div>
                        <span className="text-sm font-semibold text-[var(--color-text)] text-center leading-tight mb-1">
                            {product.name}
                        </span>
                        <span className="text-base font-bold text-[var(--color-primary)]">
                            ${product.price.toFixed(2)}
                        </span>

                        {/* Quick add indicator */}
                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[var(--color-primary)]/0 group-hover:bg-[var(--color-primary)] flex items-center justify-center transition-all duration-200 opacity-0 group-hover:opacity-100">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                        </div>
                    </button>
                ))}

                {filtered.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center py-16 text-[var(--color-text-secondary)]">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-3 opacity-40">
                            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                        </svg>
                        <p className="text-lg font-medium">No products found</p>
                        <p className="text-sm">Try a different search or category</p>
                    </div>
                )}
            </div>
        </section>
    );
}
