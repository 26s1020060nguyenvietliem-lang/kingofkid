import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { Product, formatVND } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
}

export function ProductCard({
  product,
  onOpenDetail,
  onAddToCart,
}: ProductCardProps) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0]);
  const [justAdded, setJustAdded] = useState(false);

  const selectedColor = product.colors[selectedColorIndex] || product.colors[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedColor.name, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-transparent transition-transform duration-200 ease-out hover:-translate-y-0.5">
      {/* Studio Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F0EEEA] border border-[#E4E0D8]/70">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1918] focus-visible:ring-inset"
          aria-label={`Xem chi tiết ${product.name}`}
        >
          <ResilientImage
            src={product.image}
            alt={product.imageAlt}
            fallbackTitle={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </button>

        {/* Subtle Quick-Add Bar on Bottom Edge */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 bg-[#F9F8F6]/95 backdrop-blur-sm border border-[#E4E0D8] px-3 py-2 opacity-100 md:opacity-0 md:translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:focus-within:opacity-100 md:focus-within:translate-y-0 transition-all duration-200">
          <div className="flex items-center gap-1" role="group" aria-label="Chọn kích cỡ nhanh">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(size);
                }}
                className={`min-w-[28px] h-7 px-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1A1918] ${
                  selectedSize === size
                    ? 'bg-[#1A1918] text-[#F9F8F6]'
                    : 'text-[#6E6A63] hover:text-[#1A1918]'
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#1A1918] text-[#F9F8F6] hover:bg-[#33312E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6348]"
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Đã thêm</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Thêm vào giỏ</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Metadata — Zero-Pill Unboxed Hierarchy */}
      <div className="pt-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-xs text-[#6E6A63]">
          <span className="truncate">
            {product.category}
            <span aria-hidden="true"> · </span>
            {product.gsm}
          </span>
          {product.tag && (
            <span className="text-[#7A6348] whitespace-nowrap shrink-0">
              {product.tag}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="mt-1.5 text-left focus-visible:outline-none focus-visible:underline"
        >
          <h3 className="text-base font-semibold text-[#1A1918] leading-snug group-hover:text-[#7A6348] transition-colors">
            {product.name}
          </h3>
        </button>

        <div className="mt-auto pt-3 flex items-center justify-between gap-3">
          <span className="text-[15px] font-medium text-[#1A1918] tabular-nums">
            {formatVND(product.price)}
          </span>

          {/* Color Swatches */}
          <div className="flex items-center gap-2" role="group" aria-label="Chọn màu sắc">
            {product.colors.map((color, index) => {
              const active = index === selectedColorIndex;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColorIndex(index)}
                  title={color.name}
                  aria-label={`Màu ${color.name}`}
                  aria-pressed={active}
                  className={`w-4 h-4 rounded-full border transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1918] focus-visible:ring-offset-2 ${
                    active
                      ? 'border-[#1A1918] scale-110 ring-1 ring-[#1A1918] ring-offset-2 ring-offset-[#F9F8F6]'
                      : 'border-[#C8C2B8] hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
