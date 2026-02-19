import type { MenuItem, Order, IngredientItem, Customer, LoyaltyReward, StaffMember, Transaction } from './types';

// ===== COFFEE MENU =====
export const menuItems: MenuItem[] = [
    // Coffee
    { id: 'm1', name: 'Espresso', category: 'coffee', basePrice: 3.50, emoji: '☕', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=400&fit=crop&crop=center&q=80', color: '#f5e6d3', isCustomizable: true, available: true },
    { id: 'm2', name: 'Americano', category: 'coffee', basePrice: 4.00, emoji: '☕', image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=400&h=400&fit=crop&crop=center&q=80', color: '#e8d5c4', isCustomizable: true, available: true },
    { id: 'm3', name: 'Cappuccino', category: 'coffee', basePrice: 4.50, emoji: '☕', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop&crop=center&q=80', color: '#f0e0d0', isCustomizable: true, available: true },
    { id: 'm4', name: 'Café Latte', category: 'coffee', basePrice: 4.50, emoji: '🥛', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=400&fit=crop&crop=center&q=80', color: '#fef3e2', isCustomizable: true, available: true },
    { id: 'm5', name: 'Mocha', category: 'coffee', basePrice: 5.00, emoji: '🍫', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=400&fit=crop&crop=center&q=80', color: '#e6d2c0', isCustomizable: true, available: true },
    { id: 'm6', name: 'Caramel Macchiato', category: 'coffee', basePrice: 5.50, emoji: '🍯', image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop&crop=center&q=80', color: '#fdecd0', isCustomizable: true, available: true },
    { id: 'm7', name: 'Flat White', category: 'coffee', basePrice: 4.50, emoji: '☕', image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=400&h=400&fit=crop&crop=center&q=80', color: '#f5ebe0', isCustomizable: true, available: true },
    { id: 'm8', name: 'Affogato', category: 'coffee', basePrice: 5.50, emoji: '🍨', image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&h=400&fit=crop&crop=center&q=80', color: '#fce7f3', isCustomizable: false, available: true },

    // Non-Coffee
    { id: 'm9', name: 'Chocolate', category: 'non-coffee', basePrice: 4.50, emoji: '🍫', image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=400&fit=crop&crop=center&q=80', color: '#f5e6d3', isCustomizable: true, available: true },
    { id: 'm10', name: 'Vanilla Milkshake', category: 'non-coffee', basePrice: 5.00, emoji: '🥤', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop&crop=center&q=80', color: '#fef9c3', isCustomizable: true, available: true },
    { id: 'm11', name: 'Strawberry Smoothie', category: 'non-coffee', basePrice: 5.50, emoji: '🍓', image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=400&fit=crop&crop=center&q=80', color: '#fce7f3', isCustomizable: true, available: true },
    { id: 'm12', name: 'Mango Juice', category: 'non-coffee', basePrice: 4.00, emoji: '🥭', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=400&fit=crop&crop=center&q=80', color: '#fef3c7', isCustomizable: false, available: true },

    // Tea
    { id: 'm13', name: 'Matcha Latte', category: 'tea', basePrice: 5.00, emoji: '🍵', image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=400&fit=crop&crop=center&q=80', color: '#dcfce7', isCustomizable: true, available: true },
    { id: 'm14', name: 'Earl Grey', category: 'tea', basePrice: 3.50, emoji: '🫖', image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=400&h=400&fit=crop&crop=center&q=80', color: '#e0e7ff', isCustomizable: true, available: true },
    { id: 'm15', name: 'Jasmine Tea', category: 'tea', basePrice: 3.50, emoji: '🌸', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop&crop=center&q=80', color: '#fdf2f8', isCustomizable: true, available: true },
    { id: 'm16', name: 'Thai Tea', category: 'tea', basePrice: 4.50, emoji: '🧋', image: 'https://images.unsplash.com/photo-1558857563-b371033873b8?w=400&h=400&fit=crop&crop=center&q=80', color: '#ffedd5', isCustomizable: true, available: true },

    // Food
    { id: 'm17', name: 'Club Sandwich', category: 'food', basePrice: 7.50, emoji: '🥪', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=400&fit=crop&crop=center&q=80', color: '#fef3c7', isCustomizable: false, available: true },
    { id: 'm18', name: 'Chicken Wrap', category: 'food', basePrice: 6.50, emoji: '🌯', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=400&fit=crop&crop=center&q=80', color: '#f0fdf4', isCustomizable: false, available: true },
    { id: 'm19', name: 'Caesar Salad', category: 'food', basePrice: 6.00, emoji: '🥗', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=400&fit=crop&crop=center&q=80', color: '#d1fae5', isCustomizable: false, available: true },

    // Pastry
    { id: 'm20', name: 'Croissant', category: 'pastry', basePrice: 3.00, emoji: '🥐', image: 'https://images.unsplash.com/photo-1662116765994-1e4200a0f17c?w=400&h=400&fit=crop&crop=center&q=80', color: '#fef3c7', isCustomizable: false, available: true },
    { id: 'm21', name: 'Blueberry Muffin', category: 'pastry', basePrice: 3.50, emoji: '🧁', image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=400&fit=crop&crop=center&q=80', color: '#e0e7ff', isCustomizable: false, available: true },
    { id: 'm22', name: 'Chocolate Cookie', category: 'pastry', basePrice: 2.50, emoji: '🍪', image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=400&fit=crop&crop=center&q=80', color: '#f5e6d3', isCustomizable: false, available: true },
    { id: 'm23', name: 'Cheesecake', category: 'pastry', basePrice: 5.00, emoji: '🍰', image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400&h=400&fit=crop&crop=center&q=80', color: '#fef9c3', isCustomizable: false, available: true },
    { id: 'm24', name: 'Tiramisu', category: 'pastry', basePrice: 5.50, emoji: '🍮', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop&crop=center&q=80', color: '#f5e6d3', isCustomizable: false, available: true },
];

// ===== ORDER QUEUE =====
export const mockOrders: Order[] = [
    {
        id: 'Q-001', customerName: 'Alex', items: [], orderType: 'dine-in', status: 'preparing',
        paymentMethod: 'card', subtotal: 9.50, tax: 0.95, total: 10.45, createdAt: '09:02 AM', notes: '',
    },
    {
        id: 'Q-002', customerName: 'Maya', items: [], orderType: 'takeaway', status: 'pending',
        paymentMethod: 'qr', subtotal: 5.00, tax: 0.50, total: 5.50, createdAt: '09:05 AM', notes: 'Extra hot',
    },
    {
        id: 'Q-003', customerName: 'Rizky', items: [], orderType: 'dine-in', status: 'pending',
        paymentMethod: 'cash', subtotal: 12.50, tax: 1.25, total: 13.75, createdAt: '09:08 AM', notes: '',
    },
    {
        id: 'Q-004', customerName: 'Sarah', items: [], orderType: 'takeaway', status: 'preparing',
        paymentMethod: 'ewallet', subtotal: 8.00, tax: 0.80, total: 8.80, createdAt: '09:12 AM', notes: 'Less sugar',
    },
    {
        id: 'Q-005', customerName: 'Budi', items: [], orderType: 'dine-in', status: 'ready',
        paymentMethod: 'cash', subtotal: 15.00, tax: 1.50, total: 16.50, createdAt: '08:55 AM', notes: '',
    },
];

// ===== INVENTORY =====
export const ingredientItems: IngredientItem[] = [
    { id: 'i1', name: 'Arabica Beans', stock: 3, maxStock: 50, unit: 'kg', category: 'beans', costPerUnit: 24.00, status: 'critical', autoDeduct: true },
    { id: 'i2', name: 'Robusta Beans', stock: 8, maxStock: 50, unit: 'kg', category: 'beans', costPerUnit: 18.00, status: 'low', autoDeduct: true },
    { id: 'i3', name: 'Fresh Milk', stock: 5, maxStock: 30, unit: 'liters', category: 'milk', costPerUnit: 3.50, status: 'low', autoDeduct: true },
    { id: 'i4', name: 'Oat Milk', stock: 12, maxStock: 20, unit: 'liters', category: 'milk', costPerUnit: 5.00, status: 'ok', autoDeduct: true },
    { id: 'i5', name: 'Vanilla Syrup', stock: 2, maxStock: 15, unit: 'bottles', category: 'syrup', costPerUnit: 8.00, status: 'critical', autoDeduct: true },
    { id: 'i6', name: 'Caramel Syrup', stock: 6, maxStock: 15, unit: 'bottles', category: 'syrup', costPerUnit: 8.00, status: 'low', autoDeduct: true },
    { id: 'i7', name: 'Hazelnut Syrup', stock: 9, maxStock: 15, unit: 'bottles', category: 'syrup', costPerUnit: 8.50, status: 'ok', autoDeduct: true },
    { id: 'i8', name: 'Chocolate Sauce', stock: 7, maxStock: 20, unit: 'bottles', category: 'syrup', costPerUnit: 6.00, status: 'low', autoDeduct: true },
    { id: 'i9', name: 'Matcha Powder', stock: 4, maxStock: 10, unit: 'kg', category: 'powder', costPerUnit: 32.00, status: 'low', autoDeduct: true },
    { id: 'i10', name: 'Cocoa Powder', stock: 6, maxStock: 10, unit: 'kg', category: 'powder', costPerUnit: 15.00, status: 'ok', autoDeduct: true },
    { id: 'i11', name: 'Boba Pearls', stock: 15, maxStock: 30, unit: 'kg', category: 'topping', costPerUnit: 10.00, status: 'ok', autoDeduct: true },
    { id: 'i12', name: 'Whipped Cream', stock: 8, maxStock: 20, unit: 'cans', category: 'topping', costPerUnit: 4.50, status: 'ok', autoDeduct: true },
    { id: 'i13', name: 'Paper Cups (M)', stock: 50, maxStock: 500, unit: 'pcs', category: 'cups', costPerUnit: 0.15, status: 'low', autoDeduct: true },
    { id: 'i14', name: 'Paper Cups (L)', stock: 120, maxStock: 500, unit: 'pcs', category: 'cups', costPerUnit: 0.18, status: 'ok', autoDeduct: true },
    { id: 'i15', name: 'Cup Lids', stock: 200, maxStock: 500, unit: 'pcs', category: 'cups', costPerUnit: 0.08, status: 'ok', autoDeduct: true },
    { id: 'i16', name: 'Sugar Packets', stock: 300, maxStock: 1000, unit: 'pcs', category: 'other', costPerUnit: 0.02, status: 'ok', autoDeduct: false },
];

// ===== CUSTOMERS =====
export const customers: Customer[] = [
    { id: 'c1', name: 'Anya Putri', phone: '+62 812-3456-789', email: 'anya@email.com', totalOrders: 48, totalSpent: 312.50, loyaltyPoints: 620, tier: 'gold', joinDate: '2025-03-15', lastVisit: '2026-02-19', favoriteItem: 'Café Latte' },
    { id: 'c2', name: 'Budi Santoso', phone: '+62 813-5678-901', email: 'budi@email.com', totalOrders: 35, totalSpent: 225.00, loyaltyPoints: 450, tier: 'silver', joinDate: '2025-06-20', lastVisit: '2026-02-18', favoriteItem: 'Cappuccino' },
    { id: 'c3', name: 'Citra Dewi', phone: '+62 857-8901-234', email: 'citra@email.com', totalOrders: 72, totalSpent: 520.00, loyaltyPoints: 1040, tier: 'platinum', joinDate: '2024-11-01', lastVisit: '2026-02-19', favoriteItem: 'Matcha Latte' },
    { id: 'c4', name: 'Dimas Pratama', phone: '+62 878-2345-678', email: 'dimas@email.com', totalOrders: 15, totalSpent: 95.50, loyaltyPoints: 190, tier: 'bronze', joinDate: '2025-12-05', lastVisit: '2026-02-15', favoriteItem: 'Americano' },
    { id: 'c5', name: 'Elsa Widya', phone: '+62 821-6789-012', email: 'elsa@email.com', totalOrders: 28, totalSpent: 180.00, loyaltyPoints: 360, tier: 'silver', joinDate: '2025-08-10', lastVisit: '2026-02-17', favoriteItem: 'Caramel Macchiato' },
    { id: 'c6', name: 'Fajar Rahman', phone: '+62 856-0123-456', email: 'fajar@email.com', totalOrders: 8, totalSpent: 52.00, loyaltyPoints: 100, tier: 'bronze', joinDate: '2026-01-15', lastVisit: '2026-02-14', favoriteItem: 'Mocha' },
];

export const loyaltyRewards: LoyaltyReward[] = [
    { id: 'r1', name: 'Free Espresso', pointsCost: 100, description: 'Redeem for a free espresso shot', emoji: '☕' },
    { id: 'r2', name: 'Free Pastry', pointsCost: 200, description: 'Any pastry item free', emoji: '🥐' },
    { id: 'r3', name: 'Free Drink (M)', pointsCost: 350, description: 'Any medium drink on the house', emoji: '🥤' },
    { id: 'r4', name: '20% Off Order', pointsCost: 500, description: '20% discount on entire order', emoji: '💰' },
    { id: 'r5', name: 'Free Drink (L)', pointsCost: 600, description: 'Any large drink free', emoji: '🧋' },
];

// ===== STAFF =====
export const staffMembers: StaffMember[] = [
    {
        id: 's1', name: 'Jane Doe', role: 'manager', avatar: 'JD', phone: '+62 812-0001-111', isOnDuty: true,
        schedule: [{ day: 'Mon-Fri', start: '07:00', end: '15:00' }, { day: 'Sat', start: '08:00', end: '14:00' }]
    },
    {
        id: 's2', name: 'Ari Wibowo', role: 'barista', avatar: 'AW', phone: '+62 813-0002-222', isOnDuty: true,
        schedule: [{ day: 'Mon-Fri', start: '07:00', end: '15:00' }, { day: 'Sun', start: '09:00', end: '15:00' }]
    },
    {
        id: 's3', name: 'Siti Nurhaliza', role: 'barista', avatar: 'SN', phone: '+62 857-0003-333', isOnDuty: false,
        schedule: [{ day: 'Mon-Fri', start: '14:00', end: '22:00' }, { day: 'Sat', start: '14:00', end: '22:00' }]
    },
    {
        id: 's4', name: 'Reza Arap', role: 'cashier', avatar: 'RA', phone: '+62 878-0004-444', isOnDuty: true,
        schedule: [{ day: 'Mon-Fri', start: '07:00', end: '15:00' }]
    },
    {
        id: 's5', name: 'Lina Mariam', role: 'barista', avatar: 'LM', phone: '+62 821-0005-555', isOnDuty: false,
        schedule: [{ day: 'Tue-Sat', start: '10:00', end: '18:00' }]
    },
];

// ===== TRANSACTIONS =====
export const transactionHistory: Transaction[] = [
    { id: 'TXN-1050', orderId: 'Q-050', time: '09:15 AM', customerName: 'Anya Putri', items: 'Café Latte (L), Croissant', itemCount: 2, payment: 'card', total: 8.50, status: 'completed', orderType: 'dine-in' },
    { id: 'TXN-1049', orderId: 'Q-049', time: '09:02 AM', customerName: 'Walk-in', items: 'Cappuccino (M), Blueberry Muffin', itemCount: 2, payment: 'cash', total: 8.80, status: 'completed', orderType: 'takeaway' },
    { id: 'TXN-1048', orderId: 'Q-048', time: '08:48 AM', customerName: 'Budi Santoso', items: 'Americano (L)', itemCount: 1, payment: 'qr', total: 5.50, status: 'completed', orderType: 'dine-in' },
    { id: 'TXN-1047', orderId: 'Q-047', time: '08:30 AM', customerName: 'Walk-in', items: 'Matcha Latte (M), Cheesecake', itemCount: 2, payment: 'ewallet', total: 11.55, status: 'refunded', orderType: 'takeaway' },
    { id: 'TXN-1046', orderId: 'Q-046', time: '08:15 AM', customerName: 'Citra Dewi', items: 'Caramel Macchiato (L), Thai Tea (M)', itemCount: 2, payment: 'card', total: 11.55, status: 'completed', orderType: 'dine-in' },
    { id: 'TXN-1045', orderId: 'Q-045', time: '08:01 AM', customerName: 'Walk-in', items: 'Espresso, Chocolate Cookie', itemCount: 2, payment: 'cash', total: 6.60, status: 'completed', orderType: 'takeaway' },
    { id: 'TXN-1044', orderId: 'Q-044', time: '07:45 AM', customerName: 'Dimas Pratama', items: 'Flat White (M)', itemCount: 1, payment: 'qr', total: 5.50, status: 'voided', orderType: 'dine-in' },
    { id: 'TXN-1043', orderId: 'Q-043', time: '07:30 AM', customerName: 'Walk-in', items: 'Earl Grey (M), Club Sandwich', itemCount: 2, payment: 'cash', total: 12.10, status: 'completed', orderType: 'takeaway' },
    { id: 'TXN-1042', orderId: 'Q-042', time: '07:15 AM', customerName: 'Elsa Widya', items: 'Mocha (L), Tiramisu', itemCount: 2, payment: 'card', total: 12.65, status: 'completed', orderType: 'dine-in' },
    { id: 'TXN-1041', orderId: 'Q-041', time: '07:00 AM', customerName: 'Walk-in', items: 'Vanilla Milkshake (M)', itemCount: 1, payment: 'ewallet', total: 6.05, status: 'completed', orderType: 'takeaway' },
];

// ===== ANALYTICS DATA =====
export const chartLabels = ['7AM', '8AM', '9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM'];
export const revenueData = [85, 320, 480, 390, 520, 780, 650, 420, 380, 310, 450, 280];
export const ordersData = [3, 10, 15, 12, 16, 24, 20, 13, 11, 9, 14, 8];

export const bestSellers = [
    { name: 'Café Latte', sales: 52, revenue: 257.40, trend: 15 },
    { name: 'Cappuccino', sales: 45, revenue: 222.75, trend: 8 },
    { name: 'Caramel Macchiato', sales: 38, revenue: 230.90, trend: 12 },
    { name: 'Matcha Latte', sales: 31, revenue: 170.50, trend: -2 },
    { name: 'Americano', sales: 28, revenue: 123.20, trend: 5 },
    { name: 'Croissant', sales: 24, revenue: 72.00, trend: 20 },
];

export const peakHours = [
    { hour: '8-9 AM', orders: 25, label: 'Morning Rush' },
    { hour: '12-1 PM', orders: 24, label: 'Lunch Peak' },
    { hour: '2-3 PM', orders: 16, label: 'Afternoon' },
    { hour: '5-6 PM', orders: 14, label: 'Evening' },
];
