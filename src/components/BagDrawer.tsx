import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CartItem, ShowroomCity } from '../types/showroom';
import { DispatchBoxIcon, ShowroomBagIcon } from './ShowroomIcons';
import { ShowroomImage } from './ShowroomImage';

interface BagDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
}

interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  fulfillment: string;
  total: number;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [fulfillmentMode, setFulfillmentMode] = useState<'pickup' | 'courier'>('pickup');
  const [pickupCity, setPickupCity] = useState<ShowroomCity>('Austin');
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingZip, setShippingZip] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const estimatedTax = Math.round(subtotal * 0.0825);
  const total = subtotal + estimatedTax;

  const handleConfirmOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.includes('@')) {
      setErrorMsg('Please enter your full name and a valid email for the hardware receipt.');
      return;
    }
    if (fulfillmentMode === 'courier' && shippingZip.trim().length < 5) {
      setErrorMsg('Please enter a valid 5-digit US ZIP code for insured courier delivery.');
      return;
    }

    setErrorMsg(null);
    setReceipt({
      orderNumber: `KC-${Math.floor(4000 + Math.random() * 5999)}`,
      customerName: customerName.trim(),
      fulfillment:
        fulfillmentMode === 'pickup'
          ? `2-Hour Showroom Pickup (${pickupCity})`
          : `Insured US Courier (ZIP ${shippingZip.trim()})`,
      total,
    });
    onClearBag();
    setCheckoutStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] h-full bg-[#111318] border-l border-[#232732] flex flex-col justify-between shadow-2xl text-[#F3F4F6]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 h-16 border-b border-[#20242E] flex items-center justify-between shrink-0">
          <div className="inline-flex items-center gap-2.5">
            <ShowroomBagIcon className="w-4 h-4 text-[#9BA3B0]" />
            <h2 className="font-display text-lg font-bold text-white">
              {checkoutStep === 'confirmed'
                ? 'Order Confirmed'
                : checkoutStep === 'checkout'
                ? 'Hardware Reservation'
                : `Your Bag (${items.reduce((acc, i) => acc + i.quantity, 0)})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              if (checkoutStep === 'confirmed') setCheckoutStep('bag');
              onClose();
            }}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#9BA3B0] hover:bg-[#1B1F29] hover:text-white cursor-pointer"
            aria-label="Close bag drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {checkoutStep === 'confirmed' && receipt ? (
            <div className="py-8">
              <div className="w-11 h-11 rounded-full bg-[#162033] border border-[#2563EB]/40 text-[#60A5FA] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-2">
                Order {receipt.orderNumber} Confirmed
              </h3>
              <p className="text-sm text-[#A8B0BD] leading-relaxed mb-6">
                Thank you, {receipt.customerName}. Our Austin burn-in team has queued your serial allocation and sent your build dossier.
              </p>

              <div className="bg-[#090A0D] border border-[#232732] rounded-xl p-4 space-y-2.5 text-xs mb-6">
                <div className="flex justify-between gap-4">
                  <span className="text-[#8C94A3]">Fulfillment</span>
                  <span className="font-medium text-white text-right">{receipt.fulfillment}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#8C94A3]">Total Authorized</span>
                  <span className="font-mono font-semibold text-white tabular-nums">
                    ${receipt.total.toLocaleString('en-US')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCheckoutStep('bag');
                  setReceipt(null);
                  onClose();
                }}
                className="w-full py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
              >
                Return to Showroom
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-xl bg-[#171B24] border border-[#272C38] flex items-center justify-center text-[#9BA3B0] mb-4">
                <DispatchBoxIcon className="w-5 h-5" />
              </div>
              <p className="text-base font-medium text-white mb-2">
                Your showroom bag is empty.
              </p>
              <p className="text-sm text-[#9BA3B0] mb-6 max-w-[30ch]">
                Explore floor workstations or configure a custom rig in the Austin Lab.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
              >
                Browse Hardware
              </button>
            </div>
          ) : checkoutStep === 'bag' ? (
            <div className="space-y-5">
              {/* Fulfillment Mode Switch */}
              <div>
                <div className="text-xs font-medium text-[#9BA3B0] mb-2">Fulfillment Method</div>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#090A0D] border border-[#232732] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setFulfillmentMode('pickup')}
                    className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      fulfillmentMode === 'pickup'
                        ? 'bg-[#1D222D] text-white border border-[#2F3646]'
                        : 'text-[#9BA3B0] hover:text-white border border-transparent'
                    }`}
                  >
                    Showroom Pickup
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillmentMode('courier')}
                    className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      fulfillmentMode === 'courier'
                        ? 'bg-[#1D222D] text-white border border-[#2F3646]'
                        : 'text-[#9BA3B0] hover:text-white border border-transparent'
                    }`}
                  >
                    Insured US Courier
                  </button>
                </div>

                {fulfillmentMode === 'pickup' && (
                  <div className="mt-2.5">
                    <select
                      value={pickupCity}
                      onChange={(e) => setPickupCity(e.target.value as ShowroomCity)}
                      aria-label="Select showroom pickup city"
                      className="w-full h-9 px-3 text-xs font-medium bg-[#090A0D] border border-[#252A36] rounded-lg text-white focus:outline-none focus:border-[#3B82F6]"
                    >
                      <option value="Austin">Austin — S Congress Ave (2-Hr Ready)</option>
                      <option value="New York">New York — SoHo Mercer St (2-Hr Ready)</option>
                      <option value="Seattle">Seattle — Westlake Ave (2-Hr Ready)</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Line Items */}
              <div className="divide-y divide-[#20242E] border-t border-[#20242E]">
                {items.map((item) => (
                  <div key={item.id} className="py-4 flex gap-3.5">
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#171A22] border border-[#252A36] shrink-0">
                      <ShowroomImage
                        src={item.image}
                        alt={item.name}
                        visualType={item.visualType}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-sm font-semibold text-white truncate">
                          {item.name}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#8C94A3] hover:text-white p-1 cursor-pointer"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-xs text-[#9BA3B0] truncate">{item.variantLabel}</div>
                      <div className="text-[11px] font-mono text-[#7D8596] truncate mt-0.5">
                        {item.specsSummary}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#252A36] rounded-md bg-[#090A0D]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center text-white hover:bg-[#1B1F29] rounded-l-md cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center font-mono text-xs text-white tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center text-white hover:bg-[#1B1F29] rounded-r-md cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="font-mono text-sm font-semibold text-white tabular-nums">
                          ${(item.unitPrice * item.quantity).toLocaleString('en-US')}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleConfirmOrder} className="space-y-4">
              <div className="text-xs text-[#9BA3B0]">
                Fulfillment: <span className="font-medium text-white">{fulfillmentMode === 'pickup' ? `${pickupCity} Showroom Pickup` : 'Free Insured US Courier'}</span>
              </div>

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#D1D5DB] mb-1.5">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full h-10 px-3 text-sm bg-[#090A0D] border border-[#252A36] rounded-lg text-white focus:outline-none focus:border-[#3B82F6]"
                />
              </div>

              <div>
                <label htmlFor="checkout-email" className="block text-xs font-medium text-[#D1D5DB] mb-1.5">
                  Receipt & Serial Email
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full h-10 px-3 text-sm bg-[#090A0D] border border-[#252A36] rounded-lg text-white focus:outline-none focus:border-[#3B82F6]"
                />
              </div>

              {fulfillmentMode === 'courier' && (
                <div>
                  <label htmlFor="checkout-zip" className="block text-xs font-medium text-[#D1D5DB] mb-1.5">
                    US Delivery ZIP Code
                  </label>
                  <input
                    id="checkout-zip"
                    type="text"
                    value={shippingZip}
                    onChange={(e) => setShippingZip(e.target.value)}
                    placeholder="10012"
                    maxLength={10}
                    className="w-full h-10 px-3 text-sm font-mono bg-[#090A0D] border border-[#252A36] rounded-lg text-white focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
              )}

              {errorMsg && (
                <p className="text-xs text-[#F87171] font-medium" role="alert">
                  {errorMsg}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && checkoutStep !== 'confirmed' && (
          <div className="p-6 border-t border-[#20242E] bg-[#0B0D11] shrink-0">
            <div className="space-y-1.5 text-xs mb-4">
              <div className="flex justify-between text-[#9BA3B0]">
                <span>Subtotal</span>
                <span className="font-mono text-white tabular-nums">
                  ${subtotal.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex justify-between text-[#9BA3B0]">
                <span>Shipping / Prep</span>
                <span className="font-mono text-white">Free</span>
              </div>
              <div className="flex justify-between text-[#9BA3B0]">
                <span>Est. US Tax (8.25%)</span>
                <span className="font-mono text-white tabular-nums">
                  ${estimatedTax.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-white pt-2 border-t border-[#20242E]">
                <span>Total</span>
                <span className="font-mono tabular-nums">${total.toLocaleString('en-US')}</span>
              </div>
            </div>

            {checkoutStep === 'bag' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('checkout')}
                className="w-full py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
              >
                Continue to Reservation
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('bag')}
                  className="px-4 py-3 text-sm font-medium text-white bg-[#181C24] border border-[#2D3443] hover:bg-[#232834] rounded-lg transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
                >
                  Confirm Order
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
