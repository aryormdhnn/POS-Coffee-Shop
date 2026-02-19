export interface Product {
    id: string;
    name: string;
    price: number;
    category: 'food' | 'drinks' | 'snacks' | 'desserts';
    emoji: string;
    color: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface Transaction {
    id: string;
    time: string;
    items: string;
    itemCount: number;
    payment: 'cash' | 'card' | 'qr';
    total: number;
    status: 'completed' | 'refunded' | 'pending';
}

export interface InventoryItem {
    id: string;
    name: string;
    stock: number;
    maxStock: number;
    unit: string;
    status: 'critical' | 'low' | 'ok';
    category: string;
}

export type ViewType = 'register' | 'analytics' | 'inventory' | 'history';
