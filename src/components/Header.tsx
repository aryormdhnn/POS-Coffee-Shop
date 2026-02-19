import { useState, useEffect } from 'react';

interface HeaderProps {
    onSearch: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
    const [time, setTime] = useState('');

    useEffect(() => {
        const update = () => {
            const now = new Date();
            setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
        };
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <header className="h-16 bg-white border-b border-[var(--color-border)] flex items-center px-5 gap-4 shrink-0 z-20">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mr-4">
                <div className="w-9 h-9 bg-[var(--color-primary)] rounded-xl flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <rect x="2" y="2" width="9" height="9" rx="2" fill="white" />
                        <rect x="13" y="2" width="9" height="9" rx="2" fill="white" opacity="0.7" />
                        <rect x="2" y="13" width="9" height="9" rx="2" fill="white" opacity="0.7" />
                        <rect x="13" y="13" width="9" height="9" rx="2" fill="white" opacity="0.4" />
                    </svg>
                </div>
                <span className="text-lg font-bold text-[var(--color-text)]">
                    Swift<span className="text-[var(--color-primary)]">POS</span>
                </span>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-md relative">
                <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]"
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                >
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                <input
                    type="text"
                    placeholder="Search products... (Ctrl+K)"
                    onChange={(e) => onSearch(e.target.value)}
                    className="w-full h-10 pl-10 pr-4 rounded-xl bg-[var(--color-bg)] border border-transparent 
            focus:border-[var(--color-primary)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20
            text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-secondary)] transition-all"
                />
            </div>

            {/* Right section */}
            <div className="flex items-center gap-4 ml-auto">
                <span className="text-sm font-mono text-[var(--color-text-secondary)] bg-[var(--color-bg)] px-3 py-1.5 rounded-lg">
                    {time}
                </span>

                {/* Notification */}
                <button className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[var(--color-bg)] transition-colors text-[var(--color-text-secondary)]">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    <span className="absolute top-1.5 right-1.5 w-4.5 h-4.5 bg-[var(--color-danger)] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                        3
                    </span>
                </button>

                {/* User */}
                <div className="flex items-center gap-2.5 pl-4 border-l border-[var(--color-border)]">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-purple-500 flex items-center justify-center text-white text-xs font-semibold">
                        JD
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-[var(--color-text)] leading-tight">Jane Doe</span>
                        <span className="text-xs text-[var(--color-text-secondary)] leading-tight">Cashier</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
