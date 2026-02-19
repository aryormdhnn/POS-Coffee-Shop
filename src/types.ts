// ===== MENU & PRODUCTS =====
export interface DrinkCustomization {
    size: 'small' | 'medium' | 'large';
    sugar: 'none' | 'less' | 'normal' | 'extra';
    ice: 'none' | 'less' | 'normal' | 'extra';
    toppings: string[];
}

export interface MenuItem {
    id: string;
    name: string;
    category: 'coffee' | 'non-coffee' | 'tea' | 'food' | 'pastry';
    basePrice: number;
    emoji: string;
    image: string;
    color: string;
    isCustomizable: boolean;
    available: boolean;
}

export interface CartItem {
    id: string; // unique cart-line id
    product: MenuItem;
    quantity: number;
    customization?: DrinkCustomization;
    notes: string;
    totalPrice: number;
}

// ===== ORDER & QUEUE =====
export type OrderType = 'dine-in' | 'takeaway';
export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';
export type PaymentMethod = 'cash' | 'card' | 'qr' | 'ewallet';

export interface Order {
    id: string;
    customerName: string;
    items: CartItem[];
    orderType: OrderType;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    subtotal: number;
    tax: number;
    total: number;
    createdAt: string;
    completedAt?: string;
    notes: string;
}

// ===== INVENTORY =====
export interface IngredientItem {
    id: string;
    name: string;
    stock: number;
    maxStock: number;
    unit: string;
    category: 'beans' | 'milk' | 'syrup' | 'powder' | 'topping' | 'cups' | 'other';
    costPerUnit: number;
    status: 'critical' | 'low' | 'ok';
    autoDeduct: boolean;
}

// ===== CUSTOMERS & LOYALTY =====
export interface Customer {
    id: string;
    name: string;
    phone: string;
    email: string;
    totalOrders: number;
    totalSpent: number;
    loyaltyPoints: number;
    tier: 'bronze' | 'silver' | 'gold' | 'platinum';
    joinDate: string;
    lastVisit: string;
    favoriteItem: string;
}

export interface LoyaltyReward {
    id: string;
    name: string;
    pointsCost: number;
    description: string;
    emoji: string;
}

// ===== STAFF =====
export type StaffRole = 'manager' | 'barista' | 'cashier';

export interface StaffMember {
    id: string;
    name: string;
    role: StaffRole;
    avatar: string;
    phone: string;
    schedule: ShiftSchedule[];
    isOnDuty: boolean;
}

export interface ShiftSchedule {
    day: string;
    start: string;
    end: string;
}

// ===== TRANSACTION HISTORY =====
export interface Transaction {
    id: string;
    orderId: string;
    time: string;
    customerName: string;
    items: string;
    itemCount: number;
    payment: PaymentMethod;
    total: number;
    status: 'completed' | 'refunded' | 'voided';
    orderType: OrderType;
}

// ===== SETTINGS =====
export interface ShopSettings {
    taxRate: number;
    serviceCharge: number;
    paymentMethods: PaymentMethod[];
    printerEnabled: boolean;
    receiptHeader: string;
    receiptFooter: string;
}

// ===== APP =====
export type ViewType = 'register' | 'queue' | 'analytics' | 'inventory' | 'customers' | 'history' | 'staff' | 'settings';

export const SIZE_PRICES: Record<string, number> = { small: 0, medium: 0.5, large: 1.0 };
export const TOPPING_PRICE = 0.5;
export const TOPPINGS_LIST = ['Boba', 'Jelly', 'Pudding', 'Cream Cheese', 'Whipped Cream', 'Chocolate Chips'];
