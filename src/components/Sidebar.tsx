import type { ViewType } from '../types';

interface SidebarProps {
    activeView: ViewType;
    onViewChange: (view: ViewType) => void;
    inventoryAlertCount: number;
}

const navItems: { view: ViewType; label: string; icon: JSX.Element }[] = [
    {
        view: 'register',
        label: 'Register',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M2 17h20" /><path d="M12 17v4" /><path d="M8 21h8" />
            </svg>
        ),
    },
    {
        view: 'analytics',
        label: 'Analytics',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" />
            </svg>
        ),
    },
    {
        view: 'inventory',
        label: 'Inventory',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" />
            </svg>
        ),
    },
    {
        view: 'history',
        label: 'History',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" />
            </svg>
        ),
    },
];

export default function Sidebar({ activeView, onViewChange, inventoryAlertCount }: SidebarProps) {
    return (
        <aside className="w-[78px] bg-[var(--color-sidebar)] flex flex-col items-center py-4 shrink-0">
            <nav className="flex flex-col gap-1 flex-1">
                {navItems.map((item) => (
                    <button
                        key={item.view}
                        onClick={() => onViewChange(item.view)}
                        className={`
              w-[62px] h-[62px] flex flex-col items-center justify-center gap-1 rounded-xl transition-all duration-200 relative
              ${activeView === item.view
                                ? 'bg-[var(--color-sidebar-active)] text-white shadow-lg shadow-black/20'
                                : 'text-gray-400 hover:bg-[var(--color-sidebar-hover)] hover:text-gray-200'
                            }
            `}
                        title={item.label}
                    >
                        {item.icon}
                        <span className="text-[10px] font-medium">{item.label}</span>
                        {item.view === 'inventory' && inventoryAlertCount > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-5 h-5 bg-[var(--color-danger)] text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                                {inventoryAlertCount}
                            </span>
                        )}
                    </button>
                ))}
            </nav>

            {/* Settings at bottom */}
            <button
                className="w-[62px] h-[62px] flex flex-col items-center justify-center gap-1 rounded-xl text-gray-400 hover:bg-[var(--color-sidebar-hover)] hover:text-gray-200 transition-all duration-200"
                title="Settings"
            >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                <span className="text-[10px] font-medium">Settings</span>
            </button>
        </aside>
    );
}
