import type { Product, Transaction, InventoryItem } from './types';

export const products: Product[] = [
    { id: 'p1', name: 'Classic Burger', price: 8.99, category: 'food', emoji: '🍔', color: '#fef3c7' },
    { id: 'p2', name: 'Margherita Pizza', price: 12.99, category: 'food', emoji: '🍕', color: '#fee2e2' },
    { id: 'p3', name: 'Caesar Salad', price: 7.49, category: 'food', emoji: '🥗', color: '#d1fae5' },
    { id: 'p4', name: 'Grilled Chicken', price: 11.99, category: 'food', emoji: '🍗', color: '#fed7aa' },
    { id: 'p5', name: 'Pasta Carbonara', price: 10.49, category: 'food', emoji: '🍝', color: '#fef9c3' },
    { id: 'p6', name: 'Fish & Chips', price: 9.99, category: 'food', emoji: '🐟', color: '#dbeafe' },
    { id: 'p7', name: 'Iced Latte', price: 4.99, category: 'drinks', emoji: '☕', color: '#f5f0e8' },
    { id: 'p8', name: 'Fresh Orange Juice', price: 3.99, category: 'drinks', emoji: '🍊', color: '#ffedd5' },
    { id: 'p9', name: 'Matcha Green Tea', price: 5.49, category: 'drinks', emoji: '🍵', color: '#dcfce7' },
    { id: 'p10', name: 'Mango Smoothie', price: 5.99, category: 'drinks', emoji: '🥭', color: '#fef3c7' },
    { id: 'p11', name: 'Sparkling Water', price: 2.49, category: 'drinks', emoji: '💧', color: '#e0f2fe' },
    { id: 'p12', name: 'Berry Mojito', price: 6.49, category: 'drinks', emoji: '🍹', color: '#fce7f3' },
    { id: 'p13', name: 'Nachos Supreme', price: 6.99, category: 'snacks', emoji: '🌮', color: '#fef3c7' },
    { id: 'p14', name: 'Spring Rolls', price: 5.49, category: 'snacks', emoji: '🥟', color: '#f0fdf4' },
    { id: 'p15', name: 'French Fries', price: 3.99, category: 'snacks', emoji: '🍟', color: '#fefce8' },
    { id: 'p16', name: 'Onion Rings', price: 4.49, category: 'snacks', emoji: '🧅', color: '#fff7ed' },
    { id: 'p17', name: 'Chocolate Cake', price: 6.99, category: 'desserts', emoji: '🍫', color: '#f5e6d3' },
    { id: 'p18', name: 'Cheesecake', price: 7.49, category: 'desserts', emoji: '🍰', color: '#fef3c7' },
    { id: 'p19', name: 'Ice Cream Sundae', price: 5.99, category: 'desserts', emoji: '🍨', color: '#fce7f3' },
    { id: 'p20', name: 'Tiramisu', price: 8.49, category: 'desserts', emoji: '☕', color: '#f5f0e8' },
];

export const transactions: Transaction[] = [
    { id: 'TXN-1042', time: '09:15 AM', items: 'Classic Burger, Iced Latte', itemCount: 2, payment: 'card', total: 13.98, status: 'completed' },
    { id: 'TXN-1041', time: '09:02 AM', items: 'Margherita Pizza, Mango Smoothie', itemCount: 2, payment: 'cash', total: 18.98, status: 'completed' },
    { id: 'TXN-1040', time: '08:48 AM', items: 'Caesar Salad', itemCount: 1, payment: 'qr', total: 7.49, status: 'completed' },
    { id: 'TXN-1039', time: '08:30 AM', items: 'Nachos Supreme, French Fries, Berry Mojito', itemCount: 3, payment: 'card', total: 17.47, status: 'completed' },
    { id: 'TXN-1038', time: '08:15 AM', items: 'Grilled Chicken, Matcha Green Tea', itemCount: 2, payment: 'cash', total: 17.48, status: 'refunded' },
    { id: 'TXN-1037', time: '08:01 AM', items: 'Chocolate Cake, Iced Latte', itemCount: 2, payment: 'card', total: 11.98, status: 'completed' },
    { id: 'TXN-1036', time: '07:45 AM', items: 'Pasta Carbonara', itemCount: 1, payment: 'qr', total: 10.49, status: 'pending' },
    { id: 'TXN-1035', time: '07:30 AM', items: 'Fish & Chips, Sparkling Water', itemCount: 2, payment: 'cash', total: 12.48, status: 'completed' },
    { id: 'TXN-1034', time: '07:15 AM', items: 'Cheesecake, Fresh Orange Juice', itemCount: 2, payment: 'card', total: 11.48, status: 'completed' },
    { id: 'TXN-1033', time: '07:00 AM', items: 'Spring Rolls, Ice Cream Sundae', itemCount: 2, payment: 'cash', total: 11.48, status: 'completed' },
    { id: 'TXN-1032', time: '06:45 AM', items: 'Tiramisu, Matcha Green Tea', itemCount: 2, payment: 'qr', total: 13.98, status: 'completed' },
    { id: 'TXN-1031', time: '06:30 AM', items: 'Classic Burger, French Fries, Mango Smoothie', itemCount: 3, payment: 'card', total: 18.97, status: 'completed' },
];

export const inventoryItems: InventoryItem[] = [
    { id: 'inv1', name: 'Burger Buns', stock: 5, maxStock: 100, unit: 'pcs', status: 'critical', category: 'Bakery' },
    { id: 'inv2', name: 'Mozzarella Cheese', stock: 3, maxStock: 50, unit: 'kg', status: 'critical', category: 'Dairy' },
    { id: 'inv3', name: 'Chicken Breast', stock: 12, maxStock: 60, unit: 'kg', status: 'low', category: 'Meat' },
    { id: 'inv4', name: 'Lettuce', stock: 8, maxStock: 40, unit: 'pcs', status: 'low', category: 'Produce' },
    { id: 'inv5', name: 'Coffee Beans', stock: 15, maxStock: 80, unit: 'kg', status: 'low', category: 'Beverages' },
    { id: 'inv6', name: 'Orange Juice', stock: 10, maxStock: 48, unit: 'bottles', status: 'low', category: 'Beverages' },
    { id: 'inv7', name: 'Matcha Powder', stock: 18, maxStock: 30, unit: 'packs', status: 'low', category: 'Beverages' },
    { id: 'inv8', name: 'Pizza Dough', stock: 35, maxStock: 60, unit: 'pcs', status: 'ok', category: 'Bakery' },
    { id: 'inv9', name: 'French Fry Mix', stock: 40, maxStock: 50, unit: 'kg', status: 'ok', category: 'Frozen' },
    { id: 'inv10', name: 'Tomato Sauce', stock: 45, maxStock: 60, unit: 'bottles', status: 'ok', category: 'Sauces' },
    { id: 'inv11', name: 'Napkins', stock: 200, maxStock: 500, unit: 'pcs', status: 'ok', category: 'Supplies' },
    { id: 'inv12', name: 'Pasta', stock: 30, maxStock: 40, unit: 'kg', status: 'ok', category: 'Dry Goods' },
];

export const chartLabels = ['6AM', '7AM', '8AM', '9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM'];
export const revenueData = [120, 280, 450, 520, 390, 680, 920, 850, 610, 480, 720, 580];
export const ordersData = [4, 8, 12, 15, 10, 18, 25, 22, 16, 12, 19, 15];

export const topProducts = [
    { name: 'Classic Burger', sales: 42, revenue: 377.58, trend: 12 },
    { name: 'Iced Latte', sales: 38, revenue: 189.62, trend: 8 },
    { name: 'Margherita Pizza', sales: 31, revenue: 402.69, trend: -3 },
    { name: 'French Fries', sales: 28, revenue: 111.72, trend: 15 },
    { name: 'Mango Smoothie', sales: 24, revenue: 143.76, trend: 5 },
];
