import { FormEvent, useEffect, useState } from 'react';
import { CartItem } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface BagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearBag: () => void;
}

const FREE_DELIVERY_THRESHOLD = 75;

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [address, setAddress] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmed') {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD || fulfillment === 'pickup';
  const shippingFee = items.length === 0 ? 0 : qualifiesFreeDelivery ? 0 : 6.0;
  const total = subtotal + shippingFee;
  const amountRemaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    const code = `ST-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(code);
    setConfirmedTotal(total);
    onClearBag();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-light-inverse-surface/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-light-surface h-full shadow-2xl border-l border-light-outline-variant flex flex-col">
        <div className="px-6 py-5 border-b border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-between">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              {step === 'bag' && 'Your Shopping Bag'}
              {step === 'checkout' && 'Checkout Details'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
            {step === 'bag' && items.length > 0 && (
              <p className="font-body text-body-md text-light-on-surface-variant">
                {qualifiesFreeDelivery
                  ? 'Qualifies for free same-day Maplewood delivery'
                  : `Add $${amountRemaining.toFixed(2)} more for free local delivery`}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {step === 'confirmed' ? (
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col items-start gap-4">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-primary text-light-on-primary">
                <span className="material-symbols-outlined" aria-hidden="true">
                  check
                </span>
              </span>
              <div>
                <p className="font-mono text-mono-sm text-light-secondary mb-1">
                  Order #{orderNumber}
                </p>
                <h3 className="font-headline text-headline-sm text-light-on-surface mb-2">
                  Thank you, {customerName || 'friend'}!
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {fulfillment === 'pickup'
                    ? 'We are packing your order for pickup at 418 Maplewood Ave, Suite B. Ready within 2 hours during shop hours.'
                    : `We are packing your items for local delivery to ${address || 'your Maplewood address'}. Receipt sent to ${customerEmail}.`}
                </p>
              </div>
              <div className="w-full pt-3 border-t border-light-outline-variant flex items-center justify-between font-body text-body-md">
                <span className="text-light-on-surface-variant">Total Paid</span>
                <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                  ${confirmedTotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  onClose();
                }}
                className="w-full rounded-full bg-light-primary text-light-on-primary py-3 px-6 font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-12">
              <span
                className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-surface-container-low text-light-primary"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>
                  shopping_bag
                </span>
              </span>
              <h3 className="font-title text-title-lg text-light-on-surface">
                Your bag is currently empty
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs text-pretty">
                Explore our puppy and kitten starter kits or everyday neighborhood favorites.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 rounded-full bg-light-primary text-light-on-primary px-6 py-2.5 font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Browse Goods
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-3"
                >
                  <div className="w-20 h-20 rounded-md overflow-hidden bg-light-surface-container-low shrink-0">
                    <ResilientImage
                      src={item.product.imageUrl}
                      alt={item.product.imageAlt}
                      fallbackIcon={item.product.fallbackIcon}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-title text-title-md text-light-on-surface truncate">
                          {item.product.name}
                        </h3>
                        <p className="font-label text-label-sm text-light-on-surface-variant truncate">
                          {item.variant}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                          delete
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.product.name} quantity`}
                          onClick={() => onUpdateQuantity(item.cartKey, -1)}
                          className="w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-7 text-center font-mono text-mono-sm tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.product.name} quantity`}
                          onClick={() => onUpdateQuantity(item.cartKey, 1)}
                          className="w-7 h-7 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="flex flex-col gap-4">
              <div>
                <p className="font-label text-label-sm text-light-on-surface-variant mb-2">
                  Fulfillment
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`rounded-lg p-3 text-left border transition-colors cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'border-light-primary bg-light-surface-variant/50 text-light-on-surface'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant'
                    }`}
                  >
                    <p className="font-title text-title-md">Local Delivery</p>
                    <p className="font-body text-body-md">
                      {subtotal >= FREE_DELIVERY_THRESHOLD ? 'Free ($75+)' : '$6.00 same-day'}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`rounded-lg p-3 text-left border transition-colors cursor-pointer ${
                      fulfillment === 'pickup'
                        ? 'border-light-primary bg-light-surface-variant/50 text-light-on-surface'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant'
                    }`}
                  >
                    <p className="font-title text-title-md">Shop Pickup</p>
                    <p className="font-body text-body-md">Free · Ready in 2 hrs</p>
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-label text-label-sm text-light-on-surface mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Maya Patel"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>

              <div>
                <label className="block font-label text-label-sm text-light-on-surface mb-1">
                  Email for Receipt
                </label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="maya@example.com"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                />
              </div>

              {fulfillment === 'delivery' && (
                <div>
                  <label className="block font-label text-label-sm text-light-on-surface mb-1">
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="112 Cedar St, Maplewood"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
                  />
                </div>
              )}

              <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4 mt-2 flex flex-col gap-2">
                <p className="font-title text-title-md text-light-on-surface">Order Summary</p>
                {items.map((i) => (
                  <div
                    key={i.cartKey}
                    className="flex justify-between font-body text-body-md text-light-on-surface-variant"
                  >
                    <span>
                      {i.quantity}× {i.product.name}
                    </span>
                    <span className="font-mono tabular-nums">
                      ${(i.product.price * i.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </form>
          )}
        </div>

        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-6 border-t border-light-outline-variant bg-light-surface-container-lowest flex flex-col gap-3">
            <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
              <span>{fulfillment === 'pickup' ? 'Shop Pickup' : 'Local Delivery'}</span>
              <span className="font-mono tabular-nums">
                {shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-light-outline-variant">
              <span className="font-title text-title-md text-light-on-surface">Total</span>
              <span className="font-mono text-title-lg text-light-primary tabular-nums">
                ${total.toFixed(2)}
              </span>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full rounded-full bg-light-primary text-light-on-primary py-3 px-6 font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer mt-1"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="flex gap-3 mt-1">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface py-3 px-5 font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 rounded-full bg-light-primary text-light-on-primary py-3 px-6 font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Place Order · ${total.toFixed(2)}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
