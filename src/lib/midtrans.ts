// ===== MIDTRANS SNAP INTEGRATION =====
// Docs: https://docs.midtrans.com/docs/snap-integration
//
// HOW TO GO LIVE:
// 1. Register at https://dashboard.midtrans.com
// 2. Get your Server Key + Client Key
// 3. Replace MIDTRANS_CLIENT_KEY below with your Sandbox/Production Client Key
// 4. Implement /api/create-payment on your backend (see comment below)
// 5. Set IS_SANDBOX = false for production
//
// BACKEND ENDPOINT NEEDED (/api/create-payment):
//   POST body: { orderId, amount, customerName, items }
//   Uses Midtrans Server Key to call https://app.sandbox.midtrans.com/snap/v1/transactions
//   Returns: { token: string }

export const MIDTRANS_CLIENT_KEY = 'Mid-client-uLWK3lL686Ccgatz'; // Replace with your key
export const IS_SANDBOX = true;

const SNAP_URL = IS_SANDBOX
    ? 'https://app.sandbox.midtrans.com/snap/snap.js'
    : 'https://app.midtrans.com/snap/snap.js';

/** Load Midtrans Snap.js script (call once at app init) */
export function loadSnapScript(): Promise<void> {
    return new Promise((resolve, reject) => {
        if (document.getElementById('midtrans-snap')) { resolve(); return; }
        const script = document.createElement('script');
        script.id = 'midtrans-snap';
        script.src = SNAP_URL;
        script.setAttribute('data-client-key', MIDTRANS_CLIENT_KEY);
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Midtrans Snap'));
        document.head.appendChild(script);
    });
}

export interface MidtransItem {
    id: string;
    price: number;
    quantity: number;
    name: string;
}

export interface CreatePaymentPayload {
    orderId: string;
    amount: number;
    customerName: string;
    customerPhone?: string;
    items: MidtransItem[];
}

/**
 * Fetch Snap token from YOUR backend.
 * Replace this implementation with a real API call when backend is ready.
 */
export async function fetchSnapToken(payload: CreatePaymentPayload): Promise<string> {
    // ── MOCK MODE (no backend yet) ───────────────────────────────────────────
    // Simulates a 1.5s network delay and returns a fake token
    await new Promise(resolve => setTimeout(resolve, 1500));
    return `MOCK-TOKEN-${payload.orderId}-${Date.now()}`;

    // ── REAL BACKEND (uncomment when ready) ─────────────────────────────────
    // const res = await fetch('/api/create-payment', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(payload),
    // });
    // if (!res.ok) throw new Error('Failed to create payment');
    // const data = await res.json();
    // return data.token;
}

/**
 * Open Midtrans Snap payment popup.
 * In mock mode, simulates success after 2 seconds.
 */
export function openSnap(token: string, onSuccess: () => void, onError: () => void) {
    // ── MOCK MODE ─────────────────────────────────────────────────────────────
    if (token.startsWith('MOCK-TOKEN')) {
        setTimeout(() => onSuccess(), 2000);
        return;
    }

    // ── REAL MIDTRANS SNAP ───────────────────────────────────────────────────
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const snap = (window as any).snap;
    if (!snap) { onError(); return; }
    snap.pay(token, {
        onSuccess: () => onSuccess(),
        onPending: () => onSuccess(), // treat pending as success for POS flow
        onError: () => onError(),
        onClose: () => { /* user closed without paying */ },
    });
}
