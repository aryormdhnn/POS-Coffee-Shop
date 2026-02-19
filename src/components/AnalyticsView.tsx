import { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { chartLabels, revenueData, ordersData, bestSellers, peakHours } from '../data';

Chart.register(...registerables);

export default function AnalyticsView() {
    const chartRef = useRef<HTMLCanvasElement>(null);
    const chartInstance = useRef<Chart | null>(null);

    useEffect(() => {
        if (!chartRef.current) return;
        if (chartInstance.current) chartInstance.current.destroy();

        chartInstance.current = new Chart(chartRef.current, {
            type: 'bar',
            data: {
                labels: chartLabels,
                datasets: [
                    {
                        label: 'Revenue ($)',
                        data: revenueData,
                        backgroundColor: 'rgba(180, 83, 9, 0.7)',
                        borderRadius: 8,
                        borderSkipped: false,
                        yAxisID: 'y',
                    },
                    {
                        label: 'Orders',
                        data: ordersData,
                        type: 'line',
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#10b981',
                        pointRadius: 4,
                        pointHoverRadius: 6,
                        yAxisID: 'y1',
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { intersect: false, mode: 'index' },
                plugins: {
                    legend: { display: false },
                    tooltip: { backgroundColor: '#1a1d2e', titleFont: { family: 'Inter', size: 13 }, bodyFont: { family: 'Inter', size: 12 }, padding: 12, cornerRadius: 10 },
                },
                scales: {
                    x: { grid: { display: false }, ticks: { font: { family: 'Inter', size: 11 }, color: '#6b7294' } },
                    y: { position: 'left', grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { family: 'Inter', size: 11 }, color: '#6b7294', callback: (v) => `$${v}` } },
                    y1: { position: 'right', grid: { display: false }, ticks: { font: { family: 'Inter', size: 11 }, color: '#6b7294' } },
                },
            },
        });
        return () => { chartInstance.current?.destroy(); };
    }, []);

    const totalRevenue = revenueData.reduce((a, b) => a + b, 0);
    const totalOrders = ordersData.reduce((a, b) => a + b, 0);
    const avgOrder = totalRevenue / totalOrders;

    const kpis = [
        { label: "Today's Revenue", value: `$${totalRevenue.toLocaleString()}`, trend: '+12.5%', up: true, emoji: '💰' },
        { label: 'Total Orders', value: totalOrders.toString(), trend: '+8.2%', up: true, emoji: '📦' },
        { label: 'Avg. Order Value', value: `$${avgOrder.toFixed(2)}`, trend: '-2.3%', up: false, emoji: '📊' },
        { label: 'Cups Served', value: '156', trend: '+15%', up: true, emoji: '☕' },
    ];

    return (
        <section className="flex-1 flex flex-col min-h-0 overflow-y-auto pr-1">
            <div className="flex items-center justify-between mb-5">
                <h1 className="text-2xl font-bold text-[var(--color-text)]">Sales Analytics</h1>
                <div className="flex gap-2">
                    {['Today', 'This Week', 'This Month'].map((label, i) => (
                        <button key={label} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${i === 0 ? 'bg-amber-700 text-white shadow-md shadow-amber-700/25' : 'bg-white text-[var(--color-text-secondary)] border border-[var(--color-border)] hover:bg-gray-50'}`}>
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-4 gap-4 mb-5">
                {kpis.map((kpi) => (
                    <div key={kpi.label} className="bg-white rounded-2xl border border-[var(--color-border)] p-4 hover:shadow-md transition-shadow" style={{ animation: 'slideUp 0.3s ease forwards' }}>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-2xl">{kpi.emoji}</span>
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-lg ${kpi.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>{kpi.trend}</span>
                        </div>
                        <p className="text-2xl font-bold text-[var(--color-text)]">{kpi.value}</p>
                        <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{kpi.label}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-5 gap-4 flex-1 min-h-[280px] mb-4">
                {/* Revenue Chart */}
                <div className="col-span-3 bg-white rounded-2xl border border-[var(--color-border)] p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-bold text-[var(--color-text)]">Revenue Overview</h3>
                        <div className="flex items-center gap-4 text-xs text-[var(--color-text-secondary)]">
                            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-700" /> Revenue</span>
                            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Orders</span>
                        </div>
                    </div>
                    <div className="h-[calc(100%-40px)]"><canvas ref={chartRef} /></div>
                </div>

                {/* Best Sellers */}
                <div className="col-span-2 bg-white rounded-2xl border border-[var(--color-border)] p-5">
                    <h3 className="text-base font-bold text-[var(--color-text)] mb-4">☕ Best Selling Drinks</h3>
                    <div className="flex flex-col gap-3">
                        {bestSellers.map((p, i) => (
                            <div key={p.name} className="flex items-center gap-3">
                                <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${i < 3 ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-500'}`}>{i + 1}</span>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-[var(--color-text)] truncate">{p.name}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <div className="flex-1 h-1.5 bg-[var(--color-bg)] rounded-full overflow-hidden">
                                            <div className="h-full bg-amber-600 rounded-full transition-all duration-500" style={{ width: `${(p.sales / bestSellers[0].sales) * 100}%` }} />
                                        </div>
                                        <span className="text-xs text-[var(--color-text-secondary)]">{p.sales}</span>
                                    </div>
                                </div>
                                <span className={`text-[10px] font-semibold ${p.trend >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>{p.trend >= 0 ? '+' : ''}{p.trend}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Peak Hours */}
            <div className="bg-white rounded-2xl border border-[var(--color-border)] p-5 mb-2">
                <h3 className="text-base font-bold text-[var(--color-text)] mb-4">🕐 Peak Hours</h3>
                <div className="grid grid-cols-4 gap-3">
                    {peakHours.map((ph) => (
                        <div key={ph.hour} className="bg-amber-50 rounded-xl p-3 text-center border border-amber-100">
                            <p className="text-sm font-bold text-amber-800">{ph.hour}</p>
                            <p className="text-2xl font-bold text-amber-700 my-1">{ph.orders}</p>
                            <p className="text-xs text-amber-600">{ph.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
