import { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductGrid from './components/ProductGrid';
import OrderPanel from './components/OrderPanel';
import AnalyticsView from './components/AnalyticsView';
import InventoryView from './components/InventoryView';
import HistoryView from './components/HistoryView';
import PaymentModal from './components/PaymentModal';
import { products, inventoryItems } from './data';
import type { ViewType, CartItem, Product } from './types';

function App() {
  const [activeView, setActiveView] = useState<ViewType>('register');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderNumber, setOrderNumber] = useState('#ORD-0088');
  const [showModal, setShowModal] = useState(false);
  const [payMethod, setPayMethod] = useState<'cash' | 'card' | 'qr'>('cash');
  const [payTotal, setPayTotal] = useState(0);

  const inventoryAlertCount = inventoryItems.filter(i => i.status === 'critical' || i.status === 'low').length;

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const updateQty = useCallback((productId: string, delta: number) => {
    setCart(prev => {
      return prev
        .map(item =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter(item => item.quantity > 0);
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handlePay = useCallback((method: 'cash' | 'card' | 'qr') => {
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const total = subtotal * 1.1;
    setPayMethod(method);
    setPayTotal(total);
    setShowModal(true);
  }, [cart]);

  const handleModalClose = useCallback(() => {
    setShowModal(false);
    setCart([]);
    // Increment order number
    setOrderNumber(prev => {
      const num = parseInt(prev.replace('#ORD-', '')) + 1;
      return `#ORD-${num.toString().padStart(4, '0')}`;
    });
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
        document.querySelector<HTMLInputElement>('input[type="text"]')?.focus();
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
          inventoryAlertCount={inventoryAlertCount}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex min-h-0">
          <div className="flex-1 p-5 min-h-0 flex flex-col">
            {activeView === 'register' && (
              <ProductGrid
                products={products}
                searchQuery={searchQuery}
                onAddToCart={addToCart}
              />
            )}
            {activeView === 'analytics' && <AnalyticsView />}
            {activeView === 'inventory' && <InventoryView />}
            {activeView === 'history' && <HistoryView />}
          </div>

          {/* Order panel always visible on register */}
          {activeView === 'register' && (
            <OrderPanel
              cart={cart}
              onUpdateQty={updateQty}
              onClear={clearCart}
              onPay={handlePay}
              orderNumber={orderNumber}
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
          <span className="bg-[var(--color-bg)] px-2 py-0.5 rounded font-mono">Ctrl+K</span>
          <span>Search</span>
          <span className="bg-[var(--color-bg)] px-2 py-0.5 rounded font-mono">Esc</span>
          <span>Clear</span>
        </div>
      </footer>

      <PaymentModal
        show={showModal}
        total={payTotal}
        method={payMethod}
        onClose={handleModalClose}
      />
    </div>
  );
}

export default App;
