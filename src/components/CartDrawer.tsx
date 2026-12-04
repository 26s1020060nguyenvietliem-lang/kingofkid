import { useEffect, useState } from 'react';
import {
  X,
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Truck,
  ShoppingBag,
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  Product,
  STANDARD_SHIPPING_FEE,
  formatVND,
} from '../data/products';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  key: string;
  product: Product;
  color: string;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';
type PaymentMethod = 'cod' | 'bank';

interface ConfirmedOrder {
  orderId: string;
  fullName: string;
  phone: string;
  address: string;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingFee =
    items.length === 0 ? 0 : qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    setFormError('');
    onClose();
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();

    if (!trimmedName) {
      setFormError('Vui lòng nhập họ và tên người nhận.');
      return;
    }
    if (!/^[0-9+\s]{9,15}$/.test(trimmedPhone)) {
      setFormError('Vui lòng nhập số điện thoại hợp lệ (9–15 chữ số).');
      return;
    }
    if (trimmedAddress.length < 10) {
      setFormError('Vui lòng nhập địa chỉ giao hàng đầy đủ (số nhà, đường, quận/huyện).');
      return;
    }

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const snapshot: ConfirmedOrder = {
      orderId: `NV-${randomNum}`,
      fullName: trimmedName,
      phone: trimmedPhone,
      address: trimmedAddress,
      paymentMethod,
      items: [...items],
      subtotal,
      shippingFee,
      total,
    };

    setFormError('');
    setConfirmedOrder(snapshot);
    setStep('confirmed');
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1918]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng và thanh toán"
      onClick={handleCloseDrawer}
    >
      <aside
        className="relative flex h-full w-full max-w-md flex-col bg-[#F9F8F6] border-l border-[#E4E0D8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E4E0D8] px-6 py-4">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setStep('cart');
                  setFormError('');
                }}
                aria-label="Quay lại giỏ hàng"
                className="flex h-10 w-10 items-center justify-center border border-[#E4E0D8] text-[#1A1918] hover:bg-[#F0EEEA] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-display text-2xl font-medium text-[#1A1918]">
              {step === 'cart' && `Giỏ Hàng (${totalCount})`}
              {step === 'checkout' && 'Thông Tin Giao Hàng'}
              {step === 'confirmed' && 'Xác Nhận Đơn Hàng'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Đóng giỏ hàng"
            className="flex h-10 w-10 items-center justify-center border border-[#E4E0D8] text-[#1A1918] hover:bg-[#1A1918] hover:text-[#F9F8F6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1918]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Step 1: Cart View */}
        {step === 'cart' && (
          <>
            {/* Free Shipping Progress */}
            {items.length > 0 && (
              <div className="border-b border-[#E4E0D8] bg-[#F0EEEA]/60 px-6 py-3.5">
                <div className="flex items-center gap-2 text-xs text-[#1A1918]">
                  <Truck className="w-4 h-4 shrink-0 text-[#7A6348]" aria-hidden="true" />
                  {qualifiesFreeShipping ? (
                    <span>Đơn hàng được miễn phí vận chuyển toàn quốc</span>
                  ) : (
                    <span>
                      Mua thêm{' '}
                      <strong className="font-semibold tabular-nums">
                        {formatVND(remainingForFreeShipping)}
                      </strong>{' '}
                      để được miễn phí vận chuyển
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1 w-full bg-[#E4E0D8] overflow-hidden">
                  <div
                    className="h-full bg-[#1A1918] transition-all duration-300"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart Item List */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag
                    className="w-10 h-10 text-[#6E6A63]/60 mb-4"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                  <p className="font-display text-2xl text-[#1A1918]">
                    Giỏ hàng đang trống
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#6E6A63]">
                    Khám phá các thiết kế tối giản từ vải lanh, len merino và lụa thô tự nhiên.
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="mt-6 px-6 py-3 bg-[#1A1918] text-[#F9F8F6] text-xs font-medium hover:bg-[#33312E] transition-colors whitespace-nowrap shrink-0"
                  >
                    Xem bộ sưu tập
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E4E0D8]">
                  {items.map((item) => (
                    <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                      <div className="h-28 w-22 shrink-0 bg-[#F0EEEA] border border-[#E4E0D8] overflow-hidden">
                        <ResilientImage
                          src={item.product.image}
                          alt={item.product.imageAlt}
                          fallbackTitle={item.product.name}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>

                      <div className="flex flex-1 flex-col min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#1A1918] leading-snug">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Xóa ${item.product.name}`}
                            className="p-1.5 text-[#6E6A63] hover:text-[#1A1918] transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="mt-1 text-xs text-[#6E6A63]">
                          {item.color}
                          <span aria-hidden="true"> · </span>
                          Size {item.size}
                        </p>

                        <div className="mt-auto pt-3 flex items-center justify-between gap-3">
                          {/* Quantity Steppers */}
                          <div className="inline-flex items-center border border-[#E4E0D8] bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label="Giảm số lượng"
                              className="flex h-10 w-10 items-center justify-center text-[#1A1918] hover:bg-[#F0EEEA] transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-8 text-center text-xs font-medium tabular-nums text-[#1A1918]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label="Tăng số lượng"
                              className="flex h-10 w-10 items-center justify-center text-[#1A1918] hover:bg-[#F0EEEA] transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="text-sm font-medium text-[#1A1918] tabular-nums">
                            {formatVND(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Cart Footer Summary */}
            {items.length > 0 && (
              <div className="border-t border-[#E4E0D8] bg-[#F9F8F6] px-6 py-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#6E6A63]">
                  <span>Tạm tính</span>
                  <span className="tabular-nums text-[#1A1918]">
                    {formatVND(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#6E6A63]">
                  <span>Phí vận chuyển</span>
                  <span className="tabular-nums text-[#1A1918]">
                    {shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#E4E0D8] text-base font-semibold text-[#1A1918]">
                  <span>Tổng cộng</span>
                  <span className="tabular-nums">{formatVND(total)}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-2 w-full h-12 bg-[#1A1918] text-[#F9F8F6] text-sm font-medium hover:bg-[#33312E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6348]"
                >
                  Tiến hành đặt hàng
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout Verification Form */}
        {step === 'checkout' && (
          <form
            onSubmit={handleSubmitOrder}
            className="flex flex-1 flex-col overflow-y-auto"
            noValidate
          >
            <div className="flex-1 px-6 py-5 space-y-5">
              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-[#8C2F2F] bg-[#FDF4F4] p-3.5 text-xs text-[#8C2F2F]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-[#1A1918]"
                >
                  Họ và tên người nhận
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nguyễn Minh Anh"
                  className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-[#E4E0D8] text-[#1A1918] placeholder:text-[#9A958D] focus:outline-none focus:border-[#1A1918]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium text-[#1A1918]"
                >
                  Số điện thoại
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0901 234 567"
                  className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-[#E4E0D8] text-[#1A1918] placeholder:text-[#9A958D] focus:outline-none focus:border-[#1A1918] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium text-[#1A1918]"
                >
                  Địa chỉ giao hàng
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                  className="mt-1.5 w-full p-3.5 text-sm bg-white border border-[#E4E0D8] text-[#1A1918] placeholder:text-[#9A958D] focus:outline-none focus:border-[#1A1918]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#1A1918]">
                  Phương thức thanh toán
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-center justify-between px-4 py-3 text-left text-xs border transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#1A1918] bg-white text-[#1A1918] font-medium'
                        : 'border-[#E4E0D8] bg-transparent text-[#6E6A63] hover:border-[#1A1918]'
                    }`}
                  >
                    <span>Thanh toán khi nhận hàng (COD)</span>
                    <span>Kiểm tra hàng trước khi trả</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank')}
                    className={`flex items-center justify-between px-4 py-3 text-left text-xs border transition-colors ${
                      paymentMethod === 'bank'
                        ? 'border-[#1A1918] bg-white text-[#1A1918] font-medium'
                        : 'border-[#E4E0D8] bg-transparent text-[#6E6A63] hover:border-[#1A1918]'
                    }`}
                  >
                    <span>Chuyển khoản ngân hàng</span>
                    <span>Xác nhận tức thì</span>
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-note"
                  className="block text-xs font-medium text-[#1A1918]"
                >
                  Ghi chú giao hàng (không bắt buộc)
                </label>
                <input
                  id="checkout-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ví dụ: Giao trong giờ hành chính"
                  className="mt-1.5 w-full h-11 px-3.5 text-sm bg-white border border-[#E4E0D8] text-[#1A1918] placeholder:text-[#9A958D] focus:outline-none focus:border-[#1A1918]"
                />
              </div>

              {/* Order Summary Box */}
              <div className="border-t border-[#E4E0D8] pt-4 space-y-2 text-xs">
                <div className="flex justify-between text-[#6E6A63]">
                  <span>Số lượng sản phẩm</span>
                  <span className="tabular-nums text-[#1A1918]">{totalCount} món</span>
                </div>
                <div className="flex justify-between text-[#6E6A63]">
                  <span>Phí vận chuyển</span>
                  <span className="tabular-nums text-[#1A1918]">
                    {shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E4E0D8] text-sm font-semibold text-[#1A1918]">
                  <span>Tổng thanh toán</span>
                  <span className="tabular-nums">{formatVND(total)}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E4E0D8] px-6 py-5 bg-[#F9F8F6]">
              <button
                type="submit"
                className="w-full h-12 bg-[#1A1918] text-[#F9F8F6] text-sm font-medium hover:bg-[#33312E] transition-colors whitespace-nowrap shrink-0"
              >
                Xác nhận đặt hàng · {formatVND(total)}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Order Confirmed Receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-8">
            <div className="flex items-center gap-3 text-[#2E5A36]">
              <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-wider">
                Đặt hàng thành công
              </span>
            </div>

            <h3 className="mt-3 font-display text-3xl text-[#1A1918] leading-snug">
              Đơn hàng #{confirmedOrder.orderId} đã được xác nhận — Đang chuẩn bị giao hàng
            </h3>

            <p className="mt-2 text-sm text-[#6E6A63]">
              Cảm ơn {confirmedOrder.fullName}. Studio sẽ liên hệ qua số{' '}
              <span className="text-[#1A1918] tabular-nums">{confirmedOrder.phone}</span>{' '}
              trước khi giao đến địa chỉ của bạn.
            </p>

            <div className="mt-6 border-t border-b border-[#E4E0D8] py-4 space-y-2 text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-[#6E6A63]">Người nhận</span>
                <span className="text-right text-[#1A1918] font-medium">
                  {confirmedOrder.fullName}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6E6A63]">Địa chỉ</span>
                <span className="text-right text-[#1A1918]">
                  {confirmedOrder.address}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#6E6A63]">Thanh toán</span>
                <span className="text-right text-[#1A1918]">
                  {confirmedOrder.paymentMethod === 'cod'
                    ? 'Thanh toán khi nhận hàng (COD)'
                    : 'Chuyển khoản ngân hàng'}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <p className="text-xs font-medium text-[#6E6A63]">Chi tiết biên nhận</p>
              <ul className="space-y-2.5 text-xs">
                {confirmedOrder.items.map((item) => (
                  <li key={item.key} className="flex justify-between gap-3">
                    <span className="text-[#1A1918]">
                      {item.quantity} × {item.product.name} ({item.color}, {item.size})
                    </span>
                    <span className="tabular-nums text-[#1A1918] shrink-0">
                      {formatVND(item.product.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#E4E0D8] flex justify-between text-sm font-semibold text-[#1A1918]">
                <span>Tổng cộng</span>
                <span className="tabular-nums">{formatVND(confirmedOrder.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseDrawer}
              className="mt-auto pt-8 w-full"
            >
              <span className="flex h-12 w-full items-center justify-center bg-[#1A1918] text-[#F9F8F6] text-sm font-medium hover:bg-[#33312E] transition-colors">
                Tiếp tục mua sắm
              </span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
