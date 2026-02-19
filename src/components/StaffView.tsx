import { staffMembers } from '../data';

export default function StaffView() {
    const roleColors: Record<string, string> = {
        manager: 'bg-purple-100 text-purple-700 border-purple-200',
        barista: 'bg-amber-100 text-amber-700 border-amber-200',
        cashier: 'bg-blue-100 text-blue-700 border-blue-200',
    };

    const roleEmojis: Record<string, string> = { manager: '👔', barista: '☕', cashier: '💰' };

    const onDuty = staffMembers.filter(s => s.isOnDuty);
    const offDuty = staffMembers.filter(s => !s.isOnDuty);

    return (
        <section className="flex-1 flex flex-col min-h-0 overflow-y-auto pr-1">
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text)]">Staff & Shift</h1>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">{onDuty.length} on duty · {offDuty.length} off duty</p>
                </div>
                <button className="h-10 px-4 rounded-xl bg-amber-700 text-white text-sm font-medium hover:bg-amber-800 active:scale-95 transition-all shadow-md shadow-amber-700/25">+ Add Staff</button>
            </div>

            {/* On Duty */}
            <h3 className="text-sm font-bold text-[var(--color-text)] mb-3 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" /> On Duty
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
                {onDuty.map((staff) => (
                    <div key={staff.id} className="bg-white rounded-2xl border border-[var(--color-border)] p-4 hover:shadow-md transition-shadow" style={{ animation: 'slideUp 0.3s ease forwards' }}>
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white font-bold text-sm">{staff.avatar}</div>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-[var(--color-text)]">{staff.name}</p>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase border ${roleColors[staff.role]}`}>
                                    {roleEmojis[staff.role]} {staff.role}
                                </span>
                            </div>
                            <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-md shadow-emerald-500/30" />
                        </div>
                        <div className="text-xs text-[var(--color-text-secondary)] mb-2">📱 {staff.phone}</div>
                        <div className="bg-[var(--color-bg)] rounded-xl p-2.5">
                            <p className="text-[10px] font-semibold text-[var(--color-text-secondary)] uppercase mb-1.5">Schedule</p>
                            {staff.schedule.map((s, i) => (
                                <div key={i} className="flex justify-between text-xs text-[var(--color-text)]">
                                    <span>{s.day}</span>
                                    <span className="font-medium">{s.start} - {s.end}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Off Duty */}
            <h3 className="text-sm font-bold text-[var(--color-text)] mb-3 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-400" /> Off Duty
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pb-2">
                {offDuty.map((staff) => (
                    <div key={staff.id} className="bg-gray-50 rounded-2xl border border-[var(--color-border)] p-4 opacity-75 hover:opacity-100 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold text-sm">{staff.avatar}</div>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-[var(--color-text)]">{staff.name}</p>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md uppercase border ${roleColors[staff.role]}`}>
                                    {roleEmojis[staff.role]} {staff.role}
                                </span>
                            </div>
                        </div>
                        <div className="text-xs text-[var(--color-text-secondary)] mb-2">📱 {staff.phone}</div>
                        <div className="bg-white rounded-xl p-2.5">
                            <p className="text-[10px] font-semibold text-[var(--color-text-secondary)] uppercase mb-1.5">Schedule</p>
                            {staff.schedule.map((s, i) => (
                                <div key={i} className="flex justify-between text-xs text-[var(--color-text)]">
                                    <span>{s.day}</span><span className="font-medium">{s.start} - {s.end}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
