import { useEffect, useState } from 'react';
import { X, Ruler, ShoppingBag } from 'lucide-react';
import { Product, formatVND } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddAndOpenCart: (product: Product, color: string, size: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddAndOpenCart,
}: ProductDetailModalProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColorIdx(0);
      setSelectedSize(product.sizes[1] || product.sizes[0]);
      setShowSizeGuide(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];

  const handlePurchase = () => {
    onAddAndOpenCart(product, activeColor.name, selectedSize);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1918]/50 backdrop-blur-xs p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#F9F8F6] border border-[#E4E0D8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết sản phẩm"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-[#F9F8F6]/90 border border-[#E4E0D8] text-[#1A1918] hover:bg-[#1A1918] hover:text-[#F9F8F6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1918]"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Sticky Studio Image Left */}
          <div className="md:col-span-6 bg-[#F0EEEA] border-b md:border-b-0 md:border-r border-[#E4E0D8]">
            <div className="aspect-[3/4] w-full md:sticky md:top-0">
              <ResilientImage
                src={product.image}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Contiguous Purchase Module Right */}
          <div className="md:col-span-6 p-6 md:p-8 flex flex-col">
            <div className="text-xs text-[#6E6A63] pr-10">
              <span>{product.category}</span>
              <span aria-hidden="true"> · </span>
              <span>{product.material}</span>
              <span aria-hidden="true"> · </span>
              <span>{product.gsm}</span>
            </div>

            <h2
              id="pdp-title"
              className="mt-2 font-display text-3xl font-medium text-[#1A1918] leading-tight"
            >
              {product.name}
            </h2>

            <div className="mt-3 text-xl font-medium text-[#1A1918] tabular-nums">
              {formatVND(product.price)}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4A4742]">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mt-6 pt-6 border-t border-[#E4E0D8]">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6E6A63]">Màu sắc</span>
                <span className="font-medium text-[#1A1918]">{activeColor.name}</span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                {product.colors.map((color, idx) => {
                  const isSelected = idx === selectedColorIdx;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      aria-label={`Chọn màu ${color.name}`}
                      aria-pressed={isSelected}
                      className={`h-8 w-8 rounded-full border transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1918] focus-visible:ring-offset-2 ${
                        isSelected
                          ? 'border-[#1A1918] ring-2 ring-[#1A1918] ring-offset-2 ring-offset-[#F9F8F6]'
                          : 'border-[#C8C2B8] hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6E6A63]">Kích cỡ</span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-[#1A1918] hover:text-[#7A6348] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showSizeGuide ? 'Ẩn bảng thông số' : 'Bảng thông số kích cỡ'}</span>
                </button>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2">
                {product.sizes.map((size) => {
                  const isSelected = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-11 text-sm font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1918] ${
                        isSelected
                          ? 'bg-[#1A1918] text-[#F9F8F6] border-[#1A1918]'
                          : 'bg-white text-[#1A1918] border-[#E4E0D8] hover:border-[#1A1918]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="mt-4 overflow-x-auto border border-[#E4E0D8] bg-white p-3">
                  <table className="w-full text-left text-xs tabular-nums">
                    <thead>
                      <tr className="border-b border-[#E4E0D8] text-[#6E6A63]">
                        <th className="py-1.5 font-medium">Size</th>
                        <th className="py-1.5 font-medium">Ngực / Eo</th>
                        <th className="py-1.5 font-medium">Chiều dài</th>
                        <th className="py-1.5 font-medium">Vai / Ống</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.measurements.map((row) => (
                        <tr key={row.size} className="border-b last:border-b-0 border-[#F0EEEA]">
                          <td className="py-1.5 font-medium text-[#1A1918]">{row.size}</td>
                          <td className="py-1.5 text-[#4A4742]">{row.chest}</td>
                          <td className="py-1.5 text-[#4A4742]">{row.length}</td>
                          <td className="py-1.5 text-[#4A4742]">{row.shoulder}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Primary Add to Cart Button */}
            <button
              type="button"
              onClick={handlePurchase}
              className="mt-7 w-full h-12 flex items-center justify-center gap-2.5 bg-[#1A1918] text-[#F9F8F6] text-sm font-medium hover:bg-[#33312E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6348] focus-visible:ring-offset-2"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Thêm vào giỏ hàng · {formatVND(product.price)}</span>
            </button>

            {/* Fit & Care Specifications */}
            <div className="mt-6 pt-5 border-t border-[#E4E0D8] space-y-2.5 text-xs text-[#6E6A63]">
              <p>
                <span className="font-medium text-[#1A1918]">Phom dáng: </span>
                {product.fitNote}
              </p>
              <p>
                <span className="font-medium text-[#1A1918]">Bảo quản: </span>
                {product.careNote}
              </p>
              <p>
                <span className="font-medium text-[#1A1918]">Vận chuyển: </span>
                Miễn phí giao hàng toàn quốc cho đơn từ {formatVND(2000000)}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
