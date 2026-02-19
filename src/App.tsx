import { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import RegisterView from './components/ProductGrid';
import OrderPanel from './components/OrderPanel';
import OrderQueueView from './components/OrderQueueView';
import AnalyticsView from './components/AnalyticsView';
import InventoryView from './components/InventoryView';
import CustomersView from './components/CustomersView';
import HistoryView from './components/HistoryView';
import StaffView from './components/StaffView';
import SettingsView from './components/SettingsView';
import CheckoutModal from './components/CheckoutModal';
import { menuItems, mockOrders, ingredientItems } from './data';
import type { ViewType, CartItem, OrderType, Order, OrderStatus, PaymentMethod } from './types';

function App() {
  const [activeView, setActiveView] = useState<ViewType>('register');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderNumber, setOrderNumber] = useState('#ORD-0051');
  const [orderType, setOrderType] = useState<OrderType>('dine-in');
  const [customerName, setCustomerName] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [payTotal, setPayTotal] = useState(0);
  const [paySubtotal, setPaySubtotal] = useState(0);
  const [payTax, setPayTax] = useState(0);
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  const inventoryAlertCount = ingredientItems.filter(i => i.status === 'critical' || i.status === 'low').length;
  const queueCount = orders.filter(o => o.status === 'pending' || o.status === 'preparing').length;

  const addToCart = useCallback((item: CartItem) => {
    setCart(prev => [...prev, item]);
  }, []);

  const updateQty = useCallback((cartItemId: string, delta: number) => {
    setCart(prev =>
      prev.map(item => item.id === cartItemId ? { ...item, quantity: item.quantity + delta } : item)
        .filter(item => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const handlePay = useCallback((method: PaymentMethod) => {
    const subtotal = cart.reduce((sum, item) => sum + item.totalPrice * item.quantity, 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    setPaySubtotal(subtotal);
    setPayTax(tax);
    setPayTotal(total);
    setShowModal(true);

    // Add to order queue
    const newOrder: Order = {
      id: orderNumber.replace('#', ''),
      customerName: customerName || 'Walk-in',
      items: cart,
      orderType,
      status: 'pending',
      paymentMethod: method,
      subtotal,
      tax,
      total,
      createdAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      notes: cart.map(i => i.notes).filter(Boolean).join(', '),
    };
    setOrders(prev => [newOrder, ...prev]);
  }, [cart, orderNumber, customerName, orderType]);

  const handleModalClose = useCallback(() => {
    setShowModal(false);
    setCart([]);
    setCustomerName('');
    setOrderNumber(prev => {
      const num = parseInt(prev.replace('#ORD-', '')) + 1;
      return `#ORD-${num.toString().padStart(4, '0')}`;
    });
  }, []);

  const handleUpdateOrderStatus = useCallback((orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showModal) setShowModal(false);
        else clearCart();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('input[placeholder*="Search"]')?.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [showModal, clearCart]);

  return (
    <div className="h-screen flex flex-col bg-[var(--color-bg)]">
      <Header onSearch={setSearchQuery} />

      <div className="flex flex-1 min-h-0">
        <Sidebar
          activeView={activeView}
          onViewChange={setActiveView}
          queueCount={queueCount}
          inventoryAlerts={inventoryAlertCount}
        />

        <div className="flex-1 flex min-h-0">
          <div className="flex-1 p-5 min-h-0 flex flex-col">
            {activeView === 'register' && (
              <RegisterView products={menuItems} searchQuery={searchQuery} onAddToCart={addToCart} />
            )}
            {activeView === 'queue' && (
              <OrderQueueView orders={orders} onUpdateStatus={handleUpdateOrderStatus} />
            )}
            {activeView === 'analytics' && <AnalyticsView />}
            {activeView === 'inventory' && <InventoryView />}
            {activeView === 'customers' && <CustomersView />}
            {activeView === 'history' && <HistoryView />}
            {activeView === 'staff' && <StaffView />}
            {activeView === 'settings' && <SettingsView />}
          </div>

          {activeView === 'register' && (
            <OrderPanel
              cart={cart}
              orderType={orderType}
              onOrderTypeChange={setOrderType}
              onUpdateQty={updateQty}
              onClear={clearCart}
              onPay={handlePay}
              orderNumber={orderNumber}
              customerName={customerName}
              onCustomerNameChange={setCustomerName}
            />
          )}
        </div>
      </div>

      {/* Status Bar */}
      <footer className="h-8 bg-white border-t border-[var(--color-border)] flex items-center justify-between px-5 text-xs text-[var(--color-text-secondary)] shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Register Online</span>
          <span className="text-[var(--color-border)]">|</span>
          <span>Last sync: Just now</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-[var(--color-bg)] px-2 py-0.5 rounded font-mono">Ctrl+K</span><span>Search</span>
          <span className="bg-[var(--color-bg)] px-2 py-0.5 rounded font-mono">Esc</span><span>Clear</span>
        </div>
      </footer>

      <CheckoutModal
        show={showModal}
        cart={cart}
        orderNumber={orderNumber}
        customerName={customerName}
        orderType={orderType}
        subtotal={paySubtotal}
        tax={payTax}
        total={payTotal}
        onClose={handleModalClose}
      />
    </div>
  );
}

export default App;
